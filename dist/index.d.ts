import React from 'react';
import { InputProps } from 'antd';

interface ButtonProps extends React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {
    label: string;
}
declare const Button: ({ label, ...others }: ButtonProps) => JSX.Element;

interface InputTextProps extends InputProps {
}
declare const InputText: React.FC<InputTextProps>;

export { Button, InputText as Input };
