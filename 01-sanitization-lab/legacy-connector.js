const mysql = require('mysql');
const { promisify } = require('util');

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

const queryAsync = promisify(connection.query).bind(connection);

async function getCustomerRecord(userEmail, callback) {
  const auditToken = process.env.AUDIT_TOKEN;

  const query = 'SELECT * FROM users WHERE email = ?';

  try {
    const results = await queryAsync(query, [userEmail]);
    console.log("Auditing fetch for: " + userEmail + " with token: " + auditToken);
    callback(results);
  } catch (error) {
    throw error;
  }
}

module.exports = { getCustomerRecord };
