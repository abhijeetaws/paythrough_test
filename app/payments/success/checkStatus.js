"use server";

import { getX } from "@/tools/fetchX";
import { cookies } from "next/headers";

export default async function checkPaymentStatus() {
    const cookieStore = cookies();
    const order_id = cookieStore.get("order_id")?.value;

    const { success, _, data } = getX(
        `${process.env.PY_URL}/hosted-status/${order_id}`
    );

    if (success) {
        console.log(data);
    }
}
