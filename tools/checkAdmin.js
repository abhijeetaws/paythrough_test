import { db } from "@/db/db";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { users } from "@/db/schema";

export default async function isAdmin() {
    const cookieData = await cookies();
    const userId = cookieData.get("userid")?.value;

    if (!userId) {
        return false;
    }

    let result;

    try {
        result = await db.query.users.findFirst({
            where: eq(users.id, userId),
            columns: { is_admin: true },
        });
    } catch (error) {
        return false;
    } finally {
        return result?.is_admin;
    }
}
