import express from "express";
import mysql from "mysql2/promise";

import dotenv from "dotenv";
let port = 3000;
dotenv.config();

const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 100,
  queueLimit: 0,
};

const app = express();
app.use(express.json());

app.get("/allscams", async (req, res) => {
  try {
    let connection = await mysql.createConnection(dbConfig);
    let [rows] = await connection.execute("SELECT * FROM defaultdb.scams");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "errors getting all the scams data" });
  }
});

app.post("/addscam", async (req, res) => {
  try {
    const { scam_name, ranking, scam_img } = req.body;
    let connection = await mysql.createConnection(dbConfig);
    await connection.execute(
      "INSERT INTO scams (scam_name, ranking, scam_img) VALUES (?, ?, ?)",
      [scam_name, ranking, scam_img]
    );
    res.status(201).json({ message: "scams" + scam_name + "added" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "adding unsuccessful" });
  }
});

app.listen(port, () => {
  console.log("server running on the port", port);
});
