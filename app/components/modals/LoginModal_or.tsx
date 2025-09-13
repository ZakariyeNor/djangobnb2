"use client";
import React, { useState } from "react";
import Modal from "./Modal";
import useLoginModal from "@/app/hooks/useLoginModal";
import CustomButton from "../forms/CustomButton";
import { useRouter } from "next/navigation";
import apiService from "@/app/services/apiService";
import { handleLogin } from "@/app/lib/actions";
import { error } from "console";

const LoginModal = () => {
  const LoginModal = useLoginModal();

  // Loging state logic
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState<string[]>([]);


  const handleSubmit = async () => {
  try {
    const formData = {
      email: email,
      password: password
    };

    const response = await apiService.post('api/auth/login/', formData);

    if (response?.access) {
      // handleLogin
      handleLogin(response.user.pk, response.access, response.refresh);

      LoginModal.close();
      router.push('/');
    } else {
      setError(response?.non_field_errors || ['Invalid credentials']);
    }
  } catch (err) {
    console.error('Login error:', err);
    setError(['Login failed, please check your credentials']);
  }
};



  // Content of login modal
  const content = (
    <>
      <form
        action={handleSubmit}
        className="space-y-4">
        <input
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          className="w-full h-[54px] px-4 border border-gray-300 rounded-xl"
          placeholder="your e-mail address"
        />
        <input
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          className="w-full h-[54px] px-4 border border-gray-300 rounded-xl"
          placeholder="your password"
        />

        {error.map((err, index) => {
          return (
          <div
            key={index}
            className="p-5 bg-airbnb text-white rounded-xl opacity-80"
          >
            {err}
          </div>
          )
        })}

        <CustomButton label="Submit" onClick={handleSubmit} />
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
