import dotenv from 'dotenv';
dotenv.config();

import mysql from 'mysql2';


console.log('host', process.env.DB_HOST,
    'user', process.env.DB_USER,
    'password', process.env.DB_PASSWORD,
    'database', process.env.DB_NAME)

export const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

connection.connect((err)=>{
    if(err){
        console.error("Database connection error:", err.message);
    }else{
        console.log("Connected to database");
    }
});

export default connection;
