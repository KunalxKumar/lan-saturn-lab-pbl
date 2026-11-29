from flask_socketio import SocketIO

# Initialize Socket.IO instance; CORS origins are bound in create_app() from Config
socketio = SocketIO(
    async_mode='threading',
    ping_interval=25,
    ping_timeout=60
)
