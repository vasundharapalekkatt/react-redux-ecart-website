import React from "react";
import Header from "../components/Header";
import { useDispatch, useSelector } from "react-redux";
import { removeItem } from "../redux/slices/wishlistSlice";
import { addToCart } from "../redux/slices/cartSlice";

const Wishlist = () => {
  const dispatch = useDispatch();
  const userWishlist = useSelector((state) => state.wishlistReducer);
  const userCart = useSelector((state) => state.cartReducer);

  const handleCart = (product) => {
    const existingProduct = userCart?.find((item) => item?.id == product.id);
    dispatch(addToCart(product));
    if (existingProduct) {
      alert("Product quantity incremented");
    } else {
      alert("Product added to cart");
    }
  };

  return (
    <>
      <Header />
      <div style={{ paddingTop: "100px" }} className="px-5">
        {userWishlist?.length > 0 ? (
          <>
            <h3 className="text-2xl font-bold text-blue-700 mb-5">
              My Wishlist
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {userWishlist.map((product) => (
                <div
                  key={product?.id}
                  className="rounded border p-2 shadow bg-white"
                >
                  <img
                    src={product?.thumbnail}
                    alt={product?.title}
                    className="w-full h-48 object-cover rounded"
                  />
                  <div className="text-center mt-4">
                    <h3 className="text-lg font-bold text-blue-700">
                      {product?.title}
                    </h3>
                    <div className="flex justify-evenly mt-3">
                      <button
                        onClick={() => dispatch(removeItem(product?.id))}
                        className="text-xl"
                      >
                        <i className="fa-solid fa-heart-circle-minus text-rose-700"></i>
                      </button>
                      <button
                        onClick={() => handleCart(product)}
                        className="text-xl"
                      >
                        <i className="fa-solid fa-cart-plus text-yellow-800"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col justify-center items-center h-screen">
            <img
              className="w-64 h-64"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUEb4GVivBN_hUHuRg5JghDD0sxrJqFLXC5g&s"
              alt="Empty Wishlist"
            />
            <h1 className="text-3xl text-red-600 mt-4">Wishlist is Empty</h1>
          </div>
        )}
      </div>
    </>
  );
};

export default Wishlist;
