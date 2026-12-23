from flask import Flask, request, jsonify
from flask_cors import CORS
import torch
import torch.nn as nn
from torchvision import models, transforms
from PIL import Image
import io

app = Flask(__name__)
CORS(app)

# Load ultra-lightweight ResNet18 model (fastest on CPU)
print("Loading ResNet18 model (ultra-lightweight)...")
device = "cpu"
model = models.resnet18(weights=models.ResNet18_Weights.DEFAULT)
# Remove the final classification layer to get features
model.fc = nn.Identity()
model = model.to(device).eval()
print("Model loaded successfully on CPU")

# Image preprocessing (smaller size for faster processing)
preprocess = transforms.Compose([
    transforms.Resize(128),  # Smaller size = faster
    transforms.CenterCrop(112),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
])

def get_image_embedding(image_file):
    """Get embedding from uploaded image file"""
    image = Image.open(io.BytesIO(image_file.read())).convert("RGB")
    image_tensor = preprocess(image).unsqueeze(0).to(device)

    with torch.no_grad():
        embedding = model(image_tensor)
        embedding = torch.nn.functional.normalize(embedding, dim=1)

    return embedding

def semantic_similarity(img1_file, img2_file):
    """Calculate semantic similarity between two images"""
    emb1 = get_image_embedding(img1_file)
    emb2 = get_image_embedding(img2_file)

    similarity = torch.nn.functional.cosine_similarity(emb1, emb2).item()
    score = round((similarity + 1) * 50, 2)
    return score

@app.route('/compare', methods=['POST'])
def compare_images():
    """API endpoint to compare two images"""
    try:
        if 'image1' not in request.files or 'image2' not in request.files:
            return jsonify({'error': 'Both images are required'}), 400

        image1 = request.files['image1']
        image2 = request.files['image2']

        allowed_extensions = {'png', 'jpg', 'jpeg', 'gif', 'bmp', 'webp'}
        
        def allowed_file(filename):
            return '.' in filename and filename.rsplit('.', 1)[1].lower() in allowed_extensions

        if not allowed_file(image1.filename) or not allowed_file(image2.filename):
            return jsonify({'error': 'Invalid file type'}), 400

        print("Calculating similarity...")
        score = semantic_similarity(image1, image2)
        print(f"Similarity score: {score}%")

        return jsonify({
            'similarity_score': score,
            'status': 'success',
            'model': 'ResNet18-Ultra-Light'
        })

    except Exception as e:
        print(f"Error: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/', methods=['GET'])
def welcome():
    """Welcome page"""
    return jsonify({
        'message': 'FindX Image Similarity API',
        'model': 'ResNet18 (Ultra-Lightweight)',
        'status': 'running',
        'endpoints': {
            '/compare': 'POST - Compare two images',
            '/health': 'GET - Health check'
        }
    })

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model': 'ResNet18 (Ultra-Lightweight)',
        'device': device
    })

if __name__ == '__main__':
    print("Starting Flask server with ultra-lightweight model...")
    print("⚡ Optimized for CPU - Very fast!")
    print("API will be available at http://localhost:5000")
    # Local only: debug mode on 0.0.0.0 would expose Werkzeug's debugger to the network.
    app.run(host='127.0.0.1', port=5000)
