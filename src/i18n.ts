export type Lang = "en" | "hi"

const en = {
  appName: "UPI Saathi",
  tagline: "Your AI companion for UPI payment problems",
  demoBanner:
    "Demo prototype. Every transaction, person and bank shown here is synthetic. No real payment data is used.",
  casesTitle: "Recent transactions",
  selectPrompt: "Select a transaction to see what to do next.",
  status: {
    failed: "Failed",
    pending: "Pending",
    success: "Success",
  },
  detail: {
    to: "To",
    vpa: "UPI ID",
    bank: "Bank",
    time: "Time",
    ref: "Reference (UTR)",
    reason: "What happened",
    amount: "Amount",
  },
  assistant: {
    title: "UPI Saathi AI",
    subtitle: "Suggested next steps",
    chatTitle: "Ask about this payment",
    placeholder: "Type your question...",
    send: "Send",
    typing: "Saathi is typing...",
    chipsTitle: "Quick questions",
  },
  footer:
    "Built as a hackathon prototype. AI responses shown here are mocked. In production, an LLM plus a payments knowledge base answers in real time.",
}

export type Dict = typeof en

export const dict: Record<Lang, Dict> = {
  en,
  hi: {
    appName: "UPI Saathi",
    tagline: "UPI payment ki pareshaniyon ka AI saathi",
    demoBanner:
      "Demo prototype. Yahan dikhaye gaye sabhi transactions, log aur bank synthetic hain. Koi asli payment data use nahi hua hai.",
    casesTitle: "Haal ke transactions",
    selectPrompt: "Aage kya karna hai, ye dekhne ke liye transaction chunein.",
    status: {
      failed: "Fail",
      pending: "Pending",
      success: "Safal",
    },
    detail: {
      to: "Kisko",
      vpa: "UPI ID",
      bank: "Bank",
      time: "Samay",
      ref: "Reference (UTR)",
      reason: "Kya hua",
      amount: "Rakam",
    },
    assistant: {
      title: "UPI Saathi AI",
      subtitle: "Aage ke sujhaye gaye kadam",
      chatTitle: "Is payment ke baare mein poochein",
      placeholder: "Apna sawaal likhiye...",
      send: "Bhejein",
      typing: "Saathi likh raha hai...",
      chipsTitle: "Quick sawaal",
    },
    footer:
      "Hackathon prototype ke roop mein banaya gaya. Yahan AI ke jawaab mocked hain. Production mein ek LLM aur payments knowledge base real time mein jawaab deta hai.",
  },
}
