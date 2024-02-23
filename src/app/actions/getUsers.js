
import { prisma } from "@/lib/prisma"
import getSession from "./getSession"

const getUsers = async () => {
    const session = await getSession();

    if (!session?.user?.email) {
        return [];
    }

    try {
        const users = await prisma.users.findMany({
            orderBy: {
                createdAt: 'desc'
            },
            where: {
                NOT: {
                    email: session.user.email,
                    role: 'ADMIN'
                }
            }
        });
        
        return users
    } catch (error) {

    }
}

export default getUsers;