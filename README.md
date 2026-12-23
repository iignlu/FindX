# FindX

> **Status: prototype / UI demo. Not a working lost-and-found service.**
> Not affiliated with, endorsed by, or connected to any government entity. The interface imitates the style of Saudi e-government portals for demonstration only. Do not enter real personal data.

FindX explores a **lost and found service (خدمة المفقودات)** inside an e-government style app, plus a separate tool that scores how similar two photos are.

## What is real and what is mocked

| Part | State |
|---|---|
| Image comparison (`image-similarity.html` + `api_server.py`) | **Works.** Compares two images you upload, using ResNet18 features |
| Report lost / report found forms | UI only. Nothing is validated, sent or stored |
| Match shown after reporting a found item (`matching.html`) | **Random** pick from a hard-coded list. It does not use the image model |
| Public reports list | Hard-coded HTML. Filtering works, sorting only changes the label |
| Chat | Simulated. Replies are random canned messages |
| Other services on the home page | Placeholders |

## Setup & Run

Needs a recent Python 3 (checked with 3.13) and about 1 GB of free disk space on Linux. Checked from a clean clone on Linux with torch 2.16.0 (CPU), torchvision 0.29.2 and Flask 3.1.3. Not tested on Windows or macOS.

### 1. Backend (image comparison)

```bash
git clone https://github.com/iignlu/FindX.git
cd FindX
python3 -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python api_server.py
```

The first start downloads the ResNet18 weights (about 45 MB), so it needs internet access once. In a second terminal, check that it is up:

```bash
curl http://localhost:5000/health
```

The server listens on this machine only. Port 5000 is hard-coded in `api_server.py` and `image-similarity.js`; if something else uses it (AirPlay Receiver on macOS often does), free the port or change both files.

### 2. Frontend

Open `index.html` in a browser; no web server or build step is needed. The image comparison button is in the home page header. Sample photos are in `test-img/`.

**If the backend is not running, the comparison page shows a random score**, followed by an alert saying the result is only illustrative.

## Limitations

**The similarity score cannot tell you whether two photos show the same item.** ResNet18 is used as is, trained on ImageNet categories and not on matching individual objects. Results on the six photos in `test-img/` (three items, two photos each):

| Pair | Score |
|---|---|
| Same item | 79.25 / 82.81 / 90.51 |
| Different items | 71.51 to 82.90 |
| Random noise vs. a plain white image | 71.57 |

- Two *different* watches (82.90) scored higher than two photos of the *same* watch (79.25), so no threshold separates these pairs.
- The score is `(cosine + 1) * 50`, so unrelated images still land around 70. The page colours 70 and above as a high match, which means every pair above looks like a match.
- The "Confidence" label on the page is this similarity score, not a probability.
- Six photos are far too few to measure accuracy; they are only enough to show the problem.

**Missing for real use:** database, accounts, search across stored reports, upload size limits, privacy controls, automated tests and a production server.

## Tech Stack

HTML, CSS and vanilla JavaScript (RTL, mobile width) · Python, Flask, PyTorch / torchvision (ResNet18)

See [IMAGE_SIMILARITY_README.md](./IMAGE_SIMILARITY_README.md) for the API details.
