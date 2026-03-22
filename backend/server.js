const express = require("express");
const multer = require("multer");
const csv = require("csv-parser");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());

const upload = multer({ dest: "uploads/" });

app.post("/process-csv", upload.single("file"), (req, res) => {
  const results = [];

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (data) => {
      // Apply simple filter: age > 30
      if (parseInt(data.age) > 30) {
        results.push(data);
      }
    })
    .on("end", () => {
      res.json(results);
    });
});

app.listen(5000, () => console.log("Server running on port 5000"));