import React from "react";

const Categories = () => {
  return (
    /* Categories container */
    <div
      className="pt-10 cursor-pointer pb-6 flex items-center
          space-x-12"
    >
      {/* C-1 */}
      <div
        className="pb-4 flex flex-col items-center space-y-2 border-b-2
      border-white opacity-60 hover:opacity-100 hover:border-gray-200"
      >
        <i className="fa-solid fa-house-flood-water"></i>
        <p className="text-sm">Beach</p>
      </div>

      {/* C-2 */}
      <div
        className="pb-4 flex flex-col items-center space-y-2 border-b-2
      border-white opacity-60 hover:opacity-100 hover:border-gray-200"
      >
        <i className="fa-solid fa-warehouse"></i>
        <p className="text-sm">Villas</p>
      </div>

      {/* C-3 */}
      <div
        className="pb-4 flex flex-col items-center space-y-2 border-b-2
      border-white opacity-60 hover:opacity-100 hover:border-gray-200"
      >
        <i className="fa-solid fa-vihara"></i>
        <p className="text-sm">Cabins</p>
      </div>

      {/* C-4 */}
      <div
        className="pb-4 flex flex-col items-center space-y-2 border-b-2
      border-white opacity-60 hover:opacity-100 hover:border-gray-200"
      >
        <i className="fa-solid fa-house"></i>
        <p className="text-sm">Tiny homes</p>
      </div>
    </div>
  );
};

export default Categories;
