const db = require('../configure/db');

// Get campuses
const getCampuses = async (page, limit) => {
  const offset = (page - 1) * limit;
  const countQuery = `SELECT COUNT(*) FROM campus`;

  const dataQuery = `
    SELECT *
    FROM campus
    ORDER BY campus_id
    LIMIT $1 OFFSET $2
  `;

  const campuses = await db.query(dataQuery, [limit, offset]);
  const total = await db.query(countQuery);

  return {
    total: parseInt(total.rows[0].count),
    page,
    limit,
    data: campuses.rows
  };
};


// Get campus by ID
const getCampusById = async (id) => {
  const query = `
    SELECT *
    FROM campus
    WHERE campus_id = $1
  `;

  const result = await db.query(query, [id]);
  return result.rows[0];
};

module.exports = {
  getCampuses,
  getCampusById
};
