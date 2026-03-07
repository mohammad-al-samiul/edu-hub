export type TUserRole = "STUDENT" | "INSTRUCTOR" | "ADMIN";

export interface IUser {
  name: string;
  email: string;
  password: string;
  role: TUserRole;
  deletedAt?: Date | null;
}
