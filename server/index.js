const express = require('express')
const app = express()
const path = require('path');
const zcatalyst = require('zcatalyst-sdk-node');
const port = process.env.X_ZOHO_CATALYST_LISTEN_PORT || 8000;

app.use(express.json())

app.use("/",express.static(path.join(__dirname,"./client")));

app.listen(port,()=>{
        console.log(`Listening from port ${port}!!!`)
    });

app.get("/api/helloApi", (req,res) => {
//   var app = zcatalyst.initialize(req);
//   let cache = app.cache();
//   let segment = cache.segment(); 
// let cachePromise = segment.getValue('Age'); 
// cachePromise.then((entity) => { console.log(entity); });
    res.status(200).json({message:"This is from APIsss"});
});

app.get('/api/duties', async (req, res) => {
  try {
    // Initialize Catalyst app inside the route using the request object
    let catalystApp = zcatalyst.initialize(req);

    const rows = await catalystApp.zcql().executeZCQLQuery(`
      SELECT ROWID, driver, date_, trips, dutyType, amount, status FROM Duties
    `);

    console.log(JSON.stringify(rows));

    const dutiesData = rows.map(row => ({
      id: row.Duties.ROWID,
      driver: row.Duties.driver,
      date: row.Duties.date_,
      trips: row.Duties.trips,
      dutyType: row.Duties.dutyType,
      amount: row.Duties.amount,
      status: row.Duties.status
    }));

    console.log("Duties fetched from Catalyst DB:", dutiesData);
    res.status(200).json(dutiesData);
  } catch (error) {
    console.error("Error fetching duties:", error);
    res.status(500).json({ error: "Failed to fetch duties" });
  }
});

module.exports = app;