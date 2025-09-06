import React from 'react'
import { FaBars } from 'react-icons/fa'

const UserNav = () => {
    return (
        <div className='p-1 lg:p-2 relative inline-block border rounded-full'>
            <button className="flex items-center h-6 w-6">
                <FaBars />
                <i className="fa-solid fa-user"></i>
            </button>
        </div>
    )
}

export default UserNav

