
import React from 'react'
import { FaSearch } from 'react-icons/fa'

const SearchFilters = () => {
  return (
    /* Search filters */
    <div className='xs:p-2 h-[48px] lg:h-[64px] flex flex-row items-center justify-between
    border rounded-full'>
        <div className='hidden lg:block'>
            <div className='flex flex-row items-center justify-between'>
                {/* Location */}
                <div className='w-[250px] cursor-pointer lg:h-[64px] px-8 flex flex-col
                justify-center rounded-full hover:bg-gray-100'>
                    <p className="text-xs font-semibold">Where</p>
                    <p className="text-sm">Location</p>
                </div>
                {/* Checkin */}
                <div className='lg:h-[64px] cursor-pointer px-8 flex flex-col
                justify-center rounded-full hover:bg-gray-100'>
                    <p className="text-xs font-semibold">Check in</p>
                    <p className="text-sm">Add dates</p>
                </div>
                {/* Checkout */}
                <div className='lg:h-[64px] cursor-pointer px-8 flex flex-col
                justify-center rounded-full hover:bg-gray-100'>
                    <p className="text-xs font-semibold">Check out</p>
                    <p className="text-sm">Add dates</p>
                </div>
                {/* Guest */}
                <div className='lg:h-[64px] cursor-pointer px-8 flex flex-col
                justify-center rounded-full hover:bg-gray-100'>
                    <p className="text-xs font-semibold">Who</p>
                    <p className="text-sm">Guests</p>
                </div>
            </div>
        </div>

        {/* Search Icon */}
        <div className="p-2">
            <div className='p-2 md:p-3 lg:p-4 cursor-pointer bg-airbnb rounded-full text-white
            hover:bg-airbnb-dark transition duration-10'>
                <FaSearch />
            </div>
        </div>
    </div>
  )
}

export default SearchFilters