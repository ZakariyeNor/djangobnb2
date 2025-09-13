'use client';

import React, { use } from "react";
import { useRouter } from "next/navigation";
import { resetAuthCookies } from "@/app/lib/actions";
import MenuLink from "./navbar/MenuLink";

const LogoutButton: React.FC = () => {
    const router = useRouter();

    const submitLogout = async () => {
        // Reset all states
        console.log('Logged out')
        resetAuthCookies();
        
        // Redirect to home page
        router.push('/')
    }
    return (
        <MenuLink
            onClick={submitLogout}
            label="Logout"
        />
    )
}

export default LogoutButton;
