"use client";
import React from "react";
import Modal from "./Modal";
import useLoginModal from "@/app/hooks/useLoginModal";
import CustomButton from "../forms/CustomButton";

const LoginModal = () => {
  const LoginModal = useLoginModal();

  const content = (
    <>
      <form action="" className="space-y-4">
        <input
          type="email"
          className="w-full h-[54px] px-4 border border-gray-300 rounded-xl"
          placeholder="your e-mail address"
        />
        <input
          type="password"
          className="w-full h-[54px] px-4 border border-gray-300 rounded-xl"
          placeholder="your password"
        />

        <div className="p-5 bg-airbnb text-white rounded-xl opacity-80">The error message</div>

        <CustomButton label="Submit" onClick={() => console.log("Test")} />
      </form>
    </>
  );

  return (
    <Modal
      isOpen={LoginModal.isOpen}
      close={LoginModal.close}
      label="Log in"
      content={content}
    />
  );
};

export default LoginModal;
