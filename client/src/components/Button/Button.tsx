import "./Button.css";

interface ButtonProps {
  isPrimary: boolean;
  text: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export default function Button({isPrimary, text, onClick }: ButtonProps) {
  return <button className={"button " + (isPrimary?"primary-button-color":"secondary-button-color")}
  onClick={onClick}>{text}</button>;
}