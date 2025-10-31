import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/slices/productSlice';

const Home = () => {

  const dispatch = useDispatch()
  const {allproducts,loading,errorMsg} = useSelector(state=>state.productReducer)
  console.log(allproducts,loading,errorMsg);

  //pagination
  const [currentPage,setcurrentPage] = useState(1)
  const productPerPage = 8
  const totalPages = Math.ceil(allproducts?.length / productPerPage)
  const currentPageLastIndex = currentPage * productPerPage             //  
  const currentPageFirstIndex = currentPageLastIndex - productPerPage   //
  const visibleProducts = allproducts?.slice(currentPageFirstIndex,currentPageLastIndex)
  

  const navigateNext =()=>{ //condition for move front
    if(currentPage!=totalPages){
      setcurrentPage(currentPage+1)
    }
  }

  const navigateBack =()=>{ //condition for move Back
    if(currentPage!=1){
      setcurrentPage(currentPage-1)
    }
  }


  useEffect(()=>{
    dispatch(fetchProducts())
  },[])






  return (
    <>
      <Header insideHome={true} />

      <div style={{ paddingTop: '100px' }} className="container px-4 mx-auto">
        {
          loading ?
          <div className='flex justify-center items-center my-5 text-lg'>
            <img width={'70px'} height={'70px'} src="https://mir-s3-cdn-cf.behance.net/project_modules/max_632/cd514331234507.564a1d2324e4e.gif" alt="no image" />
            Loading.....


          </div>

          :
          <div className="grid grid-cols-4 gap-4">
          {allproducts?.length>0 ? 
          visibleProducts?.map(product=>(
            <div key={product?.id} className="rounded border p-2 shadow ">
            <img
            width={'100%'}
            height={'200px'}
              src={product?.thumbnail}
              alt="no img"
              className="w-full h-48 object-cover rounded"
            />
            <div className="text-center">
              <h3 className="text-xl font-bold mb-2">{product?.title}</h3>
              <Link
                to={`${product?.id}/view`}
                className="bg-blue-700 rounded px-4 py-1 mt-3 text-white inline-block"
              >
                View More
              </Link>
            </div>
          </div>
          ))
          
          :
          <div className='flex justify-center items-center font-bold text-red-700 my-5 text-lg'>
            Products not found!!!

          </div>
           }
        </div>
        
}
{/*pagination*/}
        <div className='text-2xl text-center font-bold mt-20'>
          <span onClick={navigateBack} className='cursor-pointer'><i className='fa-solid fa-backward me-5'></i> </span>
          <span>{currentPage} of {totalPages} </span>
          <span onClick={navigateNext} className='cursor-pointer'><i className='fa-solid fa-forward ms-5'></i></span>
        </div>
      </div>
    </>
  );
};

export default Home;
