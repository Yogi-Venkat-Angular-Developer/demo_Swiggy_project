import React from 'react'
import { IMG_URL } from '../../utilits/constant'

export const FoodItem = (props) => {
    const { resData } = props   
    
  return (
      <div className="flex flex-col h-96 p-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition-shadow cursor-pointer">
          <img className="h-40 w-full object-cover rounded-lg" src={IMG_URL + resData.cloudinaryImageId} alt="" />
          <h2 className="mt-4 text-lg font-bold text-gray-800 truncate">{resData.name }</h2>
          <p className="mt-4 text-sm  text-gray-800 truncate"><span className='font-bold'> ✦ </span> {resData.avgRating} ⨀ <span>{resData.sla.slaString}</span></p>
          <p className="mt-4 text-sm  text-gray-800 truncate">{resData.cuisines.join(',')}</p>  
          <p className="mt-4 text-sm  text-gray-800 truncate">{resData.locality }</p>
      </div>
  )
}
