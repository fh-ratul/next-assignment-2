export interface User{
    name:string,
    email:string,
    password:string,
    role:string,
}

export type ROLES = "contributor" | "maintainer";

export interface Issue {
  id?: number;
  title: string;
  description: string;
  type: "bug" | "feature_request";
  status?: "open" | "in_progress" | "resolved";
  reporter_id: number;
  created_at?: string;
  updated_at?: string;
}

export interface JwtPayload {
  id: number;
  name: string;
  role: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}
