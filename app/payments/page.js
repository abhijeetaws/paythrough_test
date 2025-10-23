"use client";

import { useEffect, useState } from "react";
import { Button, Input } from "../components/elements";
import { IoShieldCheckmark } from "react-icons/io5";
import { getPLink } from "./getPLink";

export default function Payments() {
    let [username, setUsername] = useState("Full Name");

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const user = urlParams.get("user");
        setUsername(user);
    }, []);

    return (
        <section className="flex justify-center items-center h-[calc(100vh-60px)]">
            <div className="flex flex-col p-6 bg-gradient-to-tr from-indigo-600 to-indigo-300 rounded-2xl">
                <form action={getPLink}>
                    <Input
                        label="Amount"
                        name="amount"
                        type="text"
                        className="mb-4 text-lg font-medium text-white"
                        labelClassName="text-white"
                    />
                    <Button
                        type="submit"
                        className="mt-4 bg-white p-2 rounded-lg text-indigo-500"
                    >
                        Pay Now
                    </Button>
                </form>
                {/* <form className="h-50 w-85 p-4 flex flex-col bg-white/30  backdrop-filter backdrop-blur-sm rounded-lg border border-gray-300">
                    <header className="flex justify-between items-center mb-6 px-2">
                        <IoShieldCheckmark size={30} className="text-white" />
                        <h1 className="text-lg font-medium text-white">
                            Secure Payments
                        </h1>
                    </header>
                    <Input
                        placeholder="Card Number"
                        className="h-8 mb-1 text-white text-xl font-bold border-none focus:ring-1 focus:ring-indigo-500"
                        value="1234 XXXX XXXX 5678"
                    />
                    <span className="flex items-center justify-between">
                        <Input
                            placeholder="MM/YY"
                            className="h-8 mb-1 text-white font-bold border-none focus:ring-1 focus:ring-indigo-500"
                            value="12/30"
                        />
                        <Input
                            placeholder="CVV"
                            type="password"
                            className="h-8 mb-1 text-white font-bold border-none focus:ring-1 focus:ring-indigo-500"
                            value="123"
                            eyeColor="text-white"
                        />
                    </span>
                    <Input
                        placeholder="Name"
                        className="h-8 text-white font-bold border-none focus:ring-1 focus:ring-indigo-500"
                        value="Full Name"
                    />
                </form>
                <Input
                    label="Phone number"
                    type="text"
                    className="mb-2 text-lg font-medium text-white"
                    labelClassName="text-white mt-2"
                /> */}
            </div>
        </section>
    );
}
