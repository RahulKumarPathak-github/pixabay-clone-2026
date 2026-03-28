import React, { useEffect, useState } from "react";
import Navbar from "./layout/Navbar";

import Category from "./layout/Category";
import ImagesGride from "./Images/ImagesGride";
import { usefavourited } from "./Hooks/Usefavourited";

// import Usefavourite from "./Ui/Usefavourite";

import { Useinfina } from "./Hooks/Useinfina";
import Useimagefa from "./Hooks/Useimagefa";
import { CATEGORIES } from "./Config/env";

import Loading from "./Ui/Loading";
const App = () => {
  const [query, setQuery] = useState("london");
  const [page, setPage] = useState(1);
  const [showFavorites, setShowFavorites] = useState(false);

const {favorites, toggleFavorite, isFavorites} = usefavourited();

  const {
    images,
    loading,
    loadingMore,
    error,
    hasMore,
    fetchImages,
    resetImages,
  } = Useimagefa();

  useEffect(() => {
    fetchImages(query, 1, false);
  }, []);

  useEffect(() => {
    if (page > 1) {
      fetchImages(query, page, true);
    }
  }, [page]);

  Useinfina(
    () => {
      if (!loadingMore && hasMore && !loading) {
        setPage((prev) => prev + 1);
      }
    },
    loadingMore,
    hasMore,
    loading,
  );

  const handleSearch = () => {
    if (query.trim()) {
      setPage(1);
      resetImages();
      fetchImages(query, 1, false);
      setShowFavorites(false);
    }
  };

  const handleCategoryClick = (cat) => {
    const searchTerm = cat === "Trending" ? "nature" : cat;
    setQuery(searchTerm);
    setPage(1);
    resetImages();
    setShowFavorites(false);
    fetchImages(searchTerm, 1, false);
  };



  const displayImages = showFavorites ? favorites : images;
  console.log("images = ", images);
  return (
    <>
      <div className="min-h-screen bg-zinc-900 ">
        <Navbar onSearch={handleSearch} query={query} setQuery={setQuery}  favorites={favorites} showFavorites={showFavorites} setShowFavorites={setShowFavorites}/>

        <Category handleCategoryClick={handleCategoryClick} />

        <main className="max-w-6xl mx-auto px-8 py-8 ">

    
          {loading ? (
            <Loading />
          ) : (
            <>
              <ImagesGride images={displayImages} onToggleFavorite={toggleFavorite} isFavorites={isFavorites}/>
              {loadingMore && !showFavorites && (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="w-10 h-10 border-3 border-violet-500/30 border-t-violet-500 rounded-full animate-spin"></div>
                  <p className="mt-4 text-gray-500  text-sm">Loading...</p>
                </div>
              )}

              {!hasMore && images.length > 0 && !showFavorites && (
                <>
                <div className="text-center py-12">
                  <p className="text-gray-600 text-sm">That's all for now</p>
                </div>
                </>
              )}
            </>
          )}
        </main>
      </div>
    </>
  );
};

export default App;
