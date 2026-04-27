import React, { useState } from "react";
import Heading from "../layout/Heading";
import { GoTriangleDown } from "react-icons/go";
import ShopSideBarDropDownItem from "./ShopSideBarDropDownItem";
import Paragraph from "./Paragraph";

const ShopSideBarDropDown = ({ dropDownOn, dropDownTitle, data, onFilter }) => {
  const [dropDwonOpen, setDropDwonOpen] = useState(dropDownOn);
  const [dropDwonItemShow, setDropDwonItemShow] = useState(dropDownOn);

  // Helper to identify what we are filtering
  const filterType = dropDownTitle.split(" ").pop().toLowerCase(); // "category", "color", "brand", or "price"

  return (
    <div className=" mb-5 sm:mb-6 md:mb-8 lg:mb-10 xl:mb-12">
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setDropDwonItemShow(!dropDwonItemShow)}
      >
        <Heading
          tagname={"h2"}
          text={dropDownTitle}
          className="capitalize font-dm-sans font-bold text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] mb-4"
        />
        <GoTriangleDown
          className={`text-[12px] md:text-[14px] lg:text-[16px] transition duration-[.4s] ${dropDwonItemShow ? "-rotate-180" : "rotate-0"}`}
        />
      </div>

      {dropDwonItemShow &&
        data.map((item, index) => {
          const isColor = !!item.colorname;
          const value = isColor ? item.colorname : item.name;

          return (
            <ShopSideBarDropDownItem
              key={index}
              onClick={() => onFilter(filterType, value)} // Triggers filter logic
              subDropDownOn={item.subcategory ? true : false}
              title={
                isColor ? (
                  <div className="flex items-center">
                    <span className={`${item.colorcode} w-3 h-3 inline-block rounded-full mr-2`}></span>
                    {item.colorname}
                  </div>
                ) : (
                  item.name
                )
              }
              className="capitalize hover:bg-[#f5f5f3] transition duration-200 px-1 cursor-pointer font-dm-sans text-secondary-color py-3 border-b-[1px] border-[#D8D8D8] flex justify-between items-center"
            >
              {item.subcategory &&
                item.subcategory.map((sub, i) => (
                  <Paragraph
                    key={i}
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent parent click
                      onFilter("subCategory", sub.name);
                    }}
                    text={sub.name}
                    classname="pl-7 py-2 hover:text-primary-color cursor-pointer transition"
                  />
                ))}
            </ShopSideBarDropDownItem>
          );
        })}
    </div>
  );
};
export default ShopSideBarDropDown;
