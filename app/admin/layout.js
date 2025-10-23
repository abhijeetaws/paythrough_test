"use client";

import AdminSidebar from "../components/adminSidebar";
import Header from "../components/header";

export default function PageLayout({ children }) {
    return (
        <div>
            <Header />
            <section className="flex">
                <AdminSidebar />
                <main className="w-5/6">{children}</main>
            </section>
        </div>
    );
}
