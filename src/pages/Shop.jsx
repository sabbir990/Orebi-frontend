import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, updateFilters } from "../Redux/Slices/product.slice";
import Container from "../components/layout/Container";
import Flex from "../components/layout/Flex";
import BreadCrump from "../components/layout/BreadCrump";
import ShopSideBarDropDown from "../components/layout/ShopSideBarDropDown";
import Select from "../components/layout/Select";
import Option from "../components/layout/Option";
import Button from "../components/layout/Button";
import { FaList } from "react-icons/fa";
import { BsGridFill } from "react-icons/bs";
import { MdCancel } from "react-icons/md";
import {
  category,
  color,
  brand,
  price,
} from "../Demo Data/ProductCategoryData";
import Pagination from "../components/layout/Pagination";

const Shop = () => {
  const dispatch = useDispatch();
  
  // 1. Get filter state and loading status from Redux
  const { activeFilters, loading } = useSelector((state) => state.products);
  
  const [paginationItemShow, setPaginationItemShow] = useState(12);
  const [sideBarShow, setSideBarShow] = useState(false);

  const categoryRef = useRef();
  const buttonRef = useRef();

  // 2. Fetch products whenever filters or local settings change
  useEffect(() => {
    dispatch(fetchProducts(activeFilters));
  }, [dispatch, activeFilters]);

  // 3. Centralized Filter Handler
  const handleFilterChange = (filterType, value) => {
    // If the sidebar title is "shop by category", filterType becomes "category"
    const key = filterType.split(" ").pop().toLowerCase(); 
    dispatch(updateFilters({ [key]: value }));
  };

  // Sidebar visibility toggle logic
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (buttonRef.current && buttonRef.current.contains(e.target)) {
        setSideBarShow(true);
      } else if (categoryRef.current && !categoryRef.current.contains(e.target)) {
        setSideBarShow(false);
      }
    };
    document.body.addEventListener("click", handleClickOutside);
    return () => document.body.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <section className="py-10">
      <Container>
        <BreadCrump />
        <Flex className="justify-between mt-5 gap-x-12 relative">
          {/* Sidebar */}
          <div
            ref={categoryRef}
            className={`${sideBarShow ? "translate-x-0" : "-translate-x-[110%] sm:translate-x-0"} bg-[#f5f5f3] p-4 sm:p-0 w-2/3 sm:w-1/5 sm:static absolute top-0 left-0 sm:bg-white z-10 sm:block rounded-[10px] sm:rounded-none transition duration-300`}
          >
            <ShopSideBarDropDown
              onFilter={handleFilterChange}
              dropDownOn={false}
              dropDownTitle={"shop by category"}
              data={category}
            />
            <ShopSideBarDropDown
              onFilter={handleFilterChange}
              dropDownOn={true}
              dropDownTitle={"shop by color"}
              data={color}
            />
            <ShopSideBarDropDown
              onFilter={handleFilterChange}
              dropDownOn={true}
              dropDownTitle={"shop by brand"}
              data={brand}
            />
            <ShopSideBarDropDown
              onFilter={handleFilterChange}
              dropDownOn={true}
              dropDownTitle={"shop by price"}
              data={price}
            />
            <MdCancel
              onClick={() => setSideBarShow(false)}
              className="absolute top-4 right-4 cursor-pointer sm:hidden"
            />
          </div>

          {/* Main Product Area */}
          <div className="w-full sm:w-4/5">
            <div ref={buttonRef} className="flex w-28 gap-2 sm:hidden mb-4 cursor-pointer">
               {/* Filtering Toggle for Mobile */}
               <IoOptionsSharp className="text-xl rotate-90" />
               <span>Filtering</span>
            </div>

            <Flex className="mb-6 justify-between items-center">
              <div className="buttons space-x-2 lg:space-x-4">
                <Button icon={<BsGridFill />} className="p-2 bg-black text-white" />
                <Button icon={<FaList />} className="p-2 border border-[#F0F0F0] text-[#737373]" />
              </div>

              <div>
                <form className="flex items-center gap-x-4">
                  {/* Sorting */}
                  <Flex className="items-center gap-x-2">
                    <label className="text-sm" htmlFor="sort">Sort by:</label>
                    <Select
                      onChange={(e) => dispatch(updateFilters({ sort: e.target.value }))}
                      id="sort"
                      className="w-[120px] lg:w-[200px] border border-[#F0F0F0] p-2"
                    >
                      <Option optionText="Featured" optionValue="featured" />
                      <Option optionText="Best Seller" optionValue="best-saller" />
                      <Option optionText="New Arrivals" optionValue="new-arrivals" />
                      <Option optionText="Price: Low to High" optionValue="price-low" />
                      <Option optionText="Price: High to Low" optionValue="price-high" />
                    </Select>
                  </Flex>

                  {/* Items per page */}
                  <Flex className="items-center gap-x-2">
                    <label className="text-sm" htmlFor="show">Show:</label>
                    <Select
                      onChange={(e) => setPaginationItemShow(+e.target.value)}
                      id="show"
                      className="w-[70px] border border-[#F0F0F0] p-2"
                    >
                      <Option optionText="12" optionValue="12" />
                      <Option optionText="24" optionValue="24" />
                      <Option optionText="48" optionValue="48" />
                    </Select>
                  </Flex>
                </form>
              </div>
            </Flex>

            {/* Pagination & Grid */}
            {loading ? (
              <div className="text-center py-20 font-bold text-xl">Loading Orebi Products...</div>
            ) : (
              <Pagination itemsPerPage={paginationItemShow} />
            )}
          </div>
        </Flex>
      </Container>
    </section>
  );
};

export default Shop;