# FindX

FindX is a prototype application inspired by Saudi e-government portals like "Khadamati" (My Services). It introduces a specialized **"Lost and Found" (خدمة المفقودات)** service equipped with an AI-powered image similarity comparison feature capable of matching reported lost items with found items.

## Key Features

- **Modern User Interface**: A responsive and accessible RTL (Right-to-Left) UI structured with HTML, CSS, and JS.
- **Lost & Found Reports**: Dedicated flows to report missing items and record found items.
- **AI Image Matcher**: Uses a lightweight ResNet18 model to compare two images and estimate their similarity percentage automatically.
- **Mock Services Dashboard**: A simulated environment to explore various e-government services.

## Tech Stack

- **Frontend**: HTML5, Vanilla JavaScript, CSS3
- **Backend (Image Similarity)**: Python, Flask, PyTorch (ResNet18)

## Setup & Run

### 1. Frontend
You can simply open `index.html` directly in your browser without the need for a web server. Alternatively, use an extension like Live Server in VS Code.

### 2. Backend (Image Similarity API)
To enable the AI comparisons feature, you need to run the Flask API locally:

```bash
# Note: It's recommended to create a Python virtual environment first
pip install -r requirements.txt
python api_server.py
```
The server will start on `http://localhost:5000` executing the ultra-lightweight CPU-optimized ResNet18 model for fast image similarity comparisons.

## More Information
Refer to [IMAGE_SIMILARITY_README.md](./IMAGE_SIMILARITY_README.md) for a deep dive into the AI Image Matcher implementation and testing.
