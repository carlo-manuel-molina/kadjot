// Database configuration template
// Copy this file to config.js and update with your MySQL credentials

module.exports = {
    host: 'localhost',
    user: 'YOUR_MYSQL_USERNAME',      // Change this to your MySQL username
    password: 'YOUR_MYSQL_PASSWORD',  // Change this to your MySQL password
    database: 'kadjot_fitness',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};
