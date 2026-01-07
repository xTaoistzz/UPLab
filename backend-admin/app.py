from flask import Flask, jsonify
from datetime import datetime
import os

app = Flask(__name__)
PORT = int(os.environ.get('PORT', 5000))

stats = {
    'total_users': 1523,
    'total_orders': 8921,
    'total_revenue': 2456789.50,
    'active_sessions': 234
}

@app.route('/test')
def test():
    return jsonify({
        'service': 'Admin Backend',
        'technology': 'Python Flask',
        'port': PORT,
        'message': 'Admin Backend is working!',
        'timestamp': datetime.now().isoformat()
    })

@app.route('/stats')
def get_stats():
    return jsonify({
        'service': 'Admin Backend',
        'endpoint': '/stats',
        'data': stats,
        'generated_at': datetime.now().isoformat()
    })

if __name__ == '__main__':
    print(f'🔧 Admin Backend running on port {PORT}')
    app.run(host='0.0.0.0', port=PORT, debug=True)
