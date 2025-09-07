"use client";
import React, { useState } from 'react'
import { FaBars } from 'react-icons/fa'
import MenuLink from './MenuLink';




const UserNav = () => {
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
                        onClick={() => console.log("Clicked menu link")}
                    />
                    <MenuLink
                        label='Sign up'
                        onClick={() => console.log("Clicked menu link")}
                    />
                    <MenuLink
                        label='Log out'
                        onClick={() => console.log("Clicked menu link")}
                    />
                </div>
            ) }
        </div>
    )
}

export default UserNav

