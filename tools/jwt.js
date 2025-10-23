import { SignJWT, jwtVerify } from "jose";
import dotenv from "dotenv";
import { redirect } from "next/navigation";

dotenv.config();

export async function generateJWTToken({ id, username }) {
    const token = await new SignJWT({ id, username })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("1h")
        .sign(new TextEncoder().encode(process.env.JWT_SECRET));
    return token;
}

export async function verifyToken(token) {
    try {
        const { payload } = await jwtVerify(
            token,
            new TextEncoder().encode(process.env.JWT_SECRET)
        );
        return payload;
    } catch (error) {
        return redirect("/signout");
    }
}
