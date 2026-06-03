import mysql from "mysql2/promise";

const connection = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'SRMS'
});

const testConnection = async () => {
    try {
        const connect = await connection.getConnection();
        console.log('Connected successfully');
        connect.release();
    } catch (err) {
        console.error(err);
    }
}

testConnection();

export default connection;