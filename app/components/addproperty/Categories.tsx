

interface CategoriesProps {
  dataCategory: string;
  setCategory: (category: string) => void;
}

const Categories: React.FC<CategoriesProps> = ({
  dataCategory,
  setCategory,
}) => {
  return (
    <>
      <div className="flex pt-3 cursor-pointer pb-6 item-center space-x-12">
        {/* C-1 */}
        <div
            onClick={() => setCategory('Beach')}
          className={`pb-4 flex flex-col items-center space-y-2 border-b-2
           ${dataCategory == 'Beach' ? 'border-gray-800' : 'border-white' }  opacity-60 hover:opacity-100 hover:border-gray-200`}
        >
          <i className="fa-solid fa-house-flood-water"></i>
          <p className="text-sm">Beach</p>
        </div>

        {/* C-2 */}
        <div
            onClick={() => setCategory('Villas')}
          className={`pb-4 flex flex-col items-center space-y-2 border-b-2
            ${dataCategory == 'Villas' ? 'border-gray-800' : 'border-white' }
            opacity-60 hover:opacity-100 hover:border-gray-200`}
        >
          <i className="fa-solid fa-warehouse"></i>
          <p className="text-sm">Villas</p>
        </div>

        {/* C-3 */}
        <div
            onClick={() => setCategory('Cabins')}
          className={`pb-4 flex flex-col items-center space-y-2 border-b-2
        ${dataCategory == 'Cabins' ? 'border-gray-800' : 'border-white' }
        opacity-60 hover:opacity-100 hover:border-gray-200`}
        >
          <i className="fa-solid fa-vihara"></i>
          <p className="text-sm">Cabins</p>
        </div>

        {/* C-4 */}
        <div
            onClick={() => setCategory('Tiny homes')}
          className={`pb-4 flex flex-col items-center space-y-2 border-b-2
            ${dataCategory == 'Tiny homes' ? 'border-gray-800' : 'border-white' }
            opacity-60 hover:opacity-100 hover:border-gray-200`}
        >
          <i className="fa-solid fa-house"></i>
          <p className="text-sm">Tiny homes</p>
        </div>
      </div>
    </>
  );
};
export default Categories;
