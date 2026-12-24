import type { Clip } from "@/components/demo-video"
import type { Side } from "@/components/sides"

/** Text for the page of each tool, /features/<slug>/. Only true product facts; the numbers are sample data. */
export type ToolPage = {
  meta: { title: string; description: string }
  /** The second part of each heading pair is shown in colour or grey. */
  h1: [string, string]
  lead: string
  /** `at` values match the caption times in designs/demo-video (order.html and tools.js). */
  clip: Clip
  change: { title: [string, string]; rows: [string, string][] }
  try: { title: string; text: string }
  sides: { title: [string, string]; views: [Side, Side] }
  photo: keyof typeof photos
  asked: { q: string; a: string }[]
  next: string[]
  cta: string
}

export const photos = {
  grocer: { src: "/img/grocer.webp", alt: "Shop worker carrying a crate of tomatoes", width: 1400, height: 788 },
  driver: { src: "/img/driver.webp", alt: "Sales rep in the driver’s seat checking his phone, with boxes beside him", width: 1400, height: 935 },
  load: { src: "/img/load.webp", alt: "Open van loaded with boxes and crates of fruit", width: 1400, height: 935 },
}

const erp = {
  q: "Will it connect to our ERP?",
  a: "iFortigo is built to connect with major ERP systems. Tell us which one you use, and we will explain how the connection works during your demo.",
}
const offline = { q: "Does it work without internet?", a: "Yes. Reps can take orders and create invoices offline." }

const orders = [
  { a: "Palm Supermarket", sub: "Van 04, 09:25", v: "868.00", tag: "Delivered" },
  { a: "Harbour Foods", sub: "Van 07, 09:05", v: "1,120.75", tag: "Delivered" },
  { a: "Corner Grocery", sub: "Van 04, 08:40", v: "412.50", tag: "Delivered" },
  { a: "Gold Street Grocery", sub: "Van 07, 08:15", v: "640.00", tag: "Delivered" },
]

