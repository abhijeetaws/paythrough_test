"use server";

import tokenVerification from "@/tools/tokenVerification";

export async function TokenVerification() {
    return tokenVerification();
}
