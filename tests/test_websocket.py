import pytest
from app.extensions import socketio
from app.services.auth import SESSION_COOKIE_NAME, create_session


def _client_with_ip(app, ip, ua, username=None):
    c = app.test_client()
    sess = create_session(ip, ua, username=username)
    c.set_cookie(SESSION_COOKIE_NAME, sess["id"])
    return socketio.test_client(app, flask_test_client=c, headers={"X-Lan-Saturn-Remote-Addr": ip, "User-Agent": ua})


def test_websocket_connect(socket_client):
    assert socket_client.is_connected()


def test_user_join_channel(socket_client):
    socket_client.emit('join_channel', {'channel': 'general', 'username': 'TestUser'})
    assert socket_client.is_connected()


def test_send_message(socket_client):
    socket_client.emit('join_channel', {'channel': 'general', 'username': 'TestUser'})
    socket_client.get_received()

    ack = socket_client.emit('send_message', {
        'clientId': 'msg_test_1',
        'username': 'TestUser',
        'message': 'Hello LAN',
        'channel': 'general',
        'timestamp': '1234567890',
        'encrypted': False
    }, callback=True)

    assert ack['ok'] is True
    assert ack['id'] == 'msg_test_1'


def test_two_peer_message_routing_and_reconnect_history(app):
    app.config['AUTO_TRUST_LAN'] = True
    try:
        alice = _client_with_ip(app, "192.168.1.11", "alice-browser", "Alice")
        bob = _client_with_ip(app, "192.168.1.50", "bob-browser", "Bob")

        alice.emit('join_channel', {'channel': 'general', 'username': 'Alice'})
        bob.emit('join_channel', {'channel': 'general', 'username': 'Bob'})
        alice.get_received()
        bob.get_received()

        ack = alice.emit('send_message', {
            'clientId': 'msg_e2ee_99',
            'username': 'Alice',
            'message': 'CIPHERTEXT_B64_PAYLOAD',
            'channel': 'general',
            'timestamp': '2000',
            'encrypted': True,
            'encryptionVersion': 'sodium-xchacha20poly1305-v1',
            'salt': 'SALT_B64',
            'nonce': 'NONCE_B64',
        }, callback=True)
        assert ack['ok'] is True

        bob_events = bob.get_received()
        received = [e['args'][0] for e in bob_events if e['name'] == 'receive_message']
        assert len(received) == 1
        assert received[0]['id'] == 'msg_e2ee_99'
        assert received[0]['message'] == 'CIPHERTEXT_B64_PAYLOAD'
        assert received[0]['encrypted'] is True

        # Private DM routing using `to` field
        dm_ack = alice.emit('private_message', {
            'to': 'Bob',
            'from': 'Alice',
            'message': 'SECRET_DM',
            'timestamp': '2001',
            'encrypted': True
        }, callback=True)
        assert dm_ack['ok'] is True and dm_ack['delivered'] is True
        bob_dm = [e['args'][0] for e in bob.get_received() if e['name'] == 'private_message']
        assert len(bob_dm) == 1 and bob_dm[0]['message'] == 'SECRET_DM'

        # Disconnect Bob, Alice sends a message while Bob is offline, Bob reconnects and gets history
        bob.disconnect()
        alice.emit('send_message', {
            'clientId': 'msg_while_offline',
            'username': 'Alice',
            'message': 'MISSED_CIPHERTEXT',
            'channel': 'general',
            'timestamp': '2002',
            'encrypted': True
        }, callback=True)

        bob2 = _client_with_ip(app, "192.168.1.50", "bob-browser", "Bob")
        bob2.emit('join_channel', {'channel': 'general', 'username': 'Bob'})
        hist = [e['args'][0] for e in bob2.get_received() if e['name'] == 'messages_history']
        assert hist and any(m['id'] == 'msg_while_offline' for m in hist[-1]['messages'])

        alice.disconnect()
        bob2.disconnect()
    finally:
        app.config['AUTO_TRUST_LAN'] = False


def test_auto_trust_lan_only_trusts_private_ips(app):
    app.config['AUTO_TRUST_LAN'] = True
    try:
        lan_session = create_session("192.168.1.44", "phone")
        wan_session = create_session("8.8.8.8", "public-ip")
        assert lan_session['trusted'] is True
        assert lan_session['is_admin'] is False
        assert wan_session['trusted'] is False
        assert wan_session['is_admin'] is False
    finally:
        app.config['AUTO_TRUST_LAN'] = False
