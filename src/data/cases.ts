export type CaseStatus = "failed" | "pending" | "success"

export interface PaymentCase {
  id: string
  payee: string
  vpa: string
  amount: number
  bank: string
  time: { en: string; hi: string }
  utr: string
  status: CaseStatus
  debited: boolean
  reason: { en: string; hi: string }
}

export const cases: PaymentCase[] = [
  {
    id: "txn-1",
    payee: "Ramesh Kirana Store",
    vpa: "rameshkirana@okhdfcbank",
    amount: 1250,
    bank: "HDFC Bank",
    time: { en: "Today, 10:42 am", hi: "Aaj, 10:42 am" },
    utr: "523344120987",
    status: "failed",
    debited: true,
    reason: {
      en: "Payment failed but the amount was debited from your account. The receiver's bank server was down.",
      hi: "Payment fail ho gaya lekin paise aapke account se kat gaye. Receiver ke bank ka server down tha.",
    },
  },
  {
    id: "txn-2",
    payee: "Sunita Sharma",
    vpa: "sunita.s@okicici",
    amount: 460,
    bank: "ICICI Bank",
    time: { en: "Today, 9:15 am", hi: "Aaj, 9:15 am" },
    utr: "523344091112",
    status: "failed",
    debited: false,
    reason: {
      en: "Transaction declined by your bank. No money was debited.",
      hi: "Aapke bank ne transaction decline kar diya. Koi paise nahi kate.",
    },
  },
  {
    id: "txn-3",
    payee: "Amit Kumar",
    vpa: "amit.k@ybl",
    amount: 2000,
    bank: "Axis Bank",
    time: { en: "Today, 8:03 am", hi: "Aaj, 8:03 am" },
    utr: "523344055678",
    status: "pending",
    debited: true,
    reason: {
      en: "Payment is pending with the receiver's bank. It has been about 2 hours.",
      hi: "Payment receiver ke bank ke paas pending hai. Kareeb 2 ghante ho gaye.",
    },
  },
  {
    id: "txn-4",
    payee: "City Electricity Board",
    vpa: "ceb.bills@paytm",
    amount: 850,
    bank: "State Bank of India",
    time: { en: "Yesterday, 7:48 pm", hi: "Kal, 7:48 pm" },
    utr: "523299884530",
    status: "pending",
    debited: true,
    reason: {
      en: "Bill payment pending since yesterday evening.",
      hi: "Bill payment kal shaam se pending hai.",
    },
  },
  {
    id: "txn-5",
    payee: "Chai Point",
    vpa: "chaipoint@okaxis",
    amount: 320,
    bank: "HDFC Bank",
    time: { en: "Yesterday, 4:20 pm", hi: "Kal, 4:20 pm" },
    utr: "523299810245",
    status: "success",
    debited: true,
    reason: {
      en: "Payment completed successfully.",
      hi: "Payment safaltapurvak ho gaya.",
    },
  },
  {
    id: "txn-6",
    payee: "Verma Electronics",
    vpa: "vermaelectronics@oksbi",
    amount: 5000,
    bank: "State Bank of India",
    time: { en: "2 days ago, 1:10 pm", hi: "2 din pehle, 1:10 pm" },
    utr: "523188770321",
    status: "failed",
    debited: true,
    reason: {
      en: "Payment failed 2 days ago and the amount was debited. Refund was initiated yesterday.",
      hi: "Payment 2 din pehle fail hua tha aur paise kat gaye the. Refund kal shuru ho gaya.",
    },
  },
]
