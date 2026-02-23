import React, { useEffect, useState } from 'react'
import Container from '../Components/Container'
import BreadCrump from '../Components/BreadCrump'
import Flex from '../Components/Flex'
import gamepadSmall from '../assets/gamepadSmall.png'
import gamepadBig from '../assets/gamepadBig.png'
import { Button, Card, Rate } from 'antd'
import { useParams } from 'react-router'
import { useDispatch } from 'react-redux'
import axios from 'axios'
import SkeletonImage from '../Components/SkeletonImage'
import SkeletonBigImage from '../Components/SkeletonBigImage'
import SkeletonText from '../Components/SkeletonText'
import { FaRegHeart } from "react-icons/fa";
import Delivery from '../assets/Delivery.png'
import CommonButton from '../Components/CommonButton'
import SectionHead from '../Components/SectionHead'
import flashSales1 from "../assets/flashSales1.png";

const ProductDetails = () => {
  const [productData, setProductData] = useState([])
  const [buffer, setBuffer] = useState(false)
  const [categories, setCategories] = useState([])
  const [pageNumber, setPageNumber] = useState(6)
  const [images, setImages] = useState([])
  const [rating, setRating] = useState(1)
  const [reviewNumber, setReviewNumber] = useState([])

  const dispatch = useDispatch()
    let params = useParams()
    let id = params.id
  async function apiFetch(){
   await axios.get(`https://dummyjson.com/products/${id}`)
    .then((product)=>{setProductData(product.data); 
      setBuffer(true)
    setImages(product.data.images)
setRating(product.data.rating)
setReviewNumber(product.data.reviews)
})
  }
  useEffect(()=>{
    apiFetch()
  }, [])
  console.log(productData);
  return (
    <>
        <Container className='pt-20 pb-35'>
            <BreadCrump className='mb-20'/>
            <Flex className='gap-10'>
                <Flex className='gap-7.5'>
                    <Flex className='flex-col gap-6'>
                        {
                            buffer ?
                            images.map((item, idx)=>{
                                return (
                                    <img key={idx} src={item} alt="console" className='w-42.5 h-46'/>
                                )
                            })
                            :
                            <>
                                <SkeletonImage/>
                                <SkeletonImage/>
                                <SkeletonImage/>
                            </>
                        }
                        
                    </Flex>
                    {
                        buffer ? 
                        <img src={productData.thumbnail} alt="console" className='w-125 h-150'/>
                        :
                        <SkeletonBigImage/>
                    }
                </Flex>
                <div className='w-100'>
                            <h1 className='font-inter text-[24px] font-semibold mmb-4'>{productData.title}</h1>
                            <Flex className='gap-4 my-4'>
                                <Flex className='gap-2 pr-4 border-r border-r-black'>
                                    <Rate allowHalf disabled value={rating} />
                                    <p className='text-[14px] text-black opacity-50'>({reviewNumber.length} Reviews)</p>
                                </Flex>
                                <p className='text-[14px] text-[#00FF66]'>{productData.availabilityStatus}</p>
                            </Flex>
                            <h2>${productData.price}</h2>
                            <p className='text-[14px] w-93.25 pb-6'>{productData.description}</p>
                    <hr />
                    <h3 className='flex gap-6 text-xl mt-6 items-center'>Colours: 
                        <div className='flex gap-2'>
                            <div className='w-5 h-5 rounded-full bg-[#A0BCE0] border'></div>
                            <div className='w-5 h-5 rounded-full bg-[#E07575] border'></div>
                        </div>
                    </h3>
                    <h3 className='flex gap-6 text-xl mt-6 items-center'>Size: 
                        <div className='flex gap-2'>
                            <div className='w-8 h-8 text-sm rounded-sm border hover:bg-red duration-500 py-6 px-7 flex justify-center items-center font-medium hover:text-white'>XS</div>
                            <div className='w-8 h-8 text-sm rounded-sm border hover:bg-red duration-500 py-6 px-7 flex justify-center items-center font-medium hover:text-white'>S</div>
                            <div className='w-8 h-8 text-sm rounded-sm border hover:bg-red duration-500 py-6 px-7 flex justify-center items-center font-medium hover:text-white'>M</div>
                            <div className='w-8 h-8 text-sm rounded-sm border hover:bg-red duration-500 py-6 px-7 flex justify-center items-center font-medium hover:text-white'>L</div>
                            <div className='w-8 h-8 text-sm rounded-sm border hover:bg-red duration-500 py-6 px-7 flex justify-center items-center font-medium hover:text-white'>XL</div>
                        </div>
                    </h3>
                    <Flex className=' gap-4'>
                      <div className='border border-gray-500 w-39 mt-6'>
                        <button className='px-2.5 py-2 text-2xl  hover:bg-red duration-500 hover:text-white'>-</button>
                        <span className='text-xl px-8.5 py-2 border-r border-l border-gray-300'>0</span>
                        <button className='px-2.5 py-2 text-2xl  hover:bg-red duration-500 hover:text-white'>+</button>
                      </div>
                      <div className='mt-6'>
                      <button className='text-white text-[16px] font-medium bg-red px-12 py-2.5 rounded-sm'>Buy Now</button>  
                      </div>
                      <div className='border border-gray-600 w-10 h-10 rounded-sm flex justify-center items-center mt-6'>
                        <h3><FaRegHeart /></h3>
                      </div>
                    </Flex>
                    <div className='mt-10'>
                        <img src={Delivery} alt="Delivery" />
                    </div>
                </div>
            </Flex>
            <SectionHead
            subtitle='Related Item'
            />
            
        </Container>
    </>
  )
}

export default ProductDetails