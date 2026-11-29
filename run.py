import os

# Enable automatic trust for RFC1918 LAN devices when running live server
# (unit tests import create_app directly without this default).
os.environ.setdefault("LAN_SATURN_AUTO_TRUST", "1")

from app import create_app, socketio
from app.constants import DISCOVERY_PORT, HOST, PORT
from app.utils.network import get_lan_urls

app = create_app()

if __name__ == '__main__':
    print('\nLAN Saturn Server is starting natively...')
    print(f'Bind interface: {HOST}:{PORT} (UDP discovery port: {DISCOVERY_PORT})')
    print(f'Open this laptop (Admin): http://127.0.0.1:{PORT}')
    if HOST == '0.0.0.0':
        for url in get_lan_urls(PORT):
            print(f'Open from other LAN device: {url}')
        print('If other devices cannot connect, set Wi-Fi profile to Private or allow Python on Private networks.\n')
    else:
        print('LAN access disabled (HOST is not 0.0.0.0). Set LAN_SATURN_HOST=0.0.0.0 for multi-device LAN.\n')

    socketio.run(app, host=HOST, port=PORT, debug=False, allow_unsafe_werkzeug=True)

