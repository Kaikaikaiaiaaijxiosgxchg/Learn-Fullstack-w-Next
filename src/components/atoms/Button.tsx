interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    variant?: "primary" | "secondary" | "danger" | "success";
    size?: "sm" | "md" | "lg";
    disabled?: boolean;
    className?: string;
}

export const Button: React.FC<ButtonProps> = ({
    children,
    onClick,
    type = "button",
    variant = "primary",
    size = "md",
    disabled = false,
    className = "",
}) => {
    const baseStyles = "font-medium rounded-lg focus:outline-none focus:ring-2 transition-colors duration-300";

    const variants = {
        primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-300",
        secondary: "bg-gray-400 text-white hover:bg-gray-500 focus:ring-gray-100",
        danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-300",
        success: "bg-green-600 text-white hover:bg-green-700 focus:ring-green-300",
    };

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-4 py-2 text-sm",
        lg: "px-6 py-3 text-base",
    };

    const disabledStyles = disabled ? "opacity-50 cursor-not-allowed" : "";

    return (
        <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${disabledStyles} ${className}`}
        >
            {children}
        </button>
    )
};