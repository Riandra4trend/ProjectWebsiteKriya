import { prisma } from "@/lib/prisma";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt";

export const authOptions = {
    providers: [
        CredentialsProvider({
            id:"credentials",
            name:"Credentials",
            credentials: {
                email: { label: "Email", type: "email", required: true },
                password: { label: "Password", type: "password", required: true }
            },
            async authorize(credentials) {
                try{
                    const user = await prisma.users.findUnique({
                        where: {
                            email: credentials.email
                        }
                    })

                    if (user) {
                        const isPasswordCorrect = await bcrypt.compare(credentials.password, user.password) 
                        if (isPasswordCorrect) {
                            return user;
                        } else {
                            throw new Error("Wrong Credentials")
                        }
                    } else {
                        throw new Error("User not found!")
                    }
                } catch(err) {
                    throw new Error(err)
                }
            }
        })
    ],
    pages: {
        error: '/login',
    },
}

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST }