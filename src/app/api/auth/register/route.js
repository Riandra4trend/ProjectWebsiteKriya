import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import axios from 'axios';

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
        console.log(newUser)
        const admin = await prisma.users.findMany({
            where: {
                role: 'ADMIN'
            }
        });
        console.log(admin);

        const newConversation = await prisma.conversation.create({
            data: {
                name : fullName,
                userIds: [
                    newUser.id, // Menghubungkan pengguna baru
                    admin[0].id , // Menghubungkan admin
                ],  
            }
        })
        console.log(newConversation);
        const updatedUser = await prisma.users.update({
            where: {
              id: newUser.id, // ID pengguna yang baru dibuat
            },
            data: {
              conversationIds: {
                push: newConversation.id, // Menambahkan ID percakapan baru ke conversationIds
              },
            },
          });
        console.log(updatedUser);
        return new NextResponse(JSON.stringify(updatedUser), {
            status: 201,
        });
    } catch (error) {
        console.log(error)
        return new NextResponse(error.message, {
            status: 500,
        });
    }
}