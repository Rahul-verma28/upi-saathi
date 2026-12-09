# UPI Saathi

An AI companion for UPI payment problems. Hackathon prototype for the Paytm Build for India AI Hackathon (Gurugram), Team UPI Saathi, Payments theme.

## Live demo

https://rahul-verma28.github.io/upi-saathi/


## What it does

- Shows synthetic UPI transactions in three states: failed, pending and success.
- For any selected transaction, UPI Saathi AI suggests the next steps: when to wait, when to retry, how refunds work, and how to raise a dispute.
- Answers quick questions about the payment in Hindi or English.
- Language toggle between English and Hinglish.

All transactions, people and banks in the demo are synthetic. No real payment data is used. AI responses in this prototype are mocked with a keyword-matched knowledge base. In production, an LLM grounded on a payments knowledge base (NPCI rules, bank SLAs, dispute flows) answers in real time.

## Tech

- React + TypeScript (Vite)
- shadcn/ui components on Tailwind CSS
- No backend needed; the mocked AI engine runs in the browser

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production build lands in `dist/`.
