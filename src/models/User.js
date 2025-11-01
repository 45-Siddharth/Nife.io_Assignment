const { getDB } = require("../config/db");

const createUser = async ({ username, email, password_hash }) => {
  const db = getDB();
  return db.run(
    `INSERT INTO users(username, email, password_hash)
     VALUES (?, ?, ?)`,
    [username, email, password_hash]
  );
};

const findUserByEmail = async (email) => {
  const db = getDB();
  return db.get(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );
};

const findUserByUsername = async (username) => {
  const db = getDB();
  return db.get(
    "SELECT * FROM users WHERE username = ?",
    [username]
  );
};

const findUserById = async (id) => {
  const db = getDB();
  return db.get(
    `SELECT * FROM users WHERE user_id = ?`,
    [id]
  );
};

module.exports = {createUser,findUserByEmail,findUserByUsername,findUserById}