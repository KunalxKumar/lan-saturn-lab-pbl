from flask import Flask, request
from app.config import Config
from app.extensions import socketio
from app.errors import register_error_handlers


def create_app(config_class=Config) -> Flask:
    # Initialize Flask app and specify static/templates directory names relative to this package path
    flask_app = Flask(
        __name__,
        static_folder='static',
        template_folder='templates'
    )

    flask_app.config.from_object(config_class)
    config_class.init_app(flask_app)

    allowed_origins = flask_app.config.get('SOCKET_ALLOWED_ORIGINS') or []
    socketio.init_app(flask_app, cors_allowed_origins=allowed_origins)

    @flask_app.after_request
    def _apply_lan_cors(response):
        origin = request.headers.get('Origin')
        if origin and (allowed_origins == '*' or origin in allowed_origins):
            response.headers['Access-Control-Allow-Origin'] = origin
            response.headers['Access-Control-Allow-Credentials'] = 'true'
            response.headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization'
            response.headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS'
            response.headers['Vary'] = 'Origin'
        return response

    # Register Blueprints
    from app.routes.main import main_bp
    from app.routes.files import files_bp
    from app.routes.shared_dir import shared_dir_bp
    from app.routes.peers import peers_bp

    flask_app.register_blueprint(main_bp)
    flask_app.register_blueprint(files_bp)
    flask_app.register_blueprint(shared_dir_bp)
    flask_app.register_blueprint(peers_bp)

    # Import Socket.IO handlers to load event listener decorators
    from app.sockets import chat, polls, tasks, notes, clipboard, announcements, security, calendar

    # Register central error management
    register_error_handlers(flask_app)

    from app.services import discovery
    # Only start discovery if not testing to avoid threading issues in tests
    if not flask_app.config.get('TESTING'):
        discovery.start()

    return flask_app
