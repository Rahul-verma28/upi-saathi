import type { Lang } from "@/i18n"
import type { PaymentCase } from "@/data/cases"

// Mocked AI engine for the demo. In production this is an LLM grounded on a
// payments knowledge base (NPCI rules, bank SLAs, dispute flows). Here every
// answer is canned and matched by keywords, so the prototype works offline.

export function nextSteps(c: PaymentCase, lang: Lang): string[] {
  const hi = lang === "hi"
  if (c.status === "failed" && c.debited) {
    return hi
      ? [
          "Turant dobara payment na karein. Pehle is transaction ka final status dekhein.",
          "Kata hua paisa aam taur par 3 se 5 working days mein apne aap wapas aa jata hai.",
          "UTR number note kar lein. Ye bank complaint ke liye zaroori hai.",
          "5 working days ke baad bhi refund na aaye, to apni UPI app mein 'Raise dispute' karein ya bank ko call karein.",
        ]
      : [
          "Do not retry the payment right away. Wait for this transaction's final status.",
          "The debited amount is usually auto-refunded within 3 to 5 working days.",
          "Note the UTR number. Your bank needs it for any complaint.",
          "If the refund does not arrive after 5 working days, raise a dispute in your UPI app or call your bank.",
        ]
  }
  if (c.status === "failed" && !c.debited) {
    return hi
      ? [
          "Koi paise nahi kate hain, isliye refund ka intezaar karne ki zaroorat nahi.",
          "15 se 30 minute baad dobara koshish karein.",
          "Receiver ki UPI ID dobara check karein.",
          "Baar baar fail ho raha hai to apne bank ka server status dekhein ya doosri UPI app try karein.",
        ]
      : [
          "No money was debited, so there is nothing to wait for.",
          "Retry after 15 to 30 minutes.",
          "Double-check the receiver's UPI ID before paying again.",
          "If it keeps failing, check your bank's server status or try another UPI app.",
        ]
  }
  if (c.status === "pending") {
    return hi
      ? [
          "48 ghante tak wait karein. Zyada tar pending payments apne aap settle ho jate hain.",
          "Jab tak status final na ho, dobara payment na karein. Double payment ho sakta hai.",
          "Receiver se confirm karein ki paise mile ya nahi.",
          "48 ghante baad bhi pending rahe to amount apne aap wapas aa jata hai. Status app mein track karein.",
        ]
      : [
          "Wait up to 48 hours. Most pending payments settle on their own.",
          "Do not pay again until the status is final, or the receiver may get paid twice.",
          "Confirm with the receiver whether the money reached them.",
          "If it is still pending after 48 hours, the amount comes back automatically. Track the status in your app.",
        ]
  }
  return hi
    ? [
        "Payment safal raha. Receipt zaroorat ho to UPI app se download kar sakte hain.",
        "Galat vyakti ko gaya hai to receiver se baat karein aur app mein dispute raise karein.",
      ]
    : [
        "Payment succeeded. You can download the receipt from your UPI app if needed.",
        "If it went to the wrong person, contact the receiver and raise a dispute in your app.",
      ]
}

export function quickChips(c: PaymentCase): { en: string; hi: string }[] {
  if (c.status === "failed" && c.debited) {
    return [
      { en: "Money got debited. Will I get it back?", hi: "Paise kat gaye. Wapas milenge?" },
      { en: "Should I retry the payment?", hi: "Kya dobara payment karun?" },
      { en: "How do I raise a complaint?", hi: "Complaint kaise karun?" },
    ]
  }
  if (c.status === "failed") {
    return [
      { en: "Why did my payment fail?", hi: "Payment fail kyun hua?" },
      { en: "Should I retry the payment?", hi: "Kya dobara payment karun?" },
    ]
  }
  if (c.status === "pending") {
    return [
      { en: "How long should I wait?", hi: "Kitna wait karun?" },
      { en: "Will my money come back?", hi: "Paise wapas aayenge?" },
      { en: "Can I pay again meanwhile?", hi: "Kya tab tak dobara pay karun?" },
    ]
  }
  return [
    { en: "How do I get a receipt?", hi: "Receipt kaise milegi?" },
    { en: "What if it was the wrong person?", hi: "Galat vyakti ko gaya to?" },
  ]
}

