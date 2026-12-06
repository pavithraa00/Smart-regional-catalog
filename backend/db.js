
const mysql = require("mysql2");
const fs = require("fs");

const sslConfig = process.env.DB_SSL_CA_PATH
    ? {
        ca: fs.readFileSync(process.env.DB_SSL_CA_PATH),
        rejectUnauthorized: true
    }
    : undefined;

const db = mysql.createPool({
    host:
        process.env.MYSQLHOST ||
        process.env.DB_HOST ||
        "localhost",

    port: Number(
        process.env.MYSQLPORT ||
        process.env.DB_PORT ||
        3306
    ),

    user:
        process.env.MYSQLUSER ||
        process.env.DB_USER ||
        "root",

    password:
        process.env.MYSQLPASSWORD ||
        process.env.DB_PASSWORD ||
        "",

    database:
        process.env.MYSQLDATABASE ||
        process.env.DB_NAME ||
        "smart_catalog",

    ssl: sslConfig,

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = db;
