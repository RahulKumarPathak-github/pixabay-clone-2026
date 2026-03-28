import React, { useState } from "react";
import { ENV } from "../Config/env";
import { PixabayService } from "../Service/Pixabsh.service";

const Useimagefa = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const fetchImages = async (searchQuery, pageNum = 1, append = false) => {
    if (append) {
      setLoadingMore(true);
      await new Promise((resolve) =>
        // setTimeout(() => resolve, ENV.LOAD_MORE_DELAY),
          setTimeout( resolve, ENV.LOAD_MORE_DELAY),
      );
    } else {
      setLoading();
    }
    setError(null);
    try {
      const perPage = append ? ENV.PER_PAGE_LOAD_MORE : ENV.PER_PAGE_INITIAL;

      const data = await PixabayService.fetchImages(
        searchQuery,
        pageNum,
        perPage,
      );

      if (data.hits && data.hits.length > 0) {
        if (append) {
          setImages((prev) => [...prev, ...data.hits]);
        } else {
          setImages(data.hits);
        }
        setHasMore(data.hits.length === perPage);
      } else {
        setError("NO Images found");
        setHasMore(false);
      }
    } catch (err) {
      setHasMore(false);
      setError(err.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const resetImages = () => {
    setImages([]);
    setHasMore(true);
  };
  return {
    images,
    loading,
    loadingMore,
    error,
    hasMore,
    fetchImages,
    resetImages,
  };
};

export default Useimagefa;
