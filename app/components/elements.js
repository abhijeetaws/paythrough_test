"use client";
import { useState, useEffect } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

export function Input({
    label,
    type = "text",
    value: propValue,
    onChange,
    className = "",
    labelClassName = "",
    eyeColor = "text-gray-600",
    id,
    ...rest
}) {
    const [value, setValue] = useState(propValue || "");
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        setValue(propValue || "");
    }, [propValue]);

    const handleChange = (e) => {
        setValue(e.target.value);
        if (onChange) onChange(e);
    };

    const isPasswordType = type === "password";
    const inputType = isPasswordType && showPassword ? "text" : type;
    const inputId =
        id ||
        `input-${label?.toLowerCase().replace(/\s+/g, "-") || Math.random()}`;

    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={inputId}
                    className={`mb-1 block ${labelClassName}`}
                >
                    {label}
                </label>
            )}
            <div className="relative">
                <input
                    id={inputId}
                    type={inputType}
                    className={`border border-gray-300 rounded-md p-2 pr-10 w-full focus:outline-none focus:border-indigo-500 ${className}`}
                    value={value}
                    onChange={handleChange}
                    {...rest}
                />
                {isPasswordType && (
                    <div
                        className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-gray-600"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? (
                            <FiEye className={eyeColor} />
                        ) : (
                            <FiEyeOff className={eyeColor} />
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
export function Button({ children, ...props }) {
    return (
        <button
            className="bg-indigo-500 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md"
            {...props}
        >
            {children}
        </button>
    );
}