function answer(question: string, c: PaymentCase, lang: Lang): string {
  const q = question.toLowerCase()
  const hi = lang === "hi"

  if (/(debit|kat|wapas|back|refund)/.test(q) && c.debited) {
    return hi
      ? "Haan, fail ya pending transaction ke kate hue paise aam taur par 3 se 5 working days mein apne aap wapas aa jate hain. UTR " +
          c.utr +
          " note kar lein. 5 working days ke baad bhi refund na mile to apni UPI app mein dispute raise karein ya bank ke customer care ko call karein."
      : "Yes. For a failed or pending transaction, a debited amount is usually auto-refunded within 3 to 5 working days. Note the UTR " +
          c.utr +
          ". If the money is not back after 5 working days, raise a dispute in your UPI app or call your bank's customer care."
  }
  if (/(retry|dobara|again|pay again|phir)/.test(q)) {
    return c.status === "pending"
      ? hi
        ? "Nahi. Jab tak ye payment pending hai, dobara payment na karein. Receiver ko double payment ho sakta hai. Pehle iska final status aane dein, aam taur par 48 ghante ke andar."
        : "Not yet. While this payment is pending, do not pay again. The receiver could get paid twice. Wait for the final status, usually within 48 hours."
      : hi
        ? "15 se 30 minute baad dobara koshish karein. Receiver ki UPI ID sahi hai ya nahi, ye zaroor check karein. Agar phir fail ho, to thodi der baad ya doosri UPI app se try karein."
        : "Retry after 15 to 30 minutes. Make sure the receiver's UPI ID is correct. If it fails again, wait a while or try from another UPI app."
  }
  if (/(complaint|dispute|shikayat|report)/.test(q)) {
    return hi
      ? "Apni UPI app mein is transaction ko kholkar 'Raise dispute' ya 'Report an issue' chunein. UTR " +
          c.utr +
          " zaroor rakhein. Bank 3 se 5 working days mein jawaab deta hai. 30 din tak hal na ho to NPCI ki dispute portal ya Banking Ombudsman ke paas escalate kar sakte hain."
      : "Open this transaction in your UPI app and choose 'Raise dispute' or 'Report an issue'. Keep the UTR " +
          c.utr +
          " handy. The bank usually responds within 3 to 5 working days. If it stays unresolved for 30 days, you can escalate to the NPCI dispute portal or the Banking Ombudsman."
  }
  if (/(wait|kitna|long|48|pending)/.test(q)) {
    return hi
      ? "Pending payments ke liye 48 ghante tak ka wait normal hai. NPCI ke rules ke mutabik transaction is dauran settle ho jata hai ya fail karke paise wapas aa jate hain."
      : "For pending payments, waiting up to 48 hours is normal. Under NPCI rules the transaction either settles in that window or fails and the money comes back automatically."
  }
  if (/(fail|kyun|why|decline)/.test(q)) {
    return hi
      ? "Is case mein: " +
          c.reason.hi +
          " Aam taur par fail ki wajah bank ka server down hona, network issue ya galat UPI ID hoti hai. Thodi der baad dobara try karein."
      : "In this case: " +
          c.reason.en +
          " Common causes are a bank server being down, a network issue, or a wrong UPI ID. Trying again after some time usually works."
  }
  if (/(receipt)/.test(q)) {
    return hi
      ? "Apni UPI app mein transaction history kholkar is payment par tap karein. Wahan 'Download receipt' ya 'Share receipt' ka option milta hai."
      : "Open the transaction history in your UPI app and tap this payment. You will see a 'Download receipt' or 'Share receipt' option there."
  }
  if (/(wrong|galat)/.test(q)) {
    return hi
      ? "Sabse pehle receiver se seedha baat karke refund maangein. Uske baad apni UPI app mein is transaction par dispute raise karein aur bank ko UTR dein. Bank reverse karne mein madad karta hai, lekin final refund receiver ke bank par nirbhar karta hai."
      : "First, contact the receiver directly and ask for a refund. Then raise a dispute on this transaction in your UPI app and share the UTR with your bank. The bank helps with the reversal, but the final refund depends on the receiver's bank."
  }
  return hi
    ? "Is transaction ka status " +
        (c.status === "failed" ? "fail" : c.status === "pending" ? "pending" : "safal") +
        " hai. Upar diye gaye sujhaye kadam follow karein, ya quick sawaal mein se koi chunein."
    : "This transaction is " +
        c.status +
        ". Follow the suggested steps above, or pick one of the quick questions."
}

export function askSaathi(question: string, c: PaymentCase, lang: Lang): string {
  return answer(question, c, lang)
}
