import React from "react";
import "./Button.scss";
export interface ButtonProps extends React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {
    label: string;
}
declare const Button: ({ label, ...others }: ButtonProps) => JSX.Element;
export default Button;
