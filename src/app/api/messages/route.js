import getCurrentUser from "@/app/actions/getCurrentUser";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import Pusher from "pusher";

 export async function POST(request) {
    try {
        const currentUser = await getCurrentUser();
        const body = await request.json();
        const { message, conversationId, type } = body;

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

        const updatedConversation = await prisma.conversation.update({
            where: {
                id: conversationId
            },
            data: {
                lastMessageAt: new Date(),
                messages: {
                    connect: {
                        id: newMessage.id
                    }
                },
            },
            include: {
                users: true,
                messages: {
                    include: {
                        seen: true
                    }
                }
            }
        })

        const pusher = new Pusher({
            appId: process.env.PUSHER_APP_ID,
            key: process.env.NEXT_PUBLIC_PUSHER_APP_KEY,
            secret: process.env.PUSHER_SECRET,
            cluster: 'ap1',
            useTLS: true
        })

        await pusher.trigger(conversationId, 'messages:new', newMessage)
        const lastMessage = updatedConversation.messages[updatedConversation.messages.length - 1];
        await pusher.trigger(process.env.ADMIN_EMAIL, 'conversation:update', lastMessage)
        return NextResponse.json(newMessage);
    } catch (error) {
        console.log("error di api mes")
        console.log(error);
        return new NextResponse('InternalError', { status: 500 })
    }
 }