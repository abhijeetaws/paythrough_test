import isAdmin from "@/tools/checkAdmin";
import { redirect } from "next/navigation";

export default function Admin() {
    const isAnAdmin = isAdmin();

    if (!isAnAdmin) {
        redirect("/signout");
    }

    return (
        <div>
            <h1 className="text-3xl font-bold underline">Admin</h1>
        </div>
    );
}
