"use server";

import bcrypt from "bcrypt";
import { db } from "@/db/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { generateJWTToken } from "@/tools/jwt";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export default async function handleSignIn(formData) {
    // Get form data
    const username = formData.get("email");
    const password = formData.get("password");

    // Check for missing fields
    if (!username || !password) {
        return redirect("/signin", "missing-credentials");
    }

    // Query the database for the user
    const result = await db.query.users.findFirst({
        where: eq(users.username, username),
        columns: { password: true, id: true },
    });

    // If no user found, redirect with error
    if (!result) {
        return redirect("/signin", "invalid-credentials");
    }

    const { id: userDbId, password: userDbPassword } = result;

    // Compare passwords
    const match = await bcrypt.compare(password, userDbPassword);

    // If password matches, generate JWT token and set in cookies
    if (match) {
        const token = await generateJWTToken({ id: userDbId, username });

        // Make sure the token is a serializable string
        if (typeof token !== "string") {
            console.error("Generated token is not a valid string");
            return redirect("/signin", "internal-error");
        }

        // Set the token in cookies
        (await cookies()).set("token", token, {
            httpOnly: true,
            maxAge: 60 * 60, // 1 hour
            secure: process.env.NODE_ENV === "production",
        });

        return redirect(`/payments?user=${username}`);
    } else {
        // Invalid password
        return redirect("/signin?message=invalid-credentials");
    }
}
