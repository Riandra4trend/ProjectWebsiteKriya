import { prisma } from '@/lib/prisma'
import getCurrentUser from './getCurrentUser';

const getConversations = async () => {
    const currentUser = await getCurrentUser();
    if (!currentUser?.id) {
        
        return [];
    }

    try {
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
                messages: true
            }
        })
        console.log(conversation)
        console.log("kosong")
        return conversation;
    } catch (error) {
        console.log("kosong error")
        return [];
    }
}

export default getConversations;