"use server";

import { sendEmail } from "@/lib/employee/sendEmail";

export default async function SendEmailAction () {
    await sendEmail();

    return {
        success: true
    }
}