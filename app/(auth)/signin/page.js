import { Button, Input } from "@/app/components/elements";
import Link from "next/link";
import handleSignIn from "./do";

export default function SignIn() {
    return (
        <main className="grid place-items-center h-screen p-4">
            <form
                action={handleSignIn}
                className="bg-white flex flex-col gap-2 p-4 border border-gray-300 rounded-lg shadow w-full lg:w-1/3"
            >
                <h1 className="text-2xl font-bold text-indigo-500">Sign In</h1>
                <p className="text-sm text-gray-500 mb-4">
                    please sign in with your credentials
                </p>
                <Input
                    label="Email"
                    type="email"
                    name="email"
                    placeholder="email"
                />
                <Input
                    label="Password"
                    type="password"
                    name="password"
                    placeholder="password"
                />
                <Link
                    href="/forgot-password"
                    className="text-sm text-indigo-500 mb-2"
                >
                    Forgot Password?
                </Link>
                <Button type="submit">Sign In</Button>
                <p className="text-sm text-gray-500 text-center my-2">
                    You can send us an{" "}
                    <Link
                        href="mailto:info@paythrough.in"
                        className="text-indigo-500 underline"
                    >
                        email
                    </Link>{" "}
                    to create an account
                </p>
            </form>
        </main>
    );
}
