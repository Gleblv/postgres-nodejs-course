const Pool = require('pg').Pool;

const pool = new Pool({
    user: 'leus',
    password: 'root',
    host: 'localhost',
    port: '5432',
    database: 'psql_course'
});

module.exports = pool;