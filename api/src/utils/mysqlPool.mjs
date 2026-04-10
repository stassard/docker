import mysql from 'mysql2'

const MYSQL_HOST = process.env.MYSQL_HOST || 'mysql'
const MYSQL_PORT = process.env.MYSQL_PORT || '3306'
const MYSQL_USER = process.env.MYSQL_USER || 'root'
const MYSQL_PASSWORD = process.env.MYSQL_PASSWORD || 'password'
const MYSQL_DATABASE = process.env.MYSQL_DATABASE || 'mysql'


const pool = mysql.createPool({
  connectionLimit: 100,
  host: MYSQL_HOST,
  port: MYSQL_PORT,
  user: MYSQL_USER,
  password: MYSQL_PASSWORD,
  database: MYSQL_DATABASE,
})

const CREATE_TIMES_TABLE_SQL = `CREATE TABLE IF NOT EXISTS times (
  id INT AUTO_INCREMENT PRIMARY KEY,
  time TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`

pool.getConnection((err, connection) => {
  if (err) {
    console.error('Failed to connect to MySQL DB:', err)
    return
  }
  console.log('Connected to the MySQL DB - ID is ' + connection.threadId)
  connection.query(CREATE_TIMES_TABLE_SQL, (err) => {
    connection.release()
    if (err) {
      console.error('Failed to create times table:', err)
    } else {
      console.log('Times table was created')
    }
  })
})

export default pool
