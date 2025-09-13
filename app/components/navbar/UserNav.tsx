"use client";
import React, { useState } from 'react'
import { FaBars } from 'react-icons/fa'
import MenuLink from './MenuLink';
import useLoginModal from '@/app/hooks/useLoginModal';
import useSignupModal from '@/app/hooks/useSignupModal';
import LogoutButton from '../LogoutButton';
import { useRouter } from 'next/navigation';


interface UserNavProps {
    userId?: string | null;
}

const UserNav: React.FC<UserNavProps> = ({ userId }) => {
    const loginModal = useLoginModal();
    const signupModal = useSignupModal();
    const [isOpen, setIsOpen] = useState(false);

    const router = useRouter();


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
                    { !userId ? (
                        <>
                            <MenuLink
                                label='Log in'
                                onClick={() => {
                                setIsOpen(false);
                                loginModal.open();
                                }}
                            />
                            
                            <MenuLink
                                label='Sign up'
                                onClick={() => {
                                setIsOpen(false);
                                signupModal.open();

                                }}
                            />
                        </>
                        ) : (
                            <>  
                                <MenuLink
                                label='Inbox'
                                onClick={() => {
                                    setIsOpen(false);
                                    router.push('/inbox')
                                }}
                                />
                                <MenuLink
                                label='My properties'
                                onClick={() => {
                                    setIsOpen(false);
                                    router.push('/myproperties')
                                }}
                                />
                                <MenuLink
                                label='My reservations'
                                onClick={() => {
                                    setIsOpen(false);
                                    router.push('/myreservations')
                                }}
                                />
                                <LogoutButton />
                            </>
                            
                        )
                    }
                </div>
            ) }
        </div>
    )
}

export default UserNav

