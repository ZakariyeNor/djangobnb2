import React from 'react';

interface CustomButtonProps {
  label: string
  className?: string
  onClick: () => void;
}

const CustomButton: React.FC<CustomButtonProps> = ({ label, onClick, className, }) => {
  return (
    <div 
      className={`w-full py-4 bg-airbnb hover:bg-airbnb-dark
      text-white rounded-xl transition cursor-pointer ${className} text-center`}
      onClick={onClick}
    >
      {label}
    </div>
  )
}

export default CustomButton