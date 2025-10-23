"use server";

import { db } from "@/db/db";
import { merchantDetails, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

export default async function createMerchant(formData) {
    const merchant_name = formData.get("merchant_name");
    const email = formData.get("email");
    const password = formData.get("password");
    const aadhaar_number = formData.get("aadhaar_number");
    const pan_number = formData.get("pan_number");
    const bank_account_number = formData.get("bank_account_number");
    const ifsc_code = formData.get("ifsc_code");
    const phone_number = formData.get("phone_number");

    if (
        !merchant_name ||
        !email ||
        !password ||
        !aadhaar_number ||
        !pan_number ||
        !bank_account_number ||
        !ifsc_code ||
        !phone_number
    ) {
        return redirect("/admin/create?error=missing-fields");
    }

    let redirectUrl;

    try {
        // Insert user with merchant_id
        const userResult = await db.insert(users).values({
            username: email,
            password,
        });

        const userId = userResult[0].insertId;

        // Insert merchant and get inserted ID
        const merchantResult = await db.insert(merchantDetails).values({
            merchant_name,
            aadhaar_number,
            pan_number,
            bank_account_number,
            ifsc_code,
            phone_number,
            user_id: userId,
        });

        const merchantId = merchantResult[0].insertId;

        const userUpdateResult = await db
            .update(users)
            .set({
                merchant_id: merchantId,
            })
            .where(eq(users.id, userId));

        if (userUpdateResult.affectedRows !== 1) {
            redirectUrl = "/admin/create?error=unable to create merchant";
        }
    } catch (e) {
        console.error(e);
        redirectUrl = "/admin/create?error=unable to create merchant";
    } finally {
        return redirect(redirectUrl);
    }
}
