import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(request) {
    try {
        const products = await prisma.products.findMany({
            orderBy: {
              random: true,
            },
          });

        return new NextResponse(JSON.stringify(products), {
            status: 200,
        });
    } catch (err) {
        return new NextResponse(err.message, {
            status: 500,
        });
    }
}