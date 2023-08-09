import connectMongoDB from "@/helpers/db";
import User from "@/models/userModel";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

export const POST = async (request) => {
    const {fullName, email, phone, fax, password, companyName, abn} = await request.json();
    
    await connectMongoDB();

    const user = await User.findOne({email})
    if (user) {
        throw new Error('Email already exists');
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 5)

        const newUser = new User({
            fullName,
            email,
            phone,
            fax,
            password: hashedPassword,
            companyName,
            abn,
        });
        await newUser.save();
        return new NextResponse(JSON.stringify(newUser), {
            status: 201,
        });
    } catch (err) {
        return new NextResponse(err.message, {
            status: 500,
        });
    }
}