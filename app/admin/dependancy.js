"use server";

import isAdmin from "@/tools/checkAdmin";
import { redirect } from "next/navigation";

export default async function CheckAdmin(func) {
    const isAnAdmin = await isAdmin(); // Ensure async check

    if (!isAnAdmin) {
        return redirect("/signout");
    }

    return func(); 
}
