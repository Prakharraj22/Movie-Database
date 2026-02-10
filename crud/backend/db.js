const { Pool } = require("pg");

const pool = new Pool({
  user: "movie_user",
  host: "localhost",
  database: "moviedb",
  password: "MoviePass123",
  port: 5432,
});

module.exports = pool;
