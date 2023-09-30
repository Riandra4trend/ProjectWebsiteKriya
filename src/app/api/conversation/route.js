import getCurrentUser from "@/app/actions/getCurrentUser";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"
import { useSession } from "next-auth/react"

export const POST = async (req) => {
        try {
            const currentUser = await getCurrentUser();
            const body = await req.json()
            const {
                userId
            } = body;
            
            if (!currentUser?.id || !currentUser?.email) {
                return new NextResponse('Unauthorized', { status: 401 })
            }
    
            const exisitingConversations = await prisma.conversation.findMany({
                where : {
                    OR: [
                        {
                            userIds: {
                                equals: [currentUser.id, userId]
                            }
                        },
                        {
                            userIds: {
                                equals: [userId, currentUser.id]
                            }
                        }
                    ]
                }
            })
    
            const singleConversation = exisitingConversations[0];
    
            if (singleConversation) {
                return NextResponse.json(singleConversation);
            }
    
            const newConversation = await prisma.conversation.create({
                data: {
                    users: {
                        connect: [
                            {
                                id: currentUser.id
                            },
                            {
                                id: userId
                            }
                        ]
                    }
                },
                include: {
                    users: true
                }
            });
    
            // newConversation.users.map((user) => {
            //     if (user.email) {
            //       pusherServer.trigger(user.email, "conversation:new", newConversation);
            //     }
            // });
    
            return NextResponse.json(newConversation);
    
        } catch(error) {
            console.log(error)
            return new NextResponse('Internal Error', { status: 500 })
        }
}
    

export async function GET(request) {
    const currentUser = await getCurrentUser();
    if (!currentUser?.id) {
        return [];
    }

    try {
        if (currentUser.role === 'ADMIN') {
            const conversation = await prisma.conversation.findMany({
                orderBy: {
                    lastMessageAt: 'desc'
                },
                where: {
                    userIds: {
                        has: currentUser.id
                    }
                },
                include: {
                    users: true,
                    messages: {
                        include: {
                            sender: true,
                            seen: true,
                        },
                    },
                }
            })
            return new NextResponse(JSON.stringify(conversation), {
                status: 200,
            });
        } 

        const conversation = await prisma.conversation.findMany({
            orderBy: {
                lastMessageAt: 'desc'
            },
            where: {
                id: currentUser.conversationIds[0]
            },
            include: {
                users: true,
                messages: {
                    include: {
                        sender: true,
                        seen: true,
                    },
                },
            }
        })
        
        return new NextResponse(JSON.stringify(conversation), {
            status: 200,
        });


    } catch (error) {
        return new NextResponse(error.message, {
            status: 500,
        });
    }
}