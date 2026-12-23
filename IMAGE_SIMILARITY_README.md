# Image Similarity System - Setup Guide

## Overview
This system uses **ResNet18** (ultra-lightweight) to compare two images and calculate their semantic similarity score (0-100%). Optimized for **CPU performance**.

## Files
- `image-similarity.html` - Frontend page for image comparison
- `image-similarity.js` - JavaScript for handling uploads and displaying results
- `api_server.py` - Flask backend API with ResNet18 model
- `requirements.txt` - Python dependencies

## Setup Instructions

### 1. Install Python Dependencies

```bash
pip install -r requirements.txt
```

This will install:
- Flask (web server)
- Flask-CORS (for cross-origin requests)
- PyTorch (deep learning framework)
- TorchVision (pre-trained models)
- Pillow (image processing)

### 2. Start the API Server

```bash
python api_server.py
```

The server will:
- Load the ResNet18 model (very fast, ~2 seconds)
- Start on http://localhost:5000
- Run on CPU (optimized for speed)

You should see:
```
Loading ResNet18 model (ultra-lightweight)...
Model loaded successfully on CPU
Starting Flask server with ultra-lightweight model...
⚡ Optimized for CPU - Very fast!
API will be available at http://localhost:5000
```

### 3. Open the Frontend

Simply open `image-similarity.html` in your browser, or click the AI comparison button in the header of the main page.

## How to Use

1. **Upload Images**: Click "اختر صورة" to upload two images
2. **Compare**: Click "قارن الصور" button
3. **View Results**: See the experimental visual similarity score (0-100%)

## Similarity Score Interpretation

**The score is experimental and not calibrated.** Unrelated images usually score around 70, and different items can score higher than two photos of the same item. No threshold is reliable, so the page gives no match verdict. See [Limitations](./README.md#limitations) for measured examples.

## API Endpoints

### POST /compare
Upload two images for comparison

**Request:**
- Content-Type: multipart/form-data
- Body: image1 (file), image2 (file)

**Response:**
```json
{
    "similarity_score": 85.42,
    "status": "success",
    "model": "ResNet18-Ultra-Light"
}
```

### GET /health
Check if the API is running

**Response:**
```json
{
    "status": "healthy",
    "model": "ResNet18 (Ultra-Lightweight)",
    "device": "cpu"
}
```

### GET /
Welcome page with API information

## Performance

**Model:** ResNet18 (11 million parameters)
- **Speed:** ~50-100ms per comparison on CPU
- **Memory:** ~500 MB RAM (whole server process, measured on Linux)
- **Model Size:** 45 MB
- **Accuracy:** Not evaluated. It does not reliably identify the same item

## Troubleshooting

### First Run
On first run, the model will be downloaded (~45MB), which needs internet access. This only happens once.

### CORS Errors
Make sure the Flask server is running and CORS is enabled (already configured).

### Server Not Running
The page shows an error saying the image matching service is unavailable, with a retry button. It never shows a made-up score.

## Integration with FindX

The AI comparison button is located in the header (top-right) next to the notifications button. It is only on the home page (`index.html`), and it is not connected to the report or matching pages.

## Technical Details

**Model:** ResNet18 (PyTorch pre-trained on ImageNet)
**Similarity Method:** Cosine similarity between image embeddings
**Score Calculation:** `(cosine_similarity + 1) * 50` to get 0-100 range
**Optimization:** Smaller image size (128x112) for faster processing

## Quick Start

```bash
# Install dependencies
pip install -r requirements.txt

# Start server
python api_server.py

# Open image-similarity.html in browser
```

This is a prototype, not a production service.
