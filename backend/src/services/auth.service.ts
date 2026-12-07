import prisma from "../lib/prisma";
import bcrypt from "bcryptjs";

export const registerUser = async (
    name: string,
    email: string,
    password:string
) => {
    const existingUser = await prisma.user.findUnique({
        where: {
            email:email,
        }
    });
    if(existingUser){
        return null;
    }
    const hashedPassword = await bcrypt.hash(password, 12);
    const newUser = await prisma.user.create({
    data:{
        name:name,
        email: email,
        password:hashedPassword
    },
    select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
    },
});
return newUser;
};
export const loginUser = async (
  email: string,
  password: string
) => {
  // Find user by email
  const user = await prisma.user.findUnique({
    where: {
      email: email,
    },
  });

  // Check whether user exists
  if (!user) {
    return null;
  }

  // Verify password
  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordValid) {
    return null;
  }

  // Return user details without password
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
};