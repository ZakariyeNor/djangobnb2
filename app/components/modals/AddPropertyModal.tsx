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
  const addPropertyModal = useAddPropertyModal();
  const router = useRouter();

  // Form state
  const [currentStep, setCurrentStep] = useState(1);
  const [dataCategory, setDataCategory] = useState("");
  const [dataTitle, setDataTitle] = useState("");
  const [dataDescription, setDataDescription] = useState("");
  const [dataPrice, setDataPrice] = useState("");
  const [dataBedrooms, setDataBedrooms] = useState("");
  const [dataBathrooms, setDataBathrooms] = useState("");
  const [dataGuests, setDataGuests] = useState("");
  const [dataCountry, setDataCountry] = useState<SelectCountryValue>();
  const [dataImage, setDataImage] = useState<File | null>(null);

  const [errors, setErrors] = useState<string[]>([]);

  // Set image
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setDataImage(e.target.files[0]);
    }
  };

  // Submit
  const submitForm = async () => {
    setErrors([]);

    if (!dataCategory || !dataTitle || !dataDescription || !dataPrice || !dataCountry) {
      setErrors(["Please fill in all required fields"]);
      return;
    }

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
      const response = await apiService.post("/api/properties/create/", formData);

      if (response.success) {
        console.log("Property created:", response);
        router.push("/");
        addPropertyModal.close();
      } else if (response.error) {
        setErrors(Array.isArray(response.error) ? response.error : [response.error]);
      }
    } catch (err: any) {
      console.error("Submission failed:", err);
      setErrors(["Submission failed, please try again."]);
    }
  };

  // Content
  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <>
            <h2 className="mb-6 text-2xl">Choose category</h2>
            <Categories dataCategory={dataCategory} setCategory={setDataCategory} />
            <CustomButton label="Next" onClick={() => setCurrentStep(2)} />
          </>
        );

      case 2:
        return (
          <>
            <h2 className="mb-6 text-2xl">Describe your place</h2>
            <div className="pt-3 pb-6 space-y-4">
              <div className="flex flex-col space-y-2">
                <label>Title</label>
                <input
                  type="text"
                  value={dataTitle}
                  onChange={(e) => setDataTitle(e.target.value)}
                  className="w-full p-4 border border-gray-600 rounded"
                />
              </div>
              <div className="flex flex-col space-y-2">
                <label>Description</label>
                <textarea
                  value={dataDescription}
                  onChange={(e) => setDataDescription(e.target.value)}
                  className="w-full h-[200px] p-4 border border-gray-600 rounded"
                />
              </div>
            </div>
            <CustomButton label="Previous" className="mb-2 bg-black hover:bg-gray-600" onClick={() => setCurrentStep(1)} />
            <CustomButton label="Next" onClick={() => setCurrentStep(3)} />
          </>
        );

      case 3:
        return (
          <>
            <h2 className="mb-6 text-2xl">Property details</h2>
            <div className="pt-3 pb-6 space-y-4">
              <label>Price per night</label>
              <input
                type="number"
                value={dataPrice}
                onChange={(e) => setDataPrice(e.target.value)}
                className="w-full p-4 border border-gray-600 rounded"
              />
              <label>Bedrooms</label>
              <input
                type="number"
                value={dataBedrooms}
                onChange={(e) => setDataBedrooms(e.target.value)}
                className="w-full p-4 border border-gray-600 rounded"
              />
              <label>Bathrooms</label>
              <input
                type="number"
                value={dataBathrooms}
                onChange={(e) => setDataBathrooms(e.target.value)}
                className="w-full p-4 border border-gray-600 rounded"
              />
              <label>Guests</label>
              <input
                type="number"
                value={dataGuests}
                onChange={(e) => setDataGuests(e.target.value)}
                className="w-full p-4 border border-gray-600 rounded"
              />
            </div>
            <CustomButton label="Previous" className="mb-2 bg-black hover:bg-gray-600" onClick={() => setCurrentStep(2)} />
            <CustomButton label="Next" onClick={() => setCurrentStep(4)} />
          </>
        );

      case 4:
        return (
          <>
            <h2 className="mb-6 text-2xl">Property location</h2>
            <div className="pt-3 pb-6 space-y-4">
              <SelectCountry value={dataCountry} onChange={(value) => setDataCountry(value as SelectCountryValue)} />
            </div>
            <CustomButton label="Previous" className="mb-2 bg-black hover:bg-gray-600" onClick={() => setCurrentStep(3)} />
            <CustomButton label="Next" onClick={() => setCurrentStep(5)} />
          </>
        );

      case 5:
        return (
          <>
            <h2 className="mb-6 text-2xl">Property Image</h2>
            <div className="pt-3 pb-6 space-y-4">
              <div className="py-4 px-6 bg-gray-600 text-white rounded-xl">
                Upload your property image
                <input type="file" accept="image/*" onChange={handleImageChange} className="block pt-1" />
              </div>
              {dataImage && (
                <div className="w-[200px] h-[150px] relative">
                  <Image fill alt="Uploaded image" src={URL.createObjectURL(dataImage)} className="object-cover rounded-xl w-full h-full" />
                </div>
              )}
            </div>
            <CustomButton label="Previous" className="mb-2 bg-black hover:bg-gray-600" onClick={() => setCurrentStep(4)} />
            <CustomButton label="Submit" onClick={submitForm} />
          </>
        );

      default:
        return null;
    }
  };

  return (
    <Modal isOpen={addPropertyModal.isOpen} close={addPropertyModal.close} label="Add your property" content={
      <>
        {errors.length > 0 && (
          <div className="mb-4 p-4 bg-red-500 text-white rounded">
            {errors.map((err, i) => (
              <div key={i}>{err}</div>
            ))}
          </div>
        )}
        {renderStepContent()}
      </>
    } />
  );
};

export default AddPropertyModal;
