import Link from "next/link";
import { MdOutlineAccountCircle } from "react-icons/md";

export default function Header() {
    return (
        <header className="flex justify-between items-center border-b border-gray-300 p-4 h-[60px]">
            <h1 className="text-2xl font-bold">Paythrough Payments</h1>
            <nav className="flex gap-4">
                <MdOutlineAccountCircle size={30} className="text-indigo-500" />
            </nav>
        </header>
    );
}
