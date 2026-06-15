import { pool } from "../../db";
import type { Issue } from "../../types";

const createIssueIntoDB = async (
  payload: Pick<Issue, "title" | "description" | "type">,
  reporter_id: number,
) => {
  const { title, description, type } = payload;
  const result = await pool.query(
    `INSERT INTO issues (title, description, type, reporter_id)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [title, description, type, reporter_id],
  );
  return result.rows[0];
};

const getAllIssuesFromDB = async (filters: {
  sort?: string;
  status?: string;
  type?: string;
  search?: string;
}) => {
  const conditions: string[] = [];
  const values: any[] = [];
  let paramIndex = 1;

  if (filters.status) {
    conditions.push(`i.status = $${paramIndex}`);
    values.push(filters.status);
    paramIndex++;
  }

  if (filters.type) {
    conditions.push(`i.type = $${paramIndex}`);
    values.push(filters.type);
    paramIndex++;
  }

  if (filters.search) {
    conditions.push(`i.title ILIKE $${paramIndex}`);
    values.push(`%${filters.search}%`);
    paramIndex++;
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const order = filters.sort === "oldest" ? "ASC" : "DESC";

  const result = await pool.query(
    `SELECT i.*, u.id AS reporter_id, u.name AS reporter_name, u.role AS reporter_role
     FROM issues i
     JOIN users u ON i.reporter_id = u.id
     ${whereClause}
     ORDER BY i.created_at ${order}`,
    values,
  );
  return result.rows;
};

const getSingleIssueFromDB = async (id: number) => {
  const result = await pool.query(
    `SELECT i.*, u.id AS reporter_id, u.name AS reporter_name, u.role AS reporter_role
     FROM issues i
     JOIN users u ON i.reporter_id = u.id
     WHERE i.id = $1`,
    [id],
  );
  return result.rows[0] || null;
};

const updateIssueInDB = async (
  id: number,
  payload: Partial<Pick<Issue, "title" | "description" | "type" | "status">>,
) => {
  const fields: string[] = [];
  const values: any[] = [];
  let paramIndex = 1;

  for (const [key, value] of Object.entries(payload)) {
    if (value !== undefined) {
      fields.push(`${key} = $${paramIndex}`);
      values.push(value);
      paramIndex++;
    }
  }

  if (fields.length === 0) {
    const existing = await pool.query("SELECT * FROM issues WHERE id = $1", [
      id,
    ]);
    return existing.rows[0] || null;
  }

  fields.push(`updated_at = NOW()`);
  values.push(id);

  const result = await pool.query(
    `UPDATE issues SET ${fields.join(", ")} WHERE id = $${paramIndex} RETURNING *`,
    values,
  );
  return result.rows[0] || null;
};

const deleteIssueFromDB = async (id: number) => {
  const result = await pool.query(
    "DELETE FROM issues WHERE id = $1 RETURNING *",
    [id],
  );
  return result.rows[0] || null;
};

export const issueService = {
  createIssueIntoDB,
  getAllIssuesFromDB,
  getSingleIssueFromDB,
  updateIssueInDB,
  deleteIssueFromDB,
};
