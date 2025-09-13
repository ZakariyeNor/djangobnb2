"use client";

import React, { useState } from "react";
import Modal from "./Modal";
import useSignupModal from "@/app/hooks/useSignupModal";
import CustomButton from "../forms/CustomButton";
import { useRouter } from "next/navigation";
import apiService from "@/app/services/apiService";
import { handleLogin } from "@/app/lib/actions";

const SignupModal = () => {
  const router = useRouter();
  const signupModal = useSignupModal();

  const [email, setEmail] = useState("");
  const [password1, setPassword1] = useState("");
  const [password2, setPassword2] = useState("");

  const [errors, setErrors] = useState<string[]>([]);

  const submitSignup = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrors([]);

    if (!email || !password1 || !password2) {
      setErrors(["All fields are required"]);
      return;
    }

    if (password1 !== password2) {
      setErrors(["Passwords do not match"]);
      return;
    }

    try {
      const formData = { email, password1, password2 };
      const response = await apiService.post("/api/auth/register/", formData);

      if (response?.access && response?.user) {
        handleLogin(response.user.pk, response.access, response.refresh);
        signupModal.close();
        router.push("/");
      } else {
        // Handle API errors
        const apiErrors: string[] = [];

        // If response is an object with arrays (default from dj-rest-auth)
        if (typeof response === "object") {
          Object.values(response).forEach((value: any) => {
            if (Array.isArray(value)) {
              value.forEach((msg) => apiErrors.push(msg));
            } else if (typeof value === "string") {
              apiErrors.push(value);
            }
          });
        } else {
          apiErrors.push("Signup failed, please try again");
        }

        setErrors(apiErrors);
      }
    } catch (err) {
      console.error("Signup error:", err);
      setErrors(["Signup failed, please check your credentials"]);
    }
  };

  const content = (
    <form onSubmit={submitSignup} className="space-y-4">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full h-[54px] px-4 border border-gray-300 rounded-xl"
        placeholder="Your email address"
      />
      <input
        type="password"
        value={password1}
        onChange={(e) => setPassword1(e.target.value)}
        className="w-full h-[54px] px-4 border border-gray-300 rounded-xl"
        placeholder="Your password"
      />
      <input
        type="password"
        value={password2}
        onChange={(e) => setPassword2(e.target.value)}
        className="w-full h-[54px] px-4 border border-gray-300 rounded-xl"
        placeholder="Repeat password"
      />

      {errors.length > 0 &&
        errors.map((err, index) => (
          <div
            key={index}
            className="p-4 bg-red-500 text-white rounded-xl opacity-80"
          >
            {err}
          </div>
        ))}

      <CustomButton onClick={submitSignup} label="Submit" />
    </form>
  );

  return (
    <Modal
      isOpen={signupModal.isOpen}
      close={signupModal.close}
      label="Sign up"
      content={content}
    />
  );
};

export default SignupModal;
