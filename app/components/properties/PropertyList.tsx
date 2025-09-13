"use client";
import React, { useState, useEffect } from "react";
import PropertyListItem from "./PropertyListItem";
import { get } from "http";
import apiService from "@/app/services/apiService"


export type PropertyType = {
  id: string;
  title: string;
  description: string;
  price_per_night: number;
  location: string;
  image_url: string;
};

interface PropertyListProps {

  landlord_id?: string | null
}

const PropertyList: React.FC<PropertyListProps> = ({ landlord_id }) => {
  const [properties, setProperies] = useState<PropertyType[]>([]);

  const getProperties = async () => {
    let urls = '/api/properties/';

    if (landlord_id) {
      urls += `?landlord_id=${landlord_id}`
    }
    const tmpProperties = await apiService.get(urls);
    setProperies(tmpProperties.data);
  };

  // Fetch properties from an API or state management store here
  useEffect(() => {
    getProperties();
  }, []);
  
  return (
    <>
      {properties.map((property) => {
        return(
          <PropertyListItem
            key={property.id}
            property={property}
          />
        )

      })}
    </>
  );
};

export default PropertyList;
