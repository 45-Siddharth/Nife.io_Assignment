// src/config/db.js
const sqlite3 = require("sqlite3").verbose();
const { open } = require("sqlite");
const path = require("path");

// Absolute path to your DB file
const dbPath = path.resolve(__dirname, "../../database/assignmentDb.db");

// This function will return a connected db instance
let db;

async function initDB() {
  if (!db) {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });
    console.log("Connected to SQLite DB");
  }
  return db;
}
function getDB() {
  return db;
}

module.exports = {initDB,getDB};
