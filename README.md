# Hyperdrive Full-Stack (Prototype)

- **Frontend**: React + Vite + Tailwind + DaisyUI + @txnlab/use-wallet-react
- **Backend**: FastAPI + SQLite

This scaffold matches your contract flow (no contract logic changed) and provides:
- Pitch deck listing with category color, goal/progress, token pool
- Create Project flow (validates min 1000 ALGO)
- Wallet connect (Defly + Pera)
- How it works + FAQ sections
- Rocket-inspired SVG logo

## Run

Backend:
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

Frontend:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Wire up contract actions

The **ProjectDetail** page includes placeholders (`contribute`, `createContract`). Replace those with your
Algorand tx group assembly per your PyTeal app ("setup", "contribute", etc.). The wallet provider exposes
`signTransactions` and `sendTransactions` to submit grouped txns.