export const toolPages: Record<string, ToolPage> = {
  "route-planning": {
    meta: { title: "Route planning: give every rep a clear day", description: "Create routes, set the area, assign them to reps, follow them live and move a stop when plans change." },
    h1: ["Plan the route,", "then watch it happen"],
    lead: "Put the stops in order and send them to the rep’s phone. If the day changes, move a stop and the rep sees it.",
    clip: {
      name: "route-planning",
      label: "Demo with sample data: a manager creates a route of four stops, sets its area and assigns it to a van. The rep gets the stops, the manager follows the van and moves one stop to the afternoon. The video has no sound.",
      parts: [
        { at: 0, title: "Create the route", text: "Add the shops in the order to visit." },
        { at: 3.6, title: "Set the area", text: "Limit the area that the route covers." },
        { at: 6.2, title: "Assign it to a rep", text: "One click sends it to the van." },
        { at: 8.8, title: "The rep has the stops", text: "They are on the phone, in order." },
        { at: 12.8, title: "Follow it live", text: "See which stops are done." },
        { at: 17, title: "Move a stop", text: "The new time shows on the phone." },
      ],
    },
    change: {
      title: ["One plan,", "always up to date."],
      rows: [
        ["The route is a list on paper", "The stops are on the rep’s phone, in order"],
        ["Two reps end up in the same street", "Each route has its own area"],
        ["You call the rep to ask where they are", "You follow the route live"],
        ["A change means another round of calls", "You move the stop and the rep sees it"],
      ],
    },
    try: { title: "Pick a van, see its day", text: "Choose a van on the map or in the list. You see its route, its sales and its next stop." },
    sides: {
      title: ["One route,", "seen from both sides."],
      views: [
        {
          name: "The rep", points: ["The next stop is always easy to find", "Every stop has its planned time", "A moved stop is marked"],
          title: "Today’s stops", tag: "2 of 4 done",
          rows: [{ a: "Corner Grocery", sub: "Delivered", v: "08:40" }, { a: "Palm Supermarket", sub: "Delivered", v: "09:25" }, { a: "Marina Mini Mart", sub: "Next stop", v: "10:10" }, { a: "Creek Cafeteria", sub: "Moved by the office", v: "14:30" }],
        },
        {
          name: "The office", points: ["All routes are in one list", "You see how far each van has got", "Afterwards, you can review how each route performed"],
          title: "Today’s routes", live: true,
          rows: [{ a: "Van 04", sub: "Dubai Marina", v: "2 of 4 stops" }, { a: "Van 07", sub: "Deira", v: "3 of 4 stops" }, { a: "Van 11", sub: "Al Quoz", v: "1 of 4 stops" }, { a: "Van 15", sub: "Jumeirah", v: "4 of 4 stops" }, { a: "Van 18", sub: "Sharjah", v: "2 of 4 stops" }],
          end: [{ a: "All vans", v: "12 of 20 stops", big: true }],
        },
      ],
    },
    photo: "driver",
    asked: [
      { q: "Can iFortigo plan trips for us?", a: "Yes. You can create routes yourself, or let the app plan trips automatically." },
      { q: "Can we change a route during the day?", a: "Yes. You can reschedule a stop, and the rep sees the change in the app." },
      { q: "Can we limit where a rep sells?", a: "Yes. You can set limits on the area a route covers." },
      { q: "Can we compare routes afterwards?", a: "Yes. You can review how each route performed." },
    ],
    next: ["order-taking", "team-and-reports", "sales-channels"],
    cta: "See your own routes on the map",
  },
  "order-taking": {
    meta: { title: "Order taking: book the order in the shop", description: "Reps add items, see what is left on the van, get the total with VAT and save the order. The office sees it and it goes to your ERP." },
    h1: ["Take the order", "before you leave the counter"],
    lead: "Add the items, see what is left on the van and give the customer the total. The office gets the same order.",
    clip: {
      name: "order",
      label: "Demo with sample data: a rep opens a shop, adds items, sees what is left on the van and saves the order, which then appears in the office. The video has no sound.",
      parts: [
        { at: 0, title: "Open the next shop", text: "The day’s stops are already on the phone." },
        { at: 4.2, title: "Add the items", text: "At 10 cases the offer is applied for the rep." },
        { at: 8.4, title: "See what is left", text: "The stock on the van goes down with each tap." },
        { at: 12, title: "Check the total and save", text: "VAT is already in it." },
        { at: 15.2, title: "The office has the order", text: "It is booked, then sent to your ERP." },
      ],
    },
    change: {
      title: ["Written once,", "not twice."],
      rows: [
        ["The rep writes the order on a pad", "The rep taps the items in the app"],
        ["Someone at the office types it in later", "The order goes to your ERP"],
        ["The rep walks back to the van to count stock", "Each item shows how many cases are left"],
        ["The shop calls to ask where the order is", "The order shows its status"],
      ],
    },
    try: { title: "Take an order yourself", text: "Use the plus and minus buttons. The stock, the VAT and the invoice change with you." },
    sides: {
      title: ["One order,", "seen from both sides."],
      views: [
        {
          name: "The rep", points: ["The offer is applied while the customer decides", "Every item shows what is left on the van", "The total already includes VAT"],
          title: "Marina Mini Mart", tag: "Order saved",
          rows: [{ a: "10 × Water 500 ml", sub: "12 cases left on the van, 5% offer applied", v: "114.00" }, { a: "2 × Orange juice 1 L", sub: "12 cases left on the van", v: "57.00" }, { a: "9 × Rice 5 kg", sub: "None left on the van", v: "279.00" }],
          end: [{ a: "Subtotal", v: "450.00" }, { a: "VAT 5%", v: "22.50" }, { a: "Total", v: "AED 472.50", big: true }],
        },
        {
          name: "The office", points: ["The order arrives with its shop, van and time", "Its status shows how far it has got", "It goes to your ERP, so nobody types it in again"],
          title: "Orders today", live: true,
          rows: [{ a: "Marina Mini Mart", sub: "Van 04, 10:10", v: "472.50", tag: "Sent to ERP", on: true }, ...orders],
          end: [{ a: "5 orders", v: "AED 3,513.75", big: true }],
        },
      ],
    },
    photo: "grocer",
    asked: [
      { q: "Can reps take orders without internet?", a: offline.a },
      { q: "Can the rep see stock before promising it?", a: "Yes. Stock is shown while the rep takes the order, so they can tell the customer what is left." },
      { q: "Does the rep see current offers?", a: "Yes. Reps can check current offers while they talk to the customer, and discounts within your limits are applied automatically." },
      erp,
    ],
    next: ["invoicing-and-delivery", "discount-control", "returns"],
    cta: "See your own products in the app",
  },
  "invoicing-and-delivery": {
    meta: { title: "Invoicing and delivery: hand over the invoice on the spot", description: "Create the VAT invoice in the shop, print it by Bluetooth or go paperless, confirm the delivery and keep working offline." },
    h1: ["Hand over the invoice", "with the goods"],
    lead: "Turn the order into an invoice, print it by Bluetooth and confirm the delivery. It works without signal too.",
    clip: {
      name: "invoicing-and-delivery",
      label: "Demo with sample data: without phone signal, a rep creates an invoice, prints it by Bluetooth and confirms the delivery. When the signal returns, the office receives it. The video has no sound.",
      parts: [
        { at: 0, title: "Create the invoice", text: "The order is already there, so nothing is typed again." },
        { at: 3.8, title: "Print it by Bluetooth", text: "Or send it without paper." },
        { at: 8.8, title: "Confirm the delivery", text: "The goods are handed over and recorded." },
        { at: 12.4, title: "No signal? Keep working", text: "The invoice waits safely on the phone." },
        { at: 15.2, title: "The office catches up", text: "It arrives when the phone is back online." },
      ],
    },
    change: {
      title: ["Finished in the shop,", "not at the depot."],
      rows: [
        ["The invoice is written by hand", "The order becomes the invoice"],
        ["The customer waits for a clear copy", "It prints by Bluetooth, or goes without paper"],
        ["Signed papers get lost in the van", "Each delivery is confirmed in the app"],
        ["No signal means no sale", "The rep keeps working offline"],
      ],
    },
    try: { title: "Create an invoice yourself", text: "Choose paper or no paper, switch the signal off if you like, then create the invoice." },
    sides: {
      title: ["One delivery,", "seen from both sides."],
      views: [
        {
          name: "The rep", points: ["The invoice is ready in the shop", "The customer gets it on paper or without", "The next stop does not wait for a signal"],
          title: "Marina Mini Mart", tag: "Delivered",
          rows: [{ a: "10 × Water 500 ml", sub: "Handed over", v: "114.00" }, { a: "2 × Orange juice 1 L", sub: "Handed over", v: "57.00" }, { a: "9 × Rice 5 kg", sub: "Handed over", v: "279.00" }],
          end: [{ a: "Subtotal", v: "450.00" }, { a: "VAT 5%", v: "22.50" }, { a: "Total", v: "AED 472.50", big: true }],
        },
        {
          name: "The office", points: ["You see what was delivered, where and when", "Offline invoices arrive when the phone is back online", "The records go to your ERP"],
          title: "Deliveries today", live: true,
          rows: [{ a: "Marina Mini Mart", sub: "Van 04, 10:16", v: "472.50", tag: "Delivered", on: true }, ...orders.map((o, i) => ({ ...o, sub: ["Van 04, 09:31", "Van 07, 09:12", "Van 04, 08:47", "Van 07, 08:22"][i] }))],
          end: [{ a: "5 deliveries", v: "AED 3,513.75", big: true }],
        },
      ],
    },
    photo: "grocer",
    asked: [
      offline,
      { q: "Do we need a printer in the van?", a: "Only if you want paper. Reps can print by Bluetooth, or go paperless." },
      { q: "Is VAT on the invoice?", a: "Yes. VAT is calculated for each item, and exemptions and rate changes are handled." },
      erp,
    ],
    next: ["vat-and-tax", "returns", "order-taking"],
    cta: "See your own invoice in the app",
  },
  "vat-and-tax": {
    meta: { title: "VAT and tax: worked out for each item", description: "VAT is calculated for each item, exemptions and rate changes are handled, and reports are ready for audit. Designed for GCC tax rules." },
    h1: ["VAT is worked out", "before the rep has to ask"],
    lead: "Each item carries its own rate. The app does the sum on every order, and the report is ready when you need it.",
    clip: {
      name: "vat-and-tax",
      label: "Demo with sample data: the office marks one item as exempt. The rep adds three items, VAT is worked out for each one, and the sale appears in the VAT report. The video has no sound.",
      parts: [
        { at: 0, title: "Set the rate for each item", text: "Mark an item as exempt when it is." },
        { at: 4.2, title: "VAT is worked out by item", text: "The rep only adds the goods." },
        { at: 9.4, title: "Exempt items are left out", text: "No VAT is added to them." },
        { at: 12.6, title: "The total is ready", text: "The customer sees the full amount." },
        { at: 15.4, title: "So is the report", text: "Taxed and exempt sales are kept apart." },
      ],
    },
    change: {
      title: ["The app does the sum,", "not the rep."],
      rows: [
        ["The rep works out VAT with a calculator", "VAT is calculated for each item"],
        ["Exempt items are taxed by mistake", "Exemptions are handled in the app"],
        ["A new rate has to be explained to every rep", "Rate changes are handled for them"],
        ["Someone adds up invoices before an audit", "Reports are ready for audit"],
      ],
    },
    try: { title: "Change a rate, see the VAT", text: "Switch any item between 5% and exempt. The VAT and the total follow." },
    sides: {
      title: ["The same VAT,", "seen from both sides."],
      views: [
        {
          name: "The rep", points: ["VAT is shown next to each item", "Exempt items show no VAT", "There is nothing to work out in the shop"],
          title: "Palm Supermarket", tag: "New order",
          rows: [{ a: "Water 500 ml", sub: "Net 72.00, VAT 5%", v: "+ 3.60" }, { a: "Orange juice 1 L", sub: "Net 85.50, VAT 5%", v: "+ 4.28" }, { a: "Exempt item", sub: "Net 40.00, exempt", v: "0.00" }],
          end: [{ a: "Before VAT", v: "197.50" }, { a: "VAT", v: "7.88" }, { a: "Total", v: "AED 205.38", big: true }],
        },
        {
          name: "The office", points: ["Taxed and exempt sales are listed apart", "Every invoice is already counted", "The report is ready for audit"],
          title: "VAT this month", tag: "Ready for audit",
          rows: [{ a: "Taxed at 5%", sub: "Before VAT", v: "18,397.50" }, { a: "Exempt", sub: "No VAT", v: "2,200.00" }],
          end: [{ a: "Sales before VAT", v: "20,597.50" }, { a: "VAT to report", v: "AED 919.88", big: true }],
        },
      ],
    },
    photo: "load",
    asked: [
      { q: "Which countries is it designed for?", a: "The tax handling is designed for GCC tax rules. Tell us where you sell, and we will go through the rules with you in the demo." },
      { q: "Can some items be exempt?", a: "Yes. The app handles exemptions, so no VAT is added to those items." },
      { q: "What happens when a rate changes?", a: "Rate changes are handled in the app, so reps do not have to work out the new amount." },
      { q: "Can we use the reports for an audit?", a: "Yes. The VAT reports are made to be ready for audit." },
    ],
    next: ["invoicing-and-delivery", "discount-control", "team-and-reports"],
    cta: "See VAT on your own products",
  },
  "discount-control": {
    meta: { title: "Discount control: limits, approvals and history", description: "Small discounts apply automatically. Anything above the rep’s limit goes to a manager, and every decision is kept." },
    h1: ["Let reps give discounts,", "within your limits"],
    lead: "Small discounts apply at once. Bigger ones go to a manager, who answers while the rep is still in the shop.",
    clip: {
      name: "discount-control",
      label: "Demo with sample data: a rep gives 4% off, which is applied at once, then asks for 8%. The manager approves it, the rep sees the answer and the decision is added to the history. The video has no sound.",
      parts: [
        { at: 0, title: "Small discounts apply at once", text: "4% is within this rep’s limit." },
        { at: 5.4, title: "Bigger ones need approval", text: "8% is above it, so the rep asks." },
        { at: 9.6, title: "The manager decides", text: "Shop, order and limit are all there." },
        { at: 13.6, title: "The rep has the answer", text: "The new total is on the phone." },
        { at: 17.2, title: "Every discount is on record", text: "You can look back at each decision." },
      ],
    },
    change: {
      title: ["Clear limits,", "quick answers."],
      rows: [
        ["Each rep decides alone", "Each rep has a limit"],
        ["The rep calls and waits for a manager", "The request goes to the manager in the app"],
        ["You find out at the end of the month", "You approve it before it is given"],
        ["Nobody remembers who agreed to it", "The full history is kept"],
      ],
    },
    try: { title: "Ask for a discount", text: "Move the slider past 5%, send the request, then answer it as the manager." },
    sides: {
      title: ["One discount,", "seen from both sides."],
      views: [
        {
          name: "The rep", points: ["The limit is clear before promising anything", "Small discounts need no call", "The answer comes back to the order"],
          title: "Gold Street Grocery", tag: "Approved",
          rows: [{ a: "Order value", sub: "Before the discount", v: "640.00" }, { a: "Discount", sub: "8%, approved by the manager", v: "−51.20" }],
          end: [{ a: "Before VAT", v: "588.80" }, { a: "VAT 5%", v: "29.44" }, { a: "Total", v: "AED 618.24", big: true }],
        },
        {
          name: "The manager", points: ["Only the exceptions come to you", "You see the shop, the order and the limit", "Every decision stays in the history"],
          title: "Discount history", tag: "All answered",
          rows: [{ a: "Gold Street Grocery", sub: "8% off", tag: "Approved", on: true }, { a: "Beach Road Market", sub: "3% off", tag: "Applied automatically" }, { a: "Lagoon Grocery", sub: "6% off", tag: "Approved" }, { a: "Coast Supermarket", sub: "7% off", tag: "Declined" }, { a: "Corner Grocery", sub: "4% off", tag: "Applied automatically" }],
        },
      ],
    },
    photo: "driver",
    asked: [
      { q: "Who sets the limits?", a: "You do. Set a discount limit, and anything higher goes to a manager first." },
      { q: "Do managers have to approve every discount?", a: "No. Discounts within the limit are applied automatically. Only the exceptions are sent for approval." },
      { q: "Can we see past discounts?", a: "Yes. A full history is kept." },
    ],
    next: ["order-taking", "vat-and-tax", "team-and-reports"],
    cta: "Set your own discount limits",
  },
  returns: {
    meta: { title: "Returns: record what came back and why", description: "Record the type and reason for each return, follow the same process every time, keep stock accurate and spot quality problems." },
    h1: ["Know what came back,", "and why"],
    lead: "The rep picks the item and the reason in the shop. The stock count stays right, and repeated problems are easy to see.",
    clip: {
      name: "returns",
      label: "Demo with sample data: a rep records two damaged cases of orange juice. The stock on the van is corrected, the return appears at the office, and a chart shows that most damaged cases are orange juice. The video has no sound.",
      parts: [
        { at: 0, title: "Pick the item", text: "Choose from what was delivered." },
        { at: 4.8, title: "Give the reason", text: "Damaged, expired, wrong item or not sold." },
        { at: 8.2, title: "The stock is corrected", text: "The count on the van stays right." },
        { at: 12, title: "The office sees it", text: "With the item, van and reason." },
        { at: 15.8, title: "Spot quality problems", text: "Repeated reasons stand out." },
      ],
    },
    change: {
      title: ["The same steps,", "every time."],
      rows: [
        ["Returns are noted on the back of an invoice", "Each return has its type and reason"],
        ["Every rep does it differently", "Everyone follows the same process"],
        ["The van count is wrong by the evening", "Stock stays accurate"],
        ["The same fault comes back every week", "Quality problems are easy to spot"],
      ],
    },
    try: { title: "Record a return yourself", text: "Choose how many cases and the reason. The chart at the office changes with you." },
    sides: {
      title: ["One return,", "seen from both sides."],
      views: [
        {
          name: "The rep", points: ["Two choices: the item and the reason", "The process is the same in every shop", "The van count is corrected at once"],
          title: "Palm Supermarket", tag: "Return recorded",
          rows: [{ a: "Orange juice 1 L", sub: "From today’s delivery", v: "2 cases" }, { a: "Reason", sub: "Chosen by the rep", v: "Damaged" }],
          end: [{ a: "Can be sold from the van", v: "12 cases" }, { a: "Damaged", v: "2 cases", big: true }],
        },
        {
          name: "The office", points: ["You see each return as it is recorded", "The reasons show where the problem is", "The records go to your ERP"],
          title: "Returns this week", live: true,
          rows: [{ a: "Orange juice 1 L", sub: "Van 04, 2 cases", tag: "Damaged", on: true }, { a: "Orange juice 1 L", sub: "Van 11, 3 cases", tag: "Damaged" }, { a: "Water 500 ml", sub: "Van 07, 1 case", tag: "Damaged" }, { a: "Yoghurt 500 g", sub: "Van 15, 3 cases", tag: "Expired" }],
          end: [{ a: "Damaged this week", v: "6 cases", big: true }],
        },
      ],
    },
    photo: "load",
    asked: [
      { q: "What does the rep record?", a: "The type of return and the reason, so you know what came back and why." },
      { q: "Does a return change the stock?", a: "Yes. Returns are recorded so that your stock stays accurate." },
      { q: "How does it help with quality?", a: "When the same item keeps coming back for the same reason, you can see it and act on it." },
      erp,
    ],
    next: ["invoicing-and-delivery", "route-planning", "team-and-reports"],
    cta: "See returns with your own products",
  },
  "sales-channels": {
    meta: { title: "Sales channels: vans, companies and the counter together", description: "Manage field sales, corporate sales and point-of-sale systems in one place, and group customers by type." },
    h1: ["Every way you sell,", "in one place"],
    lead: "Vans, company orders and the shop counter all add to one total. Group it by channel or by type of customer.",
    clip: {
      name: "sales-channels",
      label: "Demo with sample data: the office sees corporate, field and point-of-sale totals. A van sale and a counter sale come in, and the total is then grouped by customer type. The video has no sound.",
      parts: [
        { at: 0, title: "Every channel in one place", text: "Corporate, field and point of sale." },
        { at: 4, title: "A van sale comes in", text: "Field sales go up as the rep saves." },
        { at: 9, title: "Then a sale at the counter", text: "It adds to the same total." },
        { at: 12.6, title: "Group it by customer type", text: "The same sales, seen another way." },
      ],
    },
    change: {
      title: ["One total,", "not three files."],
      rows: [
        ["Van sales are in one file", "Field sales are in iFortigo"],
        ["Company orders are in someone’s inbox", "Corporate sales are next to them"],
        ["The counter has its own system", "Point-of-sale (POS) systems are included"],
        ["All customers are in one long list", "Customers are grouped by type"],
      ],
    },
    try: { title: "Add a sale to any channel", text: "Add a few sales, then switch the view to see them by customer type." },
    sides: {
      title: ["The same sales,", "seen two ways."],
      views: [
        {
          name: "By channel", points: ["See where the sales come from", "Compare the vans with the counter", "Every channel adds to one total"],
          title: "Sales today", live: true,
          rows: [{ a: "Corporate sales", sub: "Orders taken by the office", v: "12,400.00" }, { a: "Field sales", sub: "Five vans today", v: "8,442.25" }, { a: "Point of sale", sub: "Sales at the counter", v: "3,901.50" }],
          end: [{ a: "All channels", v: "AED 24,743.75", big: true }],
        },
        {
          name: "By customer", points: ["See who buys the most", "Group shops that are alike", "The total stays the same"],
          title: "Sales today", live: true,
          rows: [{ a: "Companies", v: "12,400.00" }, { a: "Groceries and mini marts", v: "5,993.25" }, { a: "Counter customers", v: "3,901.50" }, { a: "Supermarkets", v: "2,152.00" }, { a: "Cafeterias", v: "297.00" }],
          end: [{ a: "All customers", v: "AED 24,743.75", big: true }],
        },
      ],
    },
    photo: "grocer",
    asked: [
      { q: "Which channels can we manage?", a: "Field sales, corporate sales and point-of-sale (POS) systems." },
      { q: "Can we group our customers?", a: "Yes. You can group customers by type." },
      { q: "Is it useful if we only sell from vans?", a: "Yes. You can start with field sales. Tell us how you sell today, and we will show you the parts you need." },
      erp,
    ],
    next: ["order-taking", "team-and-reports", "discount-control"],
    cta: "See all your channels together",
  },
  "team-and-reports": {
    meta: { title: "Team and reports: attendance, offers, feedback and dashboards", description: "Track attendance and leave, share offers, collect customer feedback, view live dashboards and build custom reports with Pentaho Saiku." },
    h1: ["Look after the team", "and the numbers"],
    lead: "See who is on the road, share offers with reps, hear what shops say and build the report you need.",
    clip: {
      name: "team-and-reports",
      label: "Demo with sample data: a rep checks in and appears on the attendance list. The office shares an offer, the rep records customer feedback, and a report shows sales and stops for each van. The video has no sound.",
      parts: [
        { at: 0, title: "Check in on the phone", text: "Attendance is marked in the same app." },
        { at: 4, title: "See who is on the road", text: "Leave is on the list too." },
        { at: 7.8, title: "Share an offer with reps", text: "They have it in the next shop." },
        { at: 12.6, title: "Record what the shop says", text: "Feedback reaches the office." },
        { at: 16.6, title: "Build the report you need", text: "Sales or stops, for each van." },
      ],
    },
    change: {
      title: ["Less asking around,", "more answers."],
      rows: [
        ["Attendance is a message in a chat group", "Reps check in on the phone"],
        ["Offers are read out in the morning", "Offers are shared in the app"],
        ["What the customer said stays with the rep", "Feedback is recorded at the shop"],
        ["The report is ready next week", "Dashboards are live"],
      ],
    },
    try: { title: "Check in, then see the list", text: "Mark attendance as the rep, or ask for leave. The office list changes with you." },
    sides: {
      title: ["One team,", "seen from both sides."],
      views: [
        {
          name: "The rep", points: ["Attendance and leave are in the same app", "New offers arrive on the phone", "Feedback is recorded in the shop"],
          title: "Good morning", tag: "Checked in 07:42",
          rows: [{ a: "Today’s route", sub: "Dubai Marina", v: "4 stops" }, { a: "New offer", sub: "Water 500 ml, 5% off 10 cases", tag: "From the office", on: true }, { a: "Feedback", sub: "Corner Grocery wants an earlier visit", tag: "Saved" }],
        },
        {
          name: "The manager", points: ["Dashboards show the day as it happens", "Build custom reports with Pentaho Saiku", "Use trends and feedback to set targets"],
          title: "Sales by van", live: true,
          rows: [{ a: "Van 15", sub: "Jumeirah", v: "2,995.75" }, { a: "Van 07", sub: "Deira", v: "2,146.00" }, { a: "Van 04", sub: "Dubai Marina", v: "1,280.50" }, { a: "Van 18", sub: "Sharjah", v: "1,250.50" }, { a: "Van 11", sub: "Al Quoz", v: "297.00" }],
          end: [{ a: "All vans", v: "AED 7,969.75", big: true }],
        },
      ],
    },
    photo: "driver",
    asked: [
      { q: "Can we build our own reports?", a: "Yes. You can view live dashboards and build custom reports with Pentaho Saiku." },
      { q: "Can reps ask for leave in the app?", a: "Yes. Attendance and leave are tracked in the same app." },
      { q: "How do reps hear about offers?", a: "You share the offer, and reps can check it while they talk to the customer." },
      { q: "When can we get support?", a: "Support is available 24 hours a day, 7 days a week." },
    ],
    next: ["route-planning", "sales-channels", "discount-control"],
    cta: "See reports for your own team",
  },
}
