import mysql from "mysql2";
const db = mysql.createConnection({
  host: process.env.MYSQL_HOST || "localhost",
  user: process.env.MYSQL_USER || "root",
  password: process.env.MYSQL_PASSWORD || "BSNEGI14@",
  database: process.env.MYSQL_DB || "nearby_food_service",
});
const ConnectDb = () => {
  db.connect((err) => {
    if (err) console.error("❌ MySQL Connection Error:", err);
    else console.log("✅ MySQL Database Connected Successfully");
  });
};
export default ConnectDb;
export { db };
