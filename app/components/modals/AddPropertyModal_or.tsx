"use client";

import Image from "next/image";
import Modal from "./Modal";
import useAddPropertyModal from "@/app/hooks/useAddPropertyModal";
import React, { useState, ChangeEvent } from "react";
import CustomButton from "../forms/CustomButton";
import Categories from "../addproperty/Categories";
import SelectCountry from "../forms/SelectCountry";
import { SelectCountryValue } from "../forms/SelectCountry";

import apiService from "@/app/services/apiService";
import { useRouter } from "next/navigation";

const AddPropertyModal = () => {
  // States
  const addPropertyModal = useAddPropertyModal();
  /* const [error, setError] = useState<string[]>([]); */

  // Form data states
  // Step 1
  const [dataCategory, setDataCategory] = useState("");
  // Step 2
  const [dataTitle, setDataTitle] = useState("");
  const [dataDescription, setDataDescription] = useState("");
  // Step 3
  const [dataPrice, setDataPrice] = useState("");
  const [dataBedrooms, setDataBedrooms] = useState("");
  const [dataBathrooms, setDataBathrooms] = useState("");
  const [dataGuests, setDataGuests] = useState("");
  // Step 4
  // Country handled separately
  const [dataCountry, setDataCountry] = useState<SelectCountryValue>();

  // Step 5
  const [dataImage, setDataImage] = useState<File | null>(null);

  // Current steps state
  const [currentStep, setCurrentStep] = useState(1);
  const router = useRouter();

  // Set data
  const setCategory = (category: string) => {
    setDataCategory(category);
  };

  // Set image
  const setImage = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const tmpImage = e.target.files[0];

      setDataImage(tmpImage);
    }
  };

  // Submit function
  const submitForm = async () => {
    console.log("Submited Form");

    /* if (
            dataCategory && dataTitle && dataDescription && dataPrice && dataCountry && dataImage
        ) {
            // Submit the form
            const formData = new FormData();
            formData.append('category', dataCategory);
            formData.append('title', dataTitle);
            formData.append('description', dataDescription);
            formData.append('price', dataPrice);
            formData.append('bedrooms', dataBedrooms);
            formData.append('bathrooms', dataBathrooms);
            formData.append('guests', dataGuests);
            formData.append('country', dataCountry.label);
            formData.append('country_code', dataCountry.value);
            formData.append('image', dataImage);

            // Post to the API
            const response = await apiService.post('/api/properties/create/', formData);

            if (response.success) {
                console.log('Success :-D', response.data);

                router.push('/');
                addPropertyModal.close();
            } else {
                console.log('Error :-( ', response.error);
            }
        }
    } */

    if (
      dataCategory && dataTitle && dataDescription && dataPrice && dataCountry
    ) {
      const formData = new FormData();
      formData.append("category", dataCategory);
      formData.append("title", dataTitle);
      formData.append("description", dataDescription);
      formData.append("price_per_night", dataPrice.toString());
      formData.append("bedrooms", dataBedrooms.toString());
      formData.append("bathrooms", dataBathrooms.toString());
      formData.append("guests", dataGuests.toString());
      formData.append("country", dataCountry.label);
      formData.append("country_code", dataCountry.value);
      if (dataImage) formData.append("image", dataImage);

      try {
        const response = await apiService.post("/api/properties/create/", formData); // true = FormData

        if (response.success) {
          console.log("Success :-D", response);
          router.push("/");
          addPropertyModal.close();
        } else {
          console.log("Error :-( ", response);
        }
      } catch (err: any) {
        console.error("Submission failed:", err);
      }
    }
  };

  // Content

  const content = (
    <>
      {currentStep === 1 ? (
        <>
          <h2 className="mb-6 text-2xl">Choose category</h2>
          <Categories
            dataCategory={dataCategory}
            setCategory={(category) => setCategory(category)}
          />
          <CustomButton label="Next" onClick={() => setCurrentStep(2)} />
        </>
      ) : currentStep == 2 ? (
        <>
          <h2 className="mb-6 text-2xl">Describe your place</h2>

          <div className="pt-3 pb-6 space-y-4">
            {/* Title */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="">Title</label>
              <input
                type="text"
                value={dataTitle}
                onChange={(e) => setDataTitle(e.target.value)}
                className="w-full p-4 border border-gray-600 rounded"
              />
            </div>

            {/* Description */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="">Description</label>
              <textarea
                value={dataDescription}
                onChange={(e) => setDataDescription(e.target.value)}
                className="w-full h-[200px] p-4 border border-gray-600 rounded"
              ></textarea>
            </div>
          </div>

          <CustomButton
            label="Previous"
            className="mb-2 bg-black hover:bg-gray-600"
            onClick={() => setCurrentStep(1)}
          />

          <CustomButton label="Next" onClick={() => setCurrentStep(3)} />
        </>
      ) : currentStep == 3 ? (
        <>
          <h2 className="mb-6 text-2xl">Property details</h2>

          <div className="pt-3 pb-6 space-y-4">
            {/* Price per night */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="">Price per night</label>
              <input
                type="number"
                value={dataPrice}
                onChange={(e) => setDataPrice(e.target.value)}
                className="w-full p-4 border border-gray-600 rounded"
              />
            </div>
          </div>

          <div className="pt-3 pb-6 space-y-4">
            {/* Bedrooms */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="">Bedrooms</label>
              <input
                type="number"
                value={dataBedrooms}
                onChange={(e) => setDataBedrooms(e.target.value)}
                className="w-full p-4 border border-gray-600 rounded"
              />
            </div>
          </div>

          <div className="pt-3 pb-6 space-y-4">
            {/* Bathrooms */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="">Bathrooms</label>
              <input
                type="number"
                value={dataBathrooms}
                onChange={(e) => setDataBathrooms(e.target.value)}
                className="w-full p-4 border border-gray-600 rounded"
              />
            </div>
          </div>

          <div className="pt-3 pb-6 space-y-4">
            {/* Guests */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="">Maximum number of guests</label>
              <input
                type="number"
                value={dataGuests}
                onChange={(e) => setDataGuests(e.target.value)}
                className="w-full p-4 border border-gray-600 rounded"
              />
            </div>
          </div>

          <CustomButton
            label="Previous"
            className="mb-2 bg-black hover:bg-gray-600"
            onClick={() => setCurrentStep(2)}
          />

          <CustomButton label="Next" onClick={() => setCurrentStep(4)} />
        </>
      ) : currentStep == 4 ? (
        <>
          <h2 className="mb-6 text-2xl">Property location</h2>

          <div className="pt-3 pb-6 space-y-4">
            <SelectCountry
              value={dataCountry}
              onChange={(value) => setDataCountry(value as SelectCountryValue)}
            />
          </div>

          <CustomButton
            label="Previous"
            className="mb-2 bg-black hover:bg-gray-600"
            onClick={() => setCurrentStep(3)}
          />

          <CustomButton label="Next" onClick={() => setCurrentStep(5)} />
        </>
      ) : (
        <>
          <h2 className="mb-6 text-2xl">Property Image</h2>
          <div className="pt-3 pb-6 space-y-4">
            <div className="py-4 px-6 bg-gray-600 text-white rounded-xl">
              Upload your property image
              <input
                onChange={setImage}
                type="file"
                accept="image/*"
                className="block pt-1"
              />
            </div>
            {dataImage && (
              <div className="w-[200px] h-[150px] relative">
                <Image
                  fill
                  alt="Uploaded image"
                  src={URL.createObjectURL(dataImage)}
                  className="object-cover rounded-xl w-full h-full"
                />
              </div>
            )}
          </div>

          <CustomButton
            label="Previous"
            className="mb-2 bg-black hover:bg-gray-600"
            onClick={() => setCurrentStep(4)}
          />

          <CustomButton label="Submit" onClick={submitForm} />
        </>
      )}
    </>
  );

  return (
    <Modal
      isOpen={addPropertyModal.isOpen}
      close={addPropertyModal.close}
      label="Add your property"
      content={content}
    />
  );
};
export default AddPropertyModal;
