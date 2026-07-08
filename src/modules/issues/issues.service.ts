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

const updateIssueInDB = async(payload: Issue, id: string)=>{


    const {title, description, type} = payload;
    const result = await pool.query(`
    UPDATE issues 
    SET 
    title=$1, 
    description=$2, 
    type=$3
    WHERE id=$4
    RETURNING *`,[title, description, type, id]);
    return result.rows[0] || null
    }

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
