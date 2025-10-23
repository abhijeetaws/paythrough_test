"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function signoutAction() {
    await cookies().delete("token");
    await cookies().delete("username");
    await cookies().delete("userid");
}

export async function GET() {
    signoutAction();

    return redirect("/signin");
}
