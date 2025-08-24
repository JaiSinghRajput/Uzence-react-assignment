import React, { useState } from "react";
import clsx from "clsx";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "text" | "password";
  clearable?: boolean;
}

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = "outlined",
  size = "md",
  type = "text",
  clearable = false,
}) => {
  const [inputType, setInputType] = useState(type);

  const sizeClasses = {
    sm: "px-2 py-1 text-sm",
    md: "px-3 py-2 text-base",
    lg: "px-4 py-3 text-lg",
  };

  const variantClasses = {
    outlined:
      "border border-gray-300 focus:border-pink-500 focus:ring-2 focus:ring-pink-400/50",
    filled:
      "bg-gray-100 border-transparent focus:ring-2 focus:ring-indigo-400/50",
    ghost:
      "bg-transparent border-b border-gray-300 focus:border-purple-500 focus:ring-1 focus:ring-purple-400/40 rounded-none",
  };

  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label className="text-sm font-semibold text-gray-700 tracking-wide">
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        <input
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          type={inputType}
          className={clsx(
            "w-full rounded-md transition-all duration-300 ease-in-out focus:outline-none shadow-sm",
            sizeClasses[size],
            variantClasses[variant],
            invalid &&
              "border-red-500 text-red-600 focus:ring-red-400/50 focus:border-red-500",
            disabled && "bg-gray-100 cursor-not-allowed opacity-70"
          )}
          aria-invalid={invalid}
          aria-disabled={disabled}
        />

        {/* Clear button */}
        {clearable && value && (
          <button
            type="button"
            onClick={() => onChange?.({ target: { value: "" } } as any)}
            className="absolute right-9 text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            ✕
          </button>
        )}

        {/* Password toggle */}
        {type === "password" && (
          <button
            type="button"
            onClick={() =>
              setInputType(inputType === "password" ? "text" : "password")
            }
            className="absolute right-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            {inputType === "password" ? "👁️" : "🙈"}
          </button>
        )}
      </div>

      {/* Helper / Error text */}
      {invalid && errorMessage ? (
        <span className="text-xs text-red-500 animate-pulse mt-1">
          {errorMessage}
        </span>
      ) : (
        helperText && (
          <span className="text-xs text-gray-500 mt-1">{helperText}</span>
        )
      )}
    </div>
  );
};
