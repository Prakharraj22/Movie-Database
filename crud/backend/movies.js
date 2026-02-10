const express = require("express");
const router = express.Router();
const pool = require("./db");

router.get("/", async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM movie ORDER BY movieid DESC"
  );
  res.json(result.rows);
});

router.post("/", async (req, res) => {
  const {
    title,
    releaseyear,
    duration,
    genre,
    director,
    language,
    review,
    rating
  } = req.body;

  const result = await pool.query(
    `INSERT INTO movie
     (title, releaseyear, duration, genre, director, language, review, rating)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
     RETURNING *`,
    [
      title,
      releaseyear ? parseInt(releaseyear) : null,
      duration ? parseInt(duration) : null,
      genre,
      director,
      language,
      review,
      rating ? parseFloat(rating) : null
    ]
  );

  res.json(result.rows[0]);
});

router.put("/:id", async (req, res) => {
  const {
    title,
    releaseyear,
    duration,
    genre,
    director,
    language,
    review,
    rating
  } = req.body;

  const result = await pool.query(
    `UPDATE movie
     SET title=$1,
         releaseyear=$2,
         duration=$3,
         genre=$4,
         director=$5,
         language=$6,
         review=$7,
         rating=$8
     WHERE movieid=$9
     RETURNING *`,
    [
      title,
      releaseyear ? parseInt(releaseyear) : null,
      duration ? parseInt(duration) : null,
      genre,
      director,
      language,
      review,
      rating ? parseFloat(rating) : null,
      req.params.id
    ]
  );

  res.json(result.rows[0]);
});

router.delete("/:id", async (req, res) => {
  await pool.query(
    "DELETE FROM movie WHERE movieid=$1",
    [req.params.id]
  );
  res.json({ message: "Deleted" });
});

module.exports = router;
