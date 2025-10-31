import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToWishlist } from "../redux/slices/wishlistSlice";
import { addToCart } from "../redux/slices/cartSlice";

const View = () => {
  const dispatch = useDispatch();
  const userWishlist = useSelector((state) => state.wishlistReducer);
  const userCart = useSelector((state) => state.cartReducer);

  const [product, setProduct] = useState({});
  const { id } = useParams();

  // ✅ Add to Wishlist
  const handleWishlist = () => {
    const existingProduct = userWishlist?.find((item) => item?.id == id);
    if (existingProduct) {
      alert("Already exists in wishlist!");
    } else {
      dispatch(addToWishlist(product));
      alert("Added to wishlist!");
    }
  };

  // ✅ Add to Cart
  const handleCart = () => {
    const existingProduct = userCart?.find((item) => item?.id == id);
    dispatch(addToCart(product));
    if (existingProduct) {
      alert("Product quantity incremented");
    } else {
      alert("Product added to cart");
    }
  };

  // ✅ Get selected product from sessionStorage
  useEffect(() => {
    const allProducts = JSON.parse(sessionStorage.getItem("allProducts"));
    if (allProducts) {
      const selectedProduct = allProducts.find((item) => item.id == id);
      setProduct(selectedProduct);
    }
  }, [id]);

  return (
    <>
      <Header />
      <div className="pt-28 px-10 min-h-screen bg-gray-50">
        {product ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            {/* LEFT SIDE - Image + Buttons */}
            <div className="flex flex-col items-center">
              <img
                src={product?.thumbnail}
                alt={product?.title}
                className="w-full max-w-md rounded-lg shadow-md border"
              />

              <div className="flex justify-center gap-5 mt-6">
                <button
                  onClick={handleWishlist}
                  className="bg-blue-900 hover:bg-blue-700 text-white px-6 py-2 rounded-md shadow-md"
                >
                  Add to Wishlist
                </button>
                <button
                  onClick={handleCart}
                  className="bg-green-800 hover:bg-green-700 text-white px-6 py-2 rounded-md shadow-md"
                >
                  Add to Cart
                </button>
              </div>
            </div>

            {/* RIGHT SIDE - Description */}
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                {product?.title}
              </h1>
              <h3 className="text-xl text-red-600 font-semibold mb-2">
                ${product?.price}
              </h3>
              <p className="text-gray-600 mb-4">
                <span className="font-semibold text-gray-800">Brand:</span>{" "}
                {product?.brand || "N/A"}
              </p>
              <p className="text-gray-600 mb-4">
                <span className="font-semibold text-gray-800">Category:</span>{" "}
                {product?.category || "N/A"}
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                <span className="font-semibold text-gray-800">
                  Description:
                </span>{" "}
                {product?.description}
              </p>

              <h2 className="text-2xl font-semibold text-blue-800 mb-3">
                Client Reviews
              </h2>

              {product?.reviews?.length > 0 ? (
                product.reviews.map((item, index) => (
                  <div
                    key={index}
                    className="border border-gray-300 rounded-md p-3 mb-3 shadow-sm bg-white"
                  >
                    <h5 className="font-semibold text-gray-800">
                      {item?.reviewerName}
                    </h5>
                    <p className="text-gray-600">{item?.comment}</p>
                    <p className="text-yellow-500 text-sm mt-1">
                      Rating: {item?.rating} ⭐
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-red-700 font-medium">No reviews yet.</p>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center text-red-700 font-bold text-xl mt-20">
            Product not found.
          </div>
        )}
      </div>
    </>
  );
};

export default View;
