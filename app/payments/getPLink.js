"use server";

import dotenv from "dotenv";
import { cookies } from "next/headers";
import { transections, transections_request, users } from "@/db/schema";
import { db } from "@/db/db";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import FetchX from "@/tools/fetchX";

dotenv.config();

function generate_order_reference(mcode) {
    return `${mcode}-${Date.now()}`;
}

export async function getPLink(formData) {
    let redirectUrl; // Do not remove or move this line

    try {
        const amount = formData.get("amount");
        const cookieStore = cookies();
        const rawUserId = cookieStore.get("userid");

        if (!rawUserId?.value) {
            console.error("No user ID cookie found.");
            redirectUrl = "/payments/failure";
            return redirect(redirectUrl);
        }

        let userid;
        try {
            userid = JSON.parse(rawUserId.value);
        } catch (err) {
            console.error("Invalid user ID JSON:", err);
            redirectUrl = "/payments/failure";
            return redirect(redirectUrl);
        }

        const mcodeData = await db.query.users.findFirst({
            where: eq(users.id, userid),
            columns: { mcode: true },
        });

        const mcode = mcodeData?.mcode;

        if (!mcode) {
            console.error("Mcode not found for user:", userid);
            redirectUrl = "/payments/failure";
            return redirect(redirectUrl);
        }

        const order_reference = generate_order_reference(mcode);

        // Insert transaction request
        await db.insert(transections_request).values({
            user_id: userid,
            referance: order_reference,
            amount,
        });

        const { success, error, data } = await FetchX(
            `${process.env.PY_URL}/hosted`,
            {
                token: process.env.PY_TOKEN,
                order_reference,
                amount,
                mcode,
                success_url: "http://localhost:3000/payments/success",
                failure_url: "http://localhost:3000/payments/success",
            }
        );

        if (success && data?.redirect_url) {
            (await cookieStore).set("order_id", data.order_id);

            // Insert transaction details
            await db.insert(transections).values({
                user_id: userid,
                referance: order_reference,
                amount,
                order_id: data.order_id,
                payment_link: data.redirect_url,
                status: data.status,
            });

            redirectUrl = data.redirect_url;
        } else {
            console.error("Payment request failed:", error);
            redirectUrl = "/payments/failure";
        }
    } catch (err) {
        console.error("Unexpected error in getPLink:", err);
        redirectUrl = "/payments/failure";
    } finally {
        return redirect(redirectUrl);
    }
}
