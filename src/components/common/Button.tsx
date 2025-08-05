import React from 'react'
type Props = {
    text: string;
    btnClassName:string;
    onClick?: () => void
}
const Button = ({text,btnClassName, onClick}:Props) => {
  return (
    <div>
       <button type='submit' className={`${btnClassName}`} onClick={onClick}>{text}</button>
    </div>
  )
}

export default Button
