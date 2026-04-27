import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateAccountDetails } from "../Redux/Slices/auth.slice";
import toast from "react-hot-toast";

// components
import Container from "../components/layout/Container";
import BreadCrump from "../components/layout/BreadCrump";
import Flex from "../components/layout/Flex";
import ListItem from "../components/layout/ListItem";
import Paragraph from "../components/layout/Paragraph";
import List from "../components/layout/List";
import Heading from "../components/layout/Heading";
import InputBox from "../components/layout/InputBox";
import CusButton from "../components/layout/CusButton";

const MyAccount = () => {
  const dispatch = useDispatch();
  const [itemOpen, setItemOpen] = useState("dashboard");
  const { user, loading } = useSelector((state) => state.auth);

  // 1. Initial Local State
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    displayName: "",
    newPassword: "",
    confirmPassword: "",
  });

  // 2. Synchronize Form with Redux User Data on load/refresh
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        displayName: user.displayName || "",
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Submit Handler
  const handleUpdate = async (e) => {
    // Prevent default form submission if triggered by button click
    if (e) e.preventDefault();

    // Validation
    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      return toast.error("Passwords do not match!");
    }

    // Create a clean payload
    const updatePayload = {
      displayName: formData.displayName,
    };

    // Only add password to payload if the user typed something
    if (formData.newPassword.trim() !== "") {
      if (formData.newPassword.length < 6) {
        return toast.error("Password must be at least 6 characters!");
      }
      updatePayload.newPassword = formData.newPassword;
    }

    try {
      await dispatch(updateAccountDetails(updatePayload)).unwrap();
      toast.success("Account updated successfully!");
      
      // Clear password fields after success
      setFormData((prev) => ({
        ...prev,
        newPassword: "",
        confirmPassword: "",
      }));
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : "Update failed";
      if (errorMessage.includes("sensitive-operation") || errorMessage.includes("recent-login")) {
        toast.error("Please log out and back in to change your password.");
      } else {
        toast.error(errorMessage);
      }
    }
  };

  const userName = user?.displayName || user?.email?.split("@")[0] || "User";

  return (
    <section className="mb-20">
      <Container>
        <BreadCrump />
        <Flex className={"mt-10 sm:mt-12 md:mt-16 gap-x-4 sm:gap-x-10"}>
          {/* Sidebar */}
          <div className="w-1/3 sm:w-1/4">
            <List>
              <ListItem
                onClick={() => setItemOpen("dashboard")}
                className={`text-sm md:text-base font-dm-sans ${
                  itemOpen === "dashboard"
                    ? "bg-[#f5f5f3] text-primary-color font-bold"
                    : " bg-white text-secondary-color"
                } px-1 md:px-3 hover:bg-[#f5f5f3] transition duration-300 py-2.5 sm:py-[14px] lg:py-5 border-b-[1px] border-[#f0f0f0] capitalize cursor-pointer`}
              >
                Dashboard
              </ListItem>
              <ListItem
                onClick={() => setItemOpen("accountDetails")}
                className={`text-sm md:text-base font-dm-sans ${
                  itemOpen === "accountDetails"
                    ? "bg-[#f5f5f3] text-primary-color font-bold"
                    : " bg-white text-secondary-color"
                } px-1 md:px-3 hover:bg-[#f5f5f3] transition duration-300 py-2.5 sm:py-[14px] lg:py-5 border-b-[1px] border-[#f0f0f0] capitalize cursor-pointer`}
              >
                Account details
              </ListItem>
            </List>
          </div>

          {/* Main Content */}
          <div className="w-2/3 sm:w-3/4">
            {itemOpen === "dashboard" && (
              <div className="animate-fadeIn">
                <Paragraph className={"text-secondary-color text-xs sm:text-sm md:text-lg mb-6"}>
                  Hello <span className="font-bold text-primary-color">{userName}</span>
                </Paragraph>
                <Paragraph className={"text-secondary-color text-xs sm:text-sm md:text-lg leading-relaxed"}>
                  From your account dashboard you can manage your{" "}
                  <span className="text-primary-color font-medium">profile details</span> and{" "}
                  <span className="text-primary-color font-medium">password</span>.
                </Paragraph>
              </div>
            )}

            {itemOpen === "accountDetails" && (
              <div className="animate-fadeIn">
                <Heading
                  tagname="h4"
                  text="Account Details"
                  className="mb-8 font-dm-sans font-bold text-xl md:text-2xl lg:text-3xl capitalize"
                />

                <form onSubmit={handleUpdate} className="space-y-6 md:space-y-8">
                  <div className="space-y-6 md:space-y-8">
                    <InputBox
                      labelText="Display Name"
                      name="displayName"
                      value={formData.displayName}
                      onChange={handleChange}
                      placeholder="How your name appears"
                      className="w-full md:w-1/2"
                    />
                    <InputBox
                      labelText="Email Address"
                      type="email"
                      value={user?.email || ""}
                      className="w-full md:w-1/2 bg-gray-50 cursor-not-allowed"
                      disabled
                    />
                  </div>

                  <div className="pt-6 border-t border-[#f0f0f0] space-y-6">
                    <Heading
                      tagname="h5"
                      text="Password Change"
                      className="font-bold text-lg text-primary-color"
                    />
                    <InputBox
                      labelText="New Password"
                      name="newPassword"
                      type="password"
                      value={formData.newPassword}
                      onChange={handleChange}
                      className="w-full md:w-1/2"
                    />
                    <InputBox
                      labelText="Confirm New Password"
                      name="confirmPassword"
                      type="password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="w-full md:w-1/2"
                    />
                  </div>

                  <CusButton
                    text={loading ? "Updating..." : "Save Changes"}
                    className="px-10 py-4"
                    type="submit"
                  />
                </form>
              </div>
            )}
          </div>
        </Flex>
      </Container>
    </section>
  );
};

export default MyAccount;