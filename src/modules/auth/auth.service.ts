import bcrypt from "bcryptjs";
import type { User } from "../../types";
import { pool } from "../../db";

const signupIntodb = async (payload: User) => {
  const { name, email, password, role } = payload;
  const hashPassword = await bcrypt.hash(password, 16);
  const result = await pool.query(
    `
        
        INSERT INTO users (name, email, password, role) VALUES($1,$2,$3,$4) RETURNING *

        `,
    [name, email, hashPassword, role],
  );

  delete result.rows[0].password;
  return result;
};

export const authService = {
  signupIntodb,
};
