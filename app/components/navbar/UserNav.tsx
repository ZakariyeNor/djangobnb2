"use client";
import React, { useState } from 'react'
import { FaBars } from 'react-icons/fa'
import MenuLink from './MenuLink';
import useLoginModal from '@/app/hooks/useLoginModal';
import useSignupModal from '@/app/hooks/useSignupModal';
import SignupModal from '../modals/SignupModal';



const UserNav = () => {
    const LoginModal = useLoginModal();
    const signupModal = useSignupModal();
    const [isOpen, setIsOpen] = useState(false);


    return (
        <div className='p-1 lg:p-2 relative inline-block border rounded-full'>
            <button
                onClick={(prev) => setIsOpen (!isOpen)}
                className="flex items-center h-6 w-6"
            >
                <FaBars />
                <i className="fa-solid fa-user"></i>
            </button>

            { isOpen && (
                <div className='w-[220px] absolute top-[60px] right-0
                bg-white border rounded-xl shadow-md flex flex-col cursor-pointer'>
                    <MenuLink
                        label='Log in'
                        onClick={() => {
                            setIsOpen(false);
                            LoginModal.open();
                        }}
                    />
                    <MenuLink
                        label='Sign up'
                        onClick={() => {
                            setIsOpen(false);
                            signupModal.open();

                        }}
                    />
                </div>
            ) }
        </div>
    )
}

export default UserNav

