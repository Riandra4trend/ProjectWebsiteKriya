import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

export const POST = async (request) => {
    const {fullName, email, phone, fax, password, companyName, abn} = await request.json();

    // change fax from string to number
    const faxNumber = parseInt(fax);
    const abnNumber = parseInt(abn);
    
    const user = await prisma.users.findUnique({
        where: {
            email: email
        }
    })

    if (user) {
        throw new Error('Email already exists');
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 5)

        const newUser = await prisma.users.create({
            data: {
                fullName,
                email,
                phone,
                fax: faxNumber,
                password: hashedPassword,
                companyName,
                abn: abnNumber,
                role: 'USER'
            }
        });

        return new NextResponse(JSON.stringify(newUser), {
            status: 201,
        });
    } catch (err) {
        return new NextResponse(err.message, {
            status: 500,
        });
    }
}