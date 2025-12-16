// Components/TextInput.jsx
import { useRef, useEffect } from "react";

export default function TextInput({
    id,
    name,
    type = "text",
    value,
    className = "",
    autoComplete,
    required,
    isFocused = false,
    onChange,
    placeholder,
    ...props
}) {
    const inputRef = useRef(null);

    useEffect(() => {
        if (isFocused && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isFocused]);

    return (
        <input
            {...props}
            ref={inputRef}
            id={id}
            type={type}
            name={name}
            value={value}
            className={`block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 transition duration-200 ${className}`}
            autoComplete={autoComplete}
            required={required}
            placeholder={placeholder}
            onChange={onChange}
        />
    );
}
