from flask import Flask, render_template
from flask_cors import CORS
from database import init_db
from routes.products import products


init_db()
app=Flask(__name__)
CORS(app)

app.register_blueprint(products, url_prefix="/products")

# Catch all route - required for React Router
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    return render_template('index.html')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=False)