const express = require("express");
const { Pool } = require("pg");
const app = express();
app.use(express.json());

// Konfigurasi database
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "postgres",
  password: "12345678",
  port: 5432,
});

// 1. GET - Melihat SEMUA kursus (GET all data)
app.get("/api/courses", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM courses");
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. GET BY ID - Melihat SATU kursus berdasarkan ID (GET data by ID)
app.get("/api/courses/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM courses WHERE id = $1", [
      id,
    ]);
    if (result.rows.length === 0)
      return res.status(404).json({ message: "Data tidak ditemukan" });
    res.status(200).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. POST - Membuat data kursus BARU (POST buat data baru)
app.post("/api/courses", async (req, res) => {
  try {
    const { title, description, price, level } = req.body; // tambahkan level
    const result = await pool.query(
      "INSERT INTO courses (title, description, price, level) VALUES ($1, $2, $3, $4) RETURNING *",
      [title, description, price, level],
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}); 
// 4. PUT - Mengupdate data kursus berdasarkan ID (PUT update data)
app.put("/api/courses/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, price } = req.body;
    const result = await pool.query(
      "UPDATE courses SET title = $1, description = $2, price = $3 WHERE id = $4 RETURNING *",
      [title, description, price, id],
    );
    res.status(200).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. DELETE - Menghapus data kursus berdasarkan ID (DELETE hapus data)
app.delete("/api/courses/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM courses WHERE id = $1", [id]);
    res.status(200).json({ message: "Data berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server HidroTani jalan di port ${PORT}`));
