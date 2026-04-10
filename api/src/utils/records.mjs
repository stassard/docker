import pool from './mysqlPool.mjs'

const readRecords = () =>
  new Promise((resolve, reject) =>
    pool.getConnection((err, connection) => {
      if (err) return reject(err)
      connection.query(
        'SELECT * FROM `times` ORDER BY created_at DESC',
        (err, results) => {
          connection.release()
          if (err) return reject(err)
          resolve(results)
        }
      )
    })
  )

const insertRecord = (time) =>
  new Promise((resolve, reject) =>
    pool.getConnection((err, connection) => {
      if (err) return reject(err)
      connection.query(
        `INSERT INTO times (time) VALUES ('${time}')`,
        (err, result) => {
          connection.release()
          if (err) return reject(err)
          console.log(`New time ${time} was saved to the DB`)
          resolve(result)
        }
      )
    })
  )

const deleteRecord = (id) =>
  new Promise((resolve, reject) =>
    pool.getConnection((err, connection) => {
      if (err) return reject(err)
      connection.query(`DELETE FROM times WHERE id=${id}`, (err, result) => {
        connection.release()
        if (err) return reject(err)
        console.log(`Time with id ${id} was deleted from the DB`)
        resolve(result)
      })
    })
  )

export { readRecords, insertRecord, deleteRecord }
