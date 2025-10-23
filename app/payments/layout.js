"use client";

import { useEffect } from "react";
import Header from "../components/header";
import Sidebar from "../components/sidebar";
import { TokenVerification } from "./tokenVerification";

export default function PageLayout({ children }) {
    useEffect(() => {
        TokenVerification();
    }, []);

    return (
        <div>
            <Header />
            <section className="flex">
                <Sidebar />
                <main className="w-5/6">{children}</main>
            </section>
        </div>
    );
}
