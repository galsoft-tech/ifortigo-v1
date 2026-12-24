export const steps = [
  { title: "Plan the day", text: "The office assigns each rep a route. The rep opens the app and sees every stop in order." },
  { title: "Sell and deliver", text: "At each shop, the rep takes the order, applies any discount, prints the invoice and records returns." },
  { title: "See it at the office", text: "Managers follow sales and routes live, and the records go to your ERP, the system that runs your stock and accounts." },
]

/** `items` is the short version for the home page. `lead` and `points` are for the features page. */
export const modules = [
  {
    slug: "route-planning", name: "Route planning",
    items: "Create and assign routes, set area limits, plan trips automatically, track routes live, reschedule stops and review route performance.",
    lead: "Give each rep a clear list of stops, and change the plan during the day if you need to.",
    points: ["Create routes and assign them to reps", "Set limits on the area a route covers", "Plan trips automatically", "Track routes live", "Reschedule stops", "Review how each route performed"],
  },
  {
    slug: "order-taking", name: "Order taking",
    items: "Book orders, check stock as you sell, track order status and send orders to your ERP.",
    lead: "Reps book the order while they talk to the customer, and see what is left as they sell.",
    points: ["Book orders in the app", "Check stock as you sell", "Track the status of each order", "Send orders to your ERP"],
  },
  {
    slug: "invoicing-and-delivery", name: "Invoicing and delivery",
    items: "Create invoices on the spot, print by Bluetooth or go paperless, confirm deliveries and work offline.",
    lead: "The customer has the invoice before the rep leaves the shop.",
    points: ["Create invoices on the spot", "Print by Bluetooth, or go paperless", "Confirm each delivery", "Keep working offline"],
  },
  {
    slug: "vat-and-tax", name: "VAT and tax",
    items: "Calculate VAT for each item, handle exemptions and rate changes, follow GCC tax rules and produce reports ready for audit.",
    lead: "The app works out the tax, so the rep does not have to.",
    points: ["VAT calculated for each item", "Exemptions and rate changes handled", "Designed for GCC tax rules", "Reports ready for audit"],
  },
  {
    slug: "discount-control", name: "Discount control",
    items: "Apply discounts automatically, set limits, send exceptions for approval and keep a full history.",
    lead: "Set a limit for reps. Anything higher goes to a manager first.",
    points: ["Apply discounts automatically", "Set discount limits", "Send exceptions for approval", "Keep a full history"],
  },
  {
    slug: "returns", name: "Returns",
    items: "Record the type and reason for each return, follow a set process, keep stock accurate and spot quality problems.",
    lead: "Record what came back and why, so your stock count stays correct.",
    points: ["Record the type and reason", "Follow the same process every time", "Keep stock accurate", "Spot quality problems"],
  },
  {
    slug: "sales-channels", name: "Sales channels",
    items: "Manage field sales, corporate sales and point-of-sale (POS) systems, and group customers by type.",
    lead: "See every way you sell in one place, not only the vans.",
    points: ["Field sales", "Corporate sales", "Point-of-sale (POS) systems", "Customers grouped by type"],
  },
  {
    slug: "team-and-reports", name: "Team and reports",
    items: "Track attendance and leave, share offers, collect customer feedback, view live dashboards and build custom reports with Pentaho Saiku.",
    lead: "Look after the team and the numbers without leaving iFortigo.",
    points: ["Track attendance and leave", "Share offers with reps", "Collect customer feedback", "View live dashboards", "Build custom reports with Pentaho Saiku"],
  },
]

export const teams = [
  {
    title: "For sales reps",
    points: [
      "See the day’s stops and follow the planned route.",
      "Take orders and print invoices, even without internet.",
      "Check stock and current offers while talking to the customer.",
      "Mark attendance and request leave in the same app.",
    ],
  },
  {
    title: "For managers",
    points: [
      "See routes and sales as they happen.",
      "Approve discounts that are above a rep’s limit.",
      "Build the reports you need.",
      "Use sales trends and customer feedback to set targets.",
    ],
  },
]

export const questions = [
  { q: "What is iFortigo?", a: "iFortigo is field sales software. Sales reps use the mobile app to plan routes, take orders, print invoices and record returns. Managers use live dashboards and reports to see how the team is doing." },
  { q: "Who is it for?", a: "It is for companies whose reps sell and deliver goods directly to shops and other businesses. This is often called van sales or direct store delivery (DSD)." },
  { q: "Does it work without internet?", a: "Yes. Reps can take orders and create invoices offline." },
  { q: "Will it connect to our ERP?", a: "iFortigo is built to connect with major ERP systems. Tell us which one you use, and we will explain how the connection works during your demo." },
  { q: "Can it handle VAT?", a: "Yes. It calculates VAT for each item, handles exemptions and rate changes, and is designed for GCC tax rules." },
  { q: "How is our data protected?", a: "iFortigo runs on recognised cloud services and encrypts data while it is being sent. Your data may be stored outside your country. Our privacy policy explains this in more detail." },
  { q: "When can we get support?", a: "Support is available 24 hours a day, 7 days a week." },
]
