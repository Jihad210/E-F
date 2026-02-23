import { Flex } from 'antd';
import React from 'react'
import { IoIosArrowUp } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";



const CartItem = ({ImgSrc, title, Subtotal, Price}) => {
  return (
    <>
      <Flex className='justify-between py-6 px-10 shadow-sm mt-10'>
        <div className='flex items-center gap-5 w-'>
          <img src={ImgSrc} alt="" className='w-13.5 h-13.5' />
          <h2>{title}</h2>
        </div>
        <div>
            <h2>{Price}</h2>
        </div>
        <div className='flex gap-1 items-center py-1.5 px-3 border border-gray-200 rounded-sm'>
            01
            <div>
             <IoIosArrowUp />
             <IoIosArrowDown />
            </div>
           <div>
              <h2>{Subtotal}</h2>
           </div> 
        </div>
      </Flex>
    </>
  )
}

export default CartItem
