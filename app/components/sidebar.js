import Link from "next/link";
import { MdPayment } from "react-icons/md";
import { RiMoneyRupeeCircleLine } from "react-icons/ri";
import { RxExit } from "react-icons/rx";

export default function Sidebar() {
    return (
        <div className="flex flex-col pt-10 px-10 gap-5 w-1/6 border-r border-gray-300 h-[calc(100vh-60px)]">
            <Link href="/" className="flex items-center gap-2">
                <MdPayment size={20} />
                <p>Payment</p>
            </Link>
            <Link href="/about" className="flex items-center gap-2">
                <RiMoneyRupeeCircleLine size={20} />
                <p>Transection</p>
            </Link>
            <Link
                href="/signout"
                className="mt-auto p-4 flex items-center gap-2 border-t border-gray-300"
            >
                <RxExit size={20} />
                <p>Signout</p>
            </Link>
        </div>
    );
}
