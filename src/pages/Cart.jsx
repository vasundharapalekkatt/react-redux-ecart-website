import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  decrementQuantity,
  emptyCart,
  incrementQuantity,
  removeCartItem,
} from "../redux/slices/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userCart = useSelector((state) => state.cartReducer);
  const [cartTotal, setCartTotal] = useState(0);

  const handleDecrement = (product) => {
    if (product?.quantity > 1) {
      dispatch(decrementQuantity(product.id));
    } else {
      dispatch(removeCartItem(product.id));
    }
  };

  const checkout = () => {
    dispatch(emptyCart());
    alert("Order Confirmed...");
    navigate("/");
  };

  useEffect(() => {
    if (userCart?.length > 0) {
      setCartTotal(userCart.map((item) => item.totalPrice).reduce((a, b) => a + b, 0));
    } else {
      setCartTotal(0);
    }
  }, [userCart]);

  return (
    <>
      <Header />
      <div style={{ paddingTop: "100px" }} className="px-5">
        {userCart?.length > 0 ? (
          <>
            <h1 className="text-5xl font-bold text-blue-950">Cart Summary</h1>
            <div className="grid grid-cols-3 gap-4 mt-5">
              <div className="col-span-2 border rounded p-5 shadow">
                <table className="table-auto w-full">
                  <thead>
                    <tr>
                      <td className="font-semibold">#</td>
                      <td className="font-semibold">Name</td>
                      <td className="font-semibold">Image</td>
                      <td className="font-semibold">Quantity</td>
                      <td className="font-semibold">Price</td>
                      <td className="font-semibold">...</td>
                    </tr>
                  </thead>
                  <tbody>
                    {userCart?.map((product, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{product?.title}</td>
                        <td>
                          <img
                            width={"70px"}
                            height={"70px"}
                            src={product?.thumbnail}
                            alt=""
                          />
                        </td>
                        <td>
                          <div className="flex">
                            <button onClick={() => handleDecrement(product)}>-</button>
                            <input
                              value={product?.quantity}
                              type="text"
                              className="border p-1 rounded m-2 w-10 text-center"
                              readOnly
                            />
                            <button
                              onClick={() => dispatch(incrementQuantity(product.id))}
                              className="font-bold"
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td>{product?.totalPrice}</td>
                        <td>
                          <button
                            onClick={() => dispatch(removeCartItem(product.id))}
                            className="text-red-800"
                          >
                            <i className="fa-solid fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="float-right mt-5">
                  <button
                    onClick={() => dispatch(emptyCart())}
                    className="bg-red-700 rounded p-2 text-white"
                  >
                    Empty Cart
                  </button>
                  <Link
                    to={"/"}
                    className="bg-blue-900 ms-3 rounded p-2 text-white"
                  >
                    Shop More
                  </Link>
                </div>
              </div>
              <div className="col-span-1">
                <div className="border rounded shadow p-5">
                  <h2 className="text-2xl font-bold my-4">
                    Total Amount :{" "}
                    <span className="text-red-700">{cartTotal}</span>
                  </h2>
                  <button
                    onClick={checkout}
                    className="bg-green-700 rounded p-2 text-white"
                  >
                    Check Out
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col justify-center items-center h-screen">
            <img
              className="w-64 h-64"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUEb4GVivBN_hUHuRg5JghDD0sxrJqFLXC5g&s"
              alt="Empty Cart"
            />
            <h1 className="text-3xl text-red-600 mt-4">Cart is Empty</h1>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
