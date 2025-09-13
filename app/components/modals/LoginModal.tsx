"use client";

import React, { useState } from "react";
import Modal from "./Modal";
import useLoginModal from "@/app/hooks/useLoginModal";
import CustomButton from "../forms/CustomButton";
import { useRouter } from "next/navigation";
import apiService from "@/app/services/apiService";
import { handleLogin } from "@/app/lib/actions";

const LoginModal = () => {
  const loginModal = useLoginModal(); // avoid naming conflict
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault(); // prevent page reload
    setErrors([]);

    if (!email || !password) {
      setErrors(["Please enter both email and password"]);
      return;
    }

    try {
      const formData = { email, password };

      const response = await apiService.post("/api/auth/login/", formData);

      if (response?.access && response?.user) {
        handleLogin(response.user.pk, response.access, response.refresh);
        loginModal.close();
        router.push("/");
      } else {
        const apiErrors = response?.non_field_errors || ["Invalid credentials"];
        setErrors(Array.isArray(apiErrors) ? apiErrors : [apiErrors]);
      }
    } catch (err) {
      console.error("Login error:", err);
      setErrors(["Login failed, please check your credentials"]);
    }
  };

  const content = (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full h-[54px] px-4 border border-gray-300 rounded-xl"
        placeholder="Your email address"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full h-[54px] px-4 border border-gray-300 rounded-xl"
        placeholder="Your password"
      />

      {errors.length > 0 &&
        errors.map((err, index) => (
          <div key={index} className="p-4 bg-red-500 text-white rounded-xl opacity-80">
            {err}
          </div>
        ))}

      <CustomButton onClick={handleSubmit} label="Submit" />
    </form>
  );

  return (
    <Modal
      isOpen={loginModal.isOpen}
      close={loginModal.close}
      label="Log in"
      content={content}
    />
  );
};

export default LoginModal;
