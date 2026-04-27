import React, { useState } from "react";
import BreadCrump from "../components/layout/BreadCrump";
import Container from "../components/layout/Container";
import Paragraph from "../components/layout/Paragraph";
import Heading from "../components/layout/Heading";
import Flex from "../components/layout/Flex";
import InputBox from "../components/layout/InputBox";
import CusButton from "../components/layout/CusButton";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../Redux/Slices/auth.slice"; // Ensure path is correct
import toast from "react-hot-toast";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async () => {
    if (!loginData.email || !loginData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      await dispatch(loginUser(loginData)).unwrap();
      toast.success("Welcome back!");
      navigate("/"); 
    } catch (error) {
      toast.error(error || "Invalid email or password");
    }
  };

  return (
    <section>
      <Container>
        <BreadCrump />
        <div className="border-b-[1px] border-[#f0f0f0]">
          <Paragraph
            text={"Please enter your credentials to access your account."}
            classname={"text-secondary-color mt-6 sm:mt-8 md:mt-10 lg:mt-12 2xl:mt-16 lg:mb-14 mb-5 w-full sm:w-[644px] text-xs sm:text-sm md:text-base"}
          />
        </div>
        <div className="input-area mt-6 sm:mt-8 md:mt-10 lg:mt-12 border-b-[1px] border-[#f0f0f0]">
          <Heading
            tagname="h4"
            text="returning customer"
            className="mb-10 font-dm-sans font-bold capitalize text-[20px] sm:text-[32px] 2xl:text-[49px]"
          />
          <Flex className={"justify-between items-center w-full sm:w-3/4 xl:w-2/4 gap-x-3 sm:gap-x-10"}>
            <InputBox
              id={"email"}
              name="email"
              labelText={"email address"}
              type={"text"}
              className={"w-2/4"}
              value={loginData.email}
              onChange={handleChange}
            />
            <InputBox
              id={"password"}
              name="password"
              labelText={"password"}
              type={"password"}
              className={"w-2/4"}
              value={loginData.password}
              onChange={handleChange}
            />
          </Flex>
          <CusButton
            onClick={handleLogin}
            disabled={loading}
            text={loading ? "Logging in..." : "log in"}
            className="mt-7 mb-6 sm:mb-16 bg-white border !border-primary-color !text-primary-color capitalize hover:!text-white hover:bg-primary-color"
          />
        </div>
        <div>
          <Heading
            tagname="h4"
            text="new customer"
            className="mb-5 mt-6 sm:mt-16 font-dm-sans font-bold capitalize text-[20px] sm:text-[32px] 2xl:text-[49px] "
          />
          <Paragraph
            text={"Don't have an account yet? Join us to start shopping."}
            classname={"text-secondary-color mb-12 w-full sm:w-[644px] text-xs sm:text-sm md:text-base"}
          />
          <button className="font-dm-sans text-white bg-black py-4 px-24 capitalize hover:bg-white hover:text-primary-color border border-primary-color transition duration-300 ease-in-out">
            <Link to={"/signup"}>Continue</Link>
          </button>
        </div>
      </Container>
    </section>
  );
};

export default Login;