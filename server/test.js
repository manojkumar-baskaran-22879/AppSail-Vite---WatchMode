const express = require('express');
const path = require('path');
const cors = require('cors');
const zcatalyst = require('zcatalyst-sdk-node');

const app = express();
app.use(express.json());
app.use(cors());
app.use("/", express.static(path.join(__dirname, "./client")));

const duties = [
  { id: "D001", driver: "John Doe", date: "2024-01-28", trips: 8, dutyType: "Employee Pickup & Drop", amount: "₹2,400", status: "Pending Finance Approval" },
  { id: "D002", driver: "Jane Smith", date: "2024-01-28", trips: 6, dutyType: "Night Shuttle", amount: "₹3,200", status: "Finance Approved" },
  { id: "D003", driver: "Mike Johnson", date: "2024-01-27", trips: 10, dutyType: "On Demand", amount: "₹4,500", status: "Fraud Review" },
  { id: "D004", driver: "Sarah Wilson", date: "2024-01-27", trips: 7, dutyType: "Employee Pickup & Drop", amount: "₹2,100", status: "Finance Approved" },
];

const customerInvoices = [
  { id: "INV001", customer: "TechCorp Ltd", period: "Jan 2024", amount: "₹45,000", duties: 15, status: "Generated", dueDate: "2024-02-15" },
  { id: "INV002", customer: "DataSoft Inc", period: "Jan 2024", amount: "₹32,500", duties: 12, status: "Sent", dueDate: "2024-02-12" },
  { id: "INV003", customer: "WebSolutions", period: "Dec 2023", amount: "₹28,750", duties: 10, status: "Paid", dueDate: "2024-01-15" },
];

const supplierInvoices = [
  { id: "SINV001", supplier: "Metro Cabs", period: "Jan 2024", amount: "₹25,000", vehicles: 5, status: "Pending", dueDate: "2024-02-28" },
  { id: "SINV002", supplier: "City Rides", period: "Jan 2024", amount: "₹18,500", vehicles: 3, status: "Generated", dueDate: "2024-02-28" },
  { id: "SINV003", supplier: "Quick Move", period: "Dec 2023", amount: "₹12,000", vehicles: 2, status: "Paid", dueDate: "2024-01-31" },
];

app.get('/api/duties', async (req, res) => {
  try {
    // Initialize Catalyst app inside the route using the request object
    let catalystApp = zcatalyst.initialize(req);

    const rows = await catalystApp.zcql.executeZCQLQuery(`
      SELECT ROWID, driver, date_, trips, dutyType, amount, status FROM Duties
    `);

    const dutiesData = rows.map(row => ({
      id: row.ROWID,
      driver: row.driver,
      date: row.date_,
      trips: row.trips,
      dutyType: row.dutyType,
      amount: row.amount,
      status: row.status
    }));

    console.log("Duties fetched from Catalyst DB:", dutiesData);
    res.status(200).json(dutiesData);
  } catch (error) {
    console.error("Error fetching duties:", error);
    res.status(500).json({ error: "Failed to fetch duties" });
  }
});

app.get('/api/customer-invoices', (req, res) => res.json(customerInvoices));
app.get('/api/supplier-invoices', (req, res) => res.json(supplierInvoices));

app.listen(process.env.X_ZOHO_CATALYST_LISTEN_PORT, () => {
  console.log(`Listening from port ${process.env.X_ZOHO_CATALYST_LISTEN_PORT} !!!`)
})

module.exports = app;
