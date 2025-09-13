'use client';
import React from 'react';
import useAddPropertyModal from '@/app/hooks/useAddPropertyModal';
import useLoginModal from '@/app/hooks/useLoginModal';
import AddPropertyModal from '../modals/AddPropertyModal';


interface AddPropertyButtonProps {
  userId?: string | null;
}


const AddPropertyButton: React.FC<AddPropertyButtonProps> = ({ userId }) => {

  const loginModal = useLoginModal();

  const AddPropertyModal = useAddPropertyModal();
  const airbnbYourHome = () => {
    if (userId) {
      return AddPropertyModal.open();
    } else {
      return loginModal.open();
    }
  }
  return (
    <div>
        <button
          onClick={airbnbYourHome}
          className='p-1 lg:p-2 text-xs lg:text-sm font-semibold rounded-full
        hover:bg-gray-200'>
          Add property
        </button>
    </div>
  )
}

export default AddPropertyButton