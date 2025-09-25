// server.js
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

const apiValidateKey = "iaosdhauaou25005";

const allowedOrigins = ["https://localhost:9000", "https://api.sitea.com"];
const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

// app.use(cors());
// app.use(cors(corsOptions));

let apiCode, apiDetail;
// Public
app.get("/api/public/data", (req, res) => {
  apiCode = 1001;
  apiDetail = "client use public data for all user.";
  console.log("service-code: " + apiCode + "[ " + apiDetail + "]");
  res.json({ message: "Display data from Public API" });
});
// Protected
app.get("/api/protec/data", cors(corsOptions), (req, res) => {
  apiCode = 8001;
  apiDetail = "client use protected data for domain assign by cors.";
  console.log("service-code: " + apiCode + "[ " + apiDetail + "]");
  res.json({ message: "Display data from Protected API" });
});
// Private
app.get("/api/private/data", cors(corsOptions), (req, res) => {
  const apiUserKey = req.headers["x-api-key"];
  if(!apiUserKey && apiUserKey === apiValidateKey) {
    apiCode = 9001;
    apiDetail = "client use private data for domain assign by cors and detected apiKey by user.";
    console.log("service-code: " + apiCode + "[ " + apiDetail + "]");
    res.json({ message: "Display data from Private API" });
  } else {
    res.json({ message: "API Private does not allowed by Server." });
  }
});

app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  if (err.message === "Not allowed by CORS")
    return res
      .status(403)
      .json({ error: "CORS policy does not allow this origin" });
  return res.status(500).json({ error: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
