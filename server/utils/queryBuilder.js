exports.buildQuery = ({ search, status, limit, offset }) => {
  let query = "SELECT * FROM stations WHERE 1=1";
  let values = [];

  if (search) {
    values.push(`%${search}%`);
    query += ` AND (name ILIKE $${values.length} OR address ILIKE $${values.length})`;
  }

  if (status) {
    values.push(status);
    query += ` AND status = $${values.length}`;
  }

  values.push(limit);
  values.push(offset);

  query += ` ORDER BY id DESC LIMIT $${values.length - 1} OFFSET $${values.length}`;

  return { query, values };
};