'use client';
import React, { useEffect, useState } from 'react';
import { DateRange, Range } from 'react-date-range';
import apiService from '@/app/services/apiService';
import useLoginModal from '@/app/hooks/useLoginModal';
import { differenceInDays, eachDayOfInterval, format } from 'date-fns';

import DatePicker from '../forms/Calender';

// Default date range for the date picker
const initialDateRange = {
  startDate: new Date(),
  endDate: new Date(),
  key: 'selection'
}

// Define the Property type based on the expected structure
export type Property = {
  id: string;
  guests: number;
  nights: number
  price_per_night: string;
}

// Define the props for the ReservationSidebar component
interface ReservationSidebarProps {
  userId: string | null;
  property: Property;
}

// ReservationSidebar component
const ReservationSidebar: React.FC<ReservationSidebarProps> = ({ property, userId }) => {
  
  // Hook to manage the login modal state
  const loginModal = useLoginModal();
  
  // State to manage any additional fees
  const [fee, setFee] = useState<number>(0);

  // State to manage the number of nights
  const [nights, setNights] = useState<number>(1);
  
  // State to manage the total price
  const [totalPrice, setTotalPrice] = useState(0);

  // State to manage the selected date range
  const [dateRange, setDateRange] = useState<Range>(initialDateRange);

  // State to manage the minimum and maximum selectable dates
  const [minDate, setMinDate] = useState<Date>(new Date());
  
  // State to manage the number of guests
  const [guests, setGuests] = useState('1');

  // Create an array for the number of guests based on the property's guest capacity
  const guestsRange = Array.from({ length: property.guests }, (_, index) => index + 1);

  const [bookedDates, setBookedDates] = useState<Date[]>([]);

  // Send reservation to the backend
  const performBooking = async () => {
    if (userId) {
      if (dateRange.startDate && dateRange.endDate) {
        const formData = new FormData();
        formData.append('guests', guests);
        formData.append('start_date', format(dateRange.startDate, 'yyyy-MM-dd'));
        formData.append('end_date', format(dateRange.endDate, 'yyyy-MM-dd'));
        formData.append('number_of_nights', nights.toString());
        formData.append('total_price', totalPrice.toString());

        const response = await apiService.post(`/api/properties/${property.id}/book/`, formData);

        if (response.success) {
          console.log('Booked successfully')
        } else {
          console.log('Something went wrong');
        }
      }
    } else {
      loginModal.open();
    }
  }

  // Calender date setting 
  const _setDateRange = (Selection: any) => {
    const newStartDate = new Date(Selection.startDate);
    const newEndDate = new Date(Selection.endDate);

    if (newEndDate <= newStartDate) {
      newEndDate.setDate(newStartDate.getDate() + 1);
    }

    setDateRange({
      ...dateRange,
      startDate: newStartDate,
      endDate: newEndDate
    })
  }

  const getReservations = async () => {
    const reservations = await apiService.get(`/api/properties/${property.id}/reservations/`)

    let dates: Date[] = [];

    reservations.forEach((reservation: any) => {
      const range = eachDayOfInterval({
        start: new Date(reservation.start_date),
        end: new Date(reservation.end_date)
      });
      dates = [...dates, ...range];
    })

    setBookedDates(dates);
  }

  // UseEffect
  useEffect(() => {
    getReservations();
    if (dateRange.startDate && dateRange.endDate) {
      const dayCount = differenceInDays(
        dateRange.endDate,
        dateRange.startDate
      );

      if (dayCount && property.price_per_night) {
        const _fee = ((dayCount *  Number(property.price_per_night)) / 100) * 5;

        setFee(_fee);
        setTotalPrice((dayCount * Number(property.price_per_night) + _fee));
        setNights(dayCount);
      } else {
        const _fee = (Number(property.price_per_night) / 100) * 5;
        setFee(_fee);
        setTotalPrice(Number(property.price_per_night) + _fee)
        setNights(1);
      }

    }
  }, [dateRange])

  return (
    <aside className='mt-6 p-6 col-span-2 rounded-xl border border-gray-300
        shadow-xl'>
      <h2 className="mb-5 text-1xl">$<strong className="mb-5 text-2xl">{property.price_per_night}</strong> 
        per night
      </h2>

        {/* Calender */}
        <DatePicker
        bookedDates={bookedDates}
          value={dateRange}
          onChange={(value) => _setDateRange(value.selection)}
        />


      <div className="mb-6 p-3 border border-gray-400 rounded-xl">
        <label htmlFor="night" className="block font-bold text-s mb-2">Guests</label>
        <select
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className='w-full -ml-1 text-sm'
        >
          {guestsRange.map((guest) => (
            <option
              key={guest}
              value={guest}
            >
              {guest}
            </option>
          ))}
        </select>
      </div>
      <div
        onClick={performBooking}
        className="w-full mb-6 py-6 text-center bg-airbnb rounded-xl
          hover:bg-airbnb-dark cursor-pointer"
      >
        Book
      </div>
          <div className="mb-4 flex justify-between align-center">
            <p>${property.price_per_night} * {nights} {Number(nights) > 1 ? ' nights' : ' night'}</p>
            <p>${Number(property.price_per_night) * Number(nights)}</p>
          </div>

          <div className="mb-4 flex justify-between align-center">
            <p>DjangoBnb fee</p>
            <p>{fee}</p>
          </div>

          <hr />

          <div className="mt-4 flex justify-between align-center font-bold">
            <p>Total</p>
            <p>${totalPrice}</p>
          </div>
    </aside>
  )
}

export default ReservationSidebar