import React from "react";

const Category = ({handleCategoryClick}) => {
  let category = [
    "Trending",
    "Nature",
    "Technology",
    "People",
    "Animals",
    "Architecture",
    "Travel",
    "Food",
    "Indian",
    "Russian",
  ];



  return (
    <>
      <div className="bg-black/30 backdrop-blur border-b border-white">
        <div className="max-w-7xl mx-auto px-8 py-2.5">
          <div className="flex gap-2 overflow-auto">
            {category.map((cat) => (
              <button key={cat} onClick={() =>handleCategoryClick(cat)} className="px-4 py-1.5 rounded-md bg-zinc-800/60 text-gray-400 text-sm cursor-pointer">{cat}</button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Category;
