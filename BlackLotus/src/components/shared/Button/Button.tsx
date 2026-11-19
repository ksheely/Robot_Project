import { useState } from "react";
import "./Button.css"

const Button = ({ ...props }) => {
  const {
    height = "50px",
    padding = "10px",
    width = "150px",
    text,
    textColor = 'white', 
    background = 'bg-brand',
    callback = () => {},
    isDisabled = false,
  } = props;

  
  const clickHandler = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    if (!isDisabled) {
      console.log("button clicked")
      callback(event)
    }
  } 

  return (
    <button 
    className={
    `primary-color 
    ${background} 
    text-${textColor} 
    box-border 
    enabled:hover:bg-blue-700 
    ${isDisabled ? 'opacity-50' : ''}
    ${isDisabled ? 'cursor-not-allowed' : ''}
    border 
    border-transparent 
    hover:bg-brand-strong 
    focus:ring-4 
    focus:ring-brand-medium 
    shadow-xs 
    font-medium 
    leading-5 
    rounded-base 
    text-sm 
    px-4 
    py-2.5 
    focus:outline-none`}
    onClick={clickHandler}
    >{text}</button>
  )
}


export default Button


 