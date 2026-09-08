import jwt from "jsonwebtoken";

export const generateToken = (userID: string, role: string): string => {
  return jwt.sign(
    {
      userID,
      role,
    },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "1d",
    },
  );
};
