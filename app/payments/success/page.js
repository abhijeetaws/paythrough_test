"use client";

import { useEffect } from "react";
import checkPaymentStatus from "./checkStatus";

export default function Success() {
    useEffect(() => {
        checkPaymentStatus();
    });

    return (
        <div>
            <h1 className="text-3xl font-bold text-green-500">Success</h1>
        </div>
    );
}
