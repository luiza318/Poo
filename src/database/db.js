const mysql = require('mysql2/promise');

const conectar = async () => {
  return await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'senai', 
    database: 'biblioteca' 
  });
};

module.exports = conectar;