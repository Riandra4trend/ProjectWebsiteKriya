import { prisma } from "@/lib/prisma";

import getSession from "./getSession";

const getCurrentUser = async () => {
  try {
    const session = await getSession();
    if (!session?.user?.email) {
      
      return null;
    }
    
    const currentUser = await prisma.users.findUnique({
      where: {
        email: session.user.email
      },
    });

    if (!currentUser) {
      return null;
    }
    return currentUser;
  } catch (error) {
    return null;
  }
};

export default getCurrentUser;