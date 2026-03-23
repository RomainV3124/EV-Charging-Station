const pool = require("../config/db");
const { validationResult } = require("express-validator");
const { buildQuery } = require("../utils/queryBuilder");

// CREATE
exports.createStation = async (req, res) => {
  try {
    const {
      name,
      address,
      pincode,
      connector_type,
      status,
      location_link,
    } = req.body || {};

    const image = req.file ? req.file.filename : null;

    const result = await pool.query(
      `INSERT INTO stations 
      (name,address,pincode,connector_type,status,image,location_link)
      VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [name, address, pincode, connector_type, status, image, location_link]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// GET (Pagination + Search + Filter)
exports.getStations = async (req, res) => {
  const { page = 1, limit = 6, search = "", status } = req.query;

  const offset = (page - 1) * limit;

  const { query, values } = buildQuery({
    search,
    status,
    limit,
    offset,
  });

  const data = await pool.query(query, values);

  // const count = await pool.query("SELECT COUNT(*) FROM stations");

  const countQuery = `
  SELECT COUNT(*) FROM stations
  WHERE ($1 = '' OR name ILIKE $1 OR address ILIKE $1)
  AND ($2 = '' OR status = $2)
`;

  const countValues = [
    `%${search}%`,
    status || ""
  ];

  const count = await pool.query(countQuery, countValues);

  res.json({
    data: data.rows,
    total: count.rows[0].count,
  });
};

// UPDATE
exports.updateStation = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      address,
      pincode,
      connector_type,
      status,
      location_link,
    } = req.body;

    const image = req.file ? req.file.filename : null;

    const result = await pool.query(
      `UPDATE stations SET 
      name=$1,address=$2,pincode=$3,
      connector_type=$4,status=$5,
      image=COALESCE($6, image),
      location_link=$7
      WHERE id=$8 RETURNING *`,
      [name, address, pincode, connector_type, status, image, location_link, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// DELETE
exports.deleteStation = async (req, res) => {
  await pool.query("DELETE FROM stations WHERE id=$1", [
    req.params.id,
  ]);
  res.json({ message: "Deleted" });
};