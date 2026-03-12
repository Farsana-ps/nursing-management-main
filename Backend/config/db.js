import mysql from 'mysql2'

export const db = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'farsana@2004',
    database:'nursing'
})

export default db