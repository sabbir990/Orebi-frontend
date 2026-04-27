import React from "react";

const Input = ({ type, placeholder, className, onChange, id, name, value, checked }) => {
  return (
    <input
    name={name}
      id={id}
      onChange={onChange}
      type={type}
      placeholder={placeholder}
      className={className}
      value={value}
      checked={checked}
    />
  );
};

export default Input;
