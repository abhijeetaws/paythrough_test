"use client";

import { useEffect, useState } from "react";

export default function Home() {
    const [user, setUser] = useState("Hello");

    useEffect(() => {
        // get use from url query params
        const urlParams = new URLSearchParams(window.location.search);
        const user = urlParams.get("user");
        setUser(user);
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-bold underline">Welcome, {user}</h1>
        </div>
    );
}
