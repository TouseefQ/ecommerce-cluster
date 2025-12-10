import os
from flask import Flask, jsonify, request
from pymongo import MongoClient
from flask_cors import CORS  # <--- NEW IMPORT

app = Flask(__name__)
CORS(app)  # <--- NEW: Enable CORS for all routes

# Database Connection
mongo_uri = os.environ.get('MONGO_URI', 'mongodb://mongo:27017/ecommerce')
client = MongoClient(mongo_uri)
db = client.ecommerce
products_collection = db.products

@app.route('/products', methods=['GET'])
def get_products():
    products = []
    for doc in products_collection.find():
        doc['_id'] = str(doc['_id'])
        products.append(doc)
    return jsonify(products)

@app.route('/products', methods=['POST'])
def add_product():
    data = request.json
    result = products_collection.insert_one(data)
    return jsonify({'message': 'Product added', 'id': str(result.inserted_id)}), 201

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)