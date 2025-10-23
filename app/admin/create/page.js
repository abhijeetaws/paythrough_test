import { Button, Input } from "@/app/components/elements";
import createMerchant from "./do";

export default function Create() {
    return (
        <div className="flex items-center justify-center h-[calc(100vh-60px)]">
            <form
                action={createMerchant}
                className="flex flex-col gap-4 w-1/2 bg-white border border-gray-300 p-4 rounded-lg"
            >
                <Input label="Merchant Name" name="merchant_name" type="text" />
                <Input label="Merchant Email" name="email" type="email" />
                <span className="flex gap-4">
                    <Input
                        label="Aadhaar Number"
                        name="aadhaar_number"
                        type="text"
                    />
                    <Input label="Pan Number" name="pan_number" type="text" />
                </span>
                <span className="flex gap-4">
                    <Input
                        label="Bank Account Number"
                        name="bank_account_number"
                        type="text"
                    />
                    <Input label="IFSC Code" name="ifsc_code" type="text" />
                </span>
                <span className="flex gap-4">
                    <Input
                        label="Phone Number"
                        name="phone_number"
                        type="text"
                    />
                    <Input label="Password" name="password" type="password" />
                </span>
                <Button type="submit">Create</Button>
            </form>
        </div>
    );
}
