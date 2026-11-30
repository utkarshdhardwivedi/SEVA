# Seva (Senior Elderly Voice Assistant)

Seva is a voice-first web application designed specifically for Indian adults aged 60+. It provides three essential safeguards:
1. **Pause and Check**: Explains confusing messages, detects digital arrest/KYC/lottery scams, provides calm spoken warnings, and offers immediate family escalation with no "proceed" button.
2. **Read and Explain**: Simplifies electricity bills, bank notices, and medicine labels into plain language (English, Hindi, Marathi).
3. **Remind and Reach**: Sets spoken daily medicine/appointment reminders and quick-dials trusted family contacts.

---

## ⚡ Quickstart (One Command)

Seva requires **no API keys** and starts in a single command with Docker:

```bash
# Clone the repository
git clone https://github.com/utkarshdhardwivedi/SEVA.git
cd SEVA

# Start with Docker Compose (builds and runs on port 3000)
docker compose up --build
```

Open your browser to:
👉 **[http://localhost:3000](http://localhost:3000)**

Health check endpoint:
👉 **[http://localhost:3000/health](http://localhost:3000/health)**

---

## 🛡️ What Works Without Keys

Seva was intentionally engineered to run **100% offline and keyless** out of the box:

| Feature | Works Without Any Keys? | How It Works |
|---|---|---|
| **Scam Detection (Pause & Check)** | ✅ Yes | Deterministic, multilingual rule engine analyzing urgent threats, fake arrests, OTP demands, and malicious URLs |
| **Document Explainer (Read & Explain)** | ✅ Yes | Client-side pattern extractors parsing amounts, due dates, and medicine instructions |
| **Reminders (Remind & Reach)** | ✅ Yes | Pure natural-language time & relative meal parser saved to browser `localStorage` |
| **Voice & Speech** | ✅ Yes | Standard browser Web Speech API with fallback typing & tap-to-run demo tiles |
| **Multilingual Support** | ✅ Yes | English, Hindi, and Marathi translations built directly into the client |
| **Emergency & Family Reach** | ✅ Yes | One-tap `tel:` emergency trigger to predefined trusted contact |

---

## 💻 Local Development & Testing

```bash
# Install dependencies
npm install

# Run all tests, linting, and typechecks
npm run check

# Start development mode
npm run build
npm start
```

---

## 🔒 Privacy & Safety First
- **Zero Server Logging**: User messages and document queries stay in the browser.
- **Raise-Only Caution**: The safety logic may only raise suspicion, never lower a warning to "safe".
- **Accessible by Default**: $\ge$ 28px text, $\ge$ 72px buttons, high-contrast yellow-on-black interface with light mode option.
