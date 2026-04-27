import React from "react";
import Input from "../layout/Input";
import Flex from "../layout/Flex";

const InputBox = ({
  id,
  labelText,
  type,
  placeholder,
  onChange,
  className,
  name,   // Add this
  value,  // Add this
  checked // For checkboxes/radio
}) => {
  return (
    <Flex
      className={`${className} flex-col border-b-[1px] text-secondary-color border-[#D8D8D8]`}
    >
      <label
        htmlFor={id}
        className="font-bold font-dm-sans text-sm sm:text-[15px] md:text-base capitalize"
      >
        {labelText}
      </label>
      <Input
        name={name}      // CRITICAL: Needed for e.target.name
        value={value}    // CRITICAL: Needed for controlled state
        checked={checked} // Needed for the 'policy' checkbox
        onChange={onChange}
        type={type}
        id={id}
        placeholder={placeholder}
        className={"py-1 sm:py-[6px] md:py-2 outline-none text-sm sm:text-[15px] md:text-base"}
      />
    </Flex>
  );
};

export default InputBox;