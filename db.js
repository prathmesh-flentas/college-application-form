const { Pool } = require('pg');

const pool = new Pool({
  user: 'admin1',
  host: 'prathmesh-poc-200.cluster-czwgmu2mqg1v.ap-south-1.rds.amazonaws.com',
  database: 'college_app',
  password: 'Prathmesh123',
  port: 5432,
  ssl: {
    require: true,
    rejectUnauthorized: false
  }
});

module.exports = pool;
