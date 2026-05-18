import React from "react";
import { ButtonHTMLAttributes } from "react";

type ButtonType = ButtonHTMLAttributes<HTMLButtonElement>['type'];

type ButtonProps = {
  buttonText?: string,
  className?: string,
  buttonType?: ButtonType,
  buttonIcon?: string,
  onClick?: React.MouseEventHandler<HTMLButtonElement>
};
export default function Button({buttonText, className, buttonType, buttonIcon, onClick}: ButtonProps) {
//export default function Button({buttonText, className}: ButtonProps) {

  const buttonClass = className || '';
  const buttonImage = buttonIcon ? <img src={`/src/assets/${buttonIcon}`} alt={`${buttonIcon} icon`} /> : '';

  return (
    <button className={buttonClass} type={buttonType} onClick={onClick}>{buttonText}{buttonImage}</button>
    //<button className={buttonClass}>{buttonText}</button>
  );
}