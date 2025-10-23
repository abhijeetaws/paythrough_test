import { cookies } from "next/headers";
import { verifyToken } from "./jwt";

export default async function tokenVerification() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token");

    const isVerified = await verifyToken(token?.value);

    if (!isVerified) {
        return redirect("/signout");
    }

    cookieStore.set("username", isVerified.username);
    cookieStore.set("userid", isVerified.id);

    return true;
}
