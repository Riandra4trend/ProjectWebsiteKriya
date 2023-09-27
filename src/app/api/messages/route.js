 import getCurrentUser from "@/app/actions/getCurrentUser";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

 export async function POST(request) {
    try {
        const currentUser = await getCurrentUser();
        const body = await request.json();
        const { message, conversationId, type } = body;

        console.log(body);
        if (!currentUser?.id || !currentUser?.email) {
            return new NextResponse('Unauthorized', { status: 401 });
        }

        const newMessage = await prisma.message.create({
            data: {
                body: message,
                conversation: {
                    connect: {
                        id: conversationId
                    }
                },
                sender: {
                    connect: {
                        id: currentUser.id
                    }
                },
                seen: {
                    connect: {
                        id: currentUser.id
                    }
                },
                messageType: type,
            },
            include: {
                seen: true,
                sender: true
            }
        });

        // const updatedConversation = await prisma.conversation.update({
        //     where: {
        //         id: conversationId
        //     },
        //     data: {
        //         lastMessageAt: new Date(),
        //         messages: {
        //             connect: {
        //                 id: newMessage.id
        //             }
        //         },
        //         messageType: type,
        //     },
        //     include: {
        //         users: true,
        //         message: {
        //             include: {
        //                 seen: true
        //             }
        //         }
        //     }
        // })

        return NextResponse.json(newMessage);
    } catch (error) {
        console.log(error);
        return new NextResponse('InternalError', { status: 500 })
    }
 }