import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { signUpUser } from "../Redux/Slices/auth.slice";
import { useNavigate } from "react-router-dom"; // Added for redirection
import toast from "react-hot-toast";

// components
import Container from "../components/layout/Container";
import BreadCrump from "../components/layout/BreadCrump";
import Paragraph from "../components/layout/Paragraph";
import Heading from "../components/layout/Heading";
import Flex from "../components/layout/Flex";
import InputBox from "../components/layout/InputBox";
import Input from "../components/layout/Input";
import CusButton from "../components/layout/CusButton";

const divisions = [
  { id: 0, name: "please select" },
  { id: 1, name: "Barishal" },
  { id: 2, name: "Chattogram" },
  { id: 3, name: "Dhaka" },
  { id: 4, name: "Khulna" },
  { id: 5, name: "Mymensingh" },
  { id: 6, name: "Rajshahi" },
  { id: 7, name: "Rangpur" },
  { id: 8, name: "Sylhet" },
];

const SignUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate(); // Navigation hook
  const { loading } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    addressOne: "",
    addressTwo: "",
    city: "",
    postcode: "",
    division: "please select",
    district: "please select",
    firstpassword: "",
    repeatpassword: "",
    policy: false,
    subscribe: "no",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSignUp = async () => {
    // 1. Validation Logic
    const checkEmpty = () => {
      return Object.keys(formData).filter((key) => {
        const value = formData[key];
        return (
          value === "" ||
          value === null ||
          value === false ||
          value === "please select"
        );
      });
    };

    if (checkEmpty().length > 0) {
      toast.error("Please fill out all the fields and agree to the policy!");
      return;
    }

    if (formData.firstpassword !== formData.repeatpassword) {
      toast.error("Passwords do not match!");
      return;
    }

    if (formData.firstpassword.length < 6) {
      toast.error("Password must be at least 6 characters!");
      return;
    }

    // 2. Functional Dispatch with Toast and Redirect
    try {
      // Use .unwrap() to catch the error in the 'catch' block
      await dispatch(signUpUser(formData)).unwrap();
      
      toast.success("Account created successfully!");
      
      // Redirect to login or my-account after a short delay
      setTimeout(() => {
        navigate("/my-account");
      }, 1500);

    } catch (err) {
      // Handles Firebase errors (e.g., email-already-in-use)
      toast.error(err || "Signup failed. Please try again.");
    }
  };

  return (
    <section className="mb-20">
      <Container>
        <BreadCrump />
        <div className="border-b-[1px] border-[#f0f0f0]">
          <Paragraph
            text={"Join our community and enjoy exclusive benefits and faster checkout."}
            classname={"text-secondary-color mt-6 sm:mt-10 lg:mb-14 mb-5 w-full sm:w-[644px] text-xs sm:text-sm md:text-base"}
          />
        </div>

        {/* Personal Details */}
        <div className="input-area mt-10 border-b-[1px] border-[#f0f0f0] pb-10">
          <Heading tagname="h4" text="Your Personal Details" className="mb-10 font-dm-sans font-bold capitalize text-2xl md:text-4xl" />
          <Flex className={"justify-between w-full sm:w-3/4 xl:w-2/4 gap-x-5"}>
            <InputBox labelText="First Name" name="firstname" value={formData.firstname} onChange={handleChange} className="w-1/2" />
            <InputBox labelText="Last Name" name="lastname" value={formData.lastname} onChange={handleChange} className="w-1/2" />
          </Flex>
          <Flex className={"justify-between mt-6 w-full sm:w-3/4 xl:w-2/4 gap-x-5"}>
            <InputBox labelText="Email" type="email" name="email" value={formData.email} onChange={handleChange} className="w-1/2" />
            <InputBox labelText="Phone" name="phone" value={formData.phone} onChange={handleChange} className="w-1/2" />
          </Flex>
        </div>

        {/* Address Details */}
        <div className="input-area mt-10 border-b-[1px] border-[#f0f0f0] pb-10">
          <Heading tagname="h4" text="New Customer Address" className="mb-10 font-dm-sans font-bold capitalize text-2xl md:text-4xl" />
          <Flex className={"justify-between w-full sm:w-3/4 xl:w-2/4 gap-x-5"}>
            <InputBox labelText="Address 1" name="addressOne" value={formData.addressOne} onChange={handleChange} className="w-1/2" />
            <InputBox labelText="Address 2" name="addressTwo" value={formData.addressTwo} onChange={handleChange} className="w-1/2" />
          </Flex>
          <Flex className={"justify-between mt-6 w-full sm:w-3/4 xl:w-2/4 gap-x-5"}>
            <InputBox labelText="City" name="city" value={formData.city} onChange={handleChange} className="w-1/2" />
            <InputBox labelText="Post Code" name="postcode" value={formData.postcode} onChange={handleChange} className="w-1/2" />
          </Flex>
          
          <Flex className={"justify-between mt-6 w-full sm:w-3/4 xl:w-2/4 gap-x-5"}>
            <div className="flex flex-col w-1/2 border-b-[1px] border-[#D8D8D8]">
              <label className="font-bold text-secondary-color font-dm-sans text-sm capitalize">Division</label>
              <select name="division" value={formData.division} onChange={handleChange} className="py-2.5 outline-none">
                {divisions.map((item) => (
                  <option key={item.id} value={item.name}>{item.name}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col w-1/2 border-b-[1px] border-[#D8D8D8]">
              <label className="font-bold text-secondary-color font-dm-sans text-sm capitalize">District</label>
              <select name="district" value={formData.district} onChange={handleChange} className="py-2.5 outline-none">
                {divisions.map((item) => (
                  <option key={item.id} value={item.name}>{item.name}</option>
                ))}
              </select>
            </div>
          </Flex>
        </div>

        {/* Password */}
        <div className="input-area mt-10 border-b-[1px] border-[#f0f0f0] pb-10">
          <Heading tagname="h4" text="Your Password" className="mb-10 font-dm-sans font-bold capitalize text-2xl md:text-4xl" />
          <Flex className={"justify-between w-full sm:w-3/4 xl:w-2/4 gap-x-5"}>
            <InputBox labelText="Password" type="password" name="firstpassword" value={formData.firstpassword} onChange={handleChange} className="w-1/2" />
            <InputBox labelText="Repeat Password" type="password" name="repeatpassword" value={formData.repeatpassword} onChange={handleChange} className="w-1/2" />
          </Flex>
        </div>

        {/* Policy & Newsletter */}
        <div className="mt-10">
          <Flex className="gap-x-4 items-center">
            <input type="checkbox" id="policy" name="policy" checked={formData.policy} onChange={handleChange} className="cursor-pointer" />
            <label htmlFor="policy" className="text-secondary-color cursor-pointer text-sm">I have read and agree to the Privacy Policy</label>
          </Flex>
          
          <Flex className="mt-5 gap-x-10 items-center">
            <Paragraph text="Subscribe Newsletter" classname="text-secondary-color text-sm" />
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer text-secondary-color">
                <input type="radio" name="subscribe" value="yes" checked={formData.subscribe === "yes"} onChange={handleChange} /> Yes
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-secondary-color">
                <input type="radio" name="subscribe" value="no" checked={formData.subscribe === "no"} onChange={handleChange} /> No
              </label>
            </div>
          </Flex>

          <CusButton
            onClick={handleSignUp}
            text={loading ? "Creating Account..." : "Sign Up"}
            className="mt-10 px-12 py-4"
          />
        </div>
      </Container>
    </section>
  );
};

export default SignUp;