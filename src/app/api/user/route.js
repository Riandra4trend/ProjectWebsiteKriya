import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(request) {
    try {
        const users = await prisma.users.findMany({
          orderBy: {
              createdAt: 'desc'
          },
          where: {
              NOT: {
                  role: 'ADMIN'
              }
          }
        });
        return new NextResponse(JSON.stringify(users), {
            status: 200,
        });
    } catch (err) {
        return new NextResponse(err.message, {
            status: 500,
        });
    }
}