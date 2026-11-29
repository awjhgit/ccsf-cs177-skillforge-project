import "./Button.css";

interface ButtonProps {
  className?: string;
  type?: "submit" | "reset" | "button";
  isPrimary: boolean;
  text: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
}

export default function Button({
  className,
  type = "submit",
  isPrimary,
  text,
  onClick,
  disabled = false,
}: ButtonProps) {
  const defaultButtonStyling =
    "button " + (isPrimary ? "primary-button-color" : "secondary-button-color");

  const buttonStyles = className?.trim()
    ? `${defaultButtonStyling} ${className?.trim()}`
    : defaultButtonStyling;

  return (
    <button
      className={buttonStyles}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
}
