import React, { useState } from "react";
import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";

import { IoEyeOutline, IoHeart, IoHeartOutline } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";

const Card = ({ item }) => {
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);

  return (
    <div className="w-[270px] flex flex-col gap-[10px] group font-[Poppins]">
      <div className="bg-[#F5F5F5] h-[250px] flex justify-center items-center rounded-[4px] relative">
        <span className={`absolute top-3 left-3 bg-[#DB4444] text-[#fff] text-[12px] rounded-[4px] px-3 py-1 ${item.discount ? "block" : "hidden"}`}>
          -{item.discount}%
        </span>
        <span className={`absolute top-3 left-3 bg-[#00FF66] text-[#fff] text-[12px] rounded-[4px] px-3 py-1 ${item.isNew ? "block" : "hidden"}`}>
          NEW
        </span>
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => setLiked((prev) => !prev)}
            className="w-[34px] h-[34px] bg-[#fff] rounded-[50%] text-black flex items-center justify-center cursor-pointer group/heart"
          >
            {liked ? (
              <IoHeart className="text-[22px] text-[#DB4444]" />
            ) : (
              <>
                <IoHeartOutline className="text-[22px] group-hover/heart:hidden" />
                <IoHeart className="text-[22px] text-[#DB4444] hidden group-hover/heart:block" />
              </>
            )}
          </button>
          <Link onClick={()=>navigate(`/product/${item.id}`)} title="Detail" className="w-[34px] h-[34px] bg-[#fff] rounded-[50%] text-black flex items-center justify-center hover:bg-[#DB4444] hover:text-[#fff] transition-[1s] cursor-pointer">
            <IoEyeOutline className="text-[21px]" />
          </Link>
        </div>
        <Link onClick={()=>navigate(`/product/${item.id}`)} className="w-full h-full flex items-center justify-center ">
          <img src={item.images[0]} alt={item.title} className="w-[190px] h-[180px] object-contain mix-blend-multiply transition-transform duration-200 hover:scale-105" />
        </Link>
        <button className="bg-black absolute bottom-0 w-full text-white py-2 opacity-0 group-hover:opacity-100 transition-[1s] cursor-pointer ">
          Add To Cart
        </button>
      </div>
      <div className="flex flex-col gap-[10px]">
        <p className="font-medium text-[16px] leading-[24px] text-black truncate" title={item.title}>
          {item.title}
        </p>
        <div className="flex  gap-3">
          <p className="text-[#DB4444] font-medium text-[16px] leading-[24px]">
            ${item.price}
          </p>
          <p className={`${item.oldPrice ? "block" : "hidden"} font-medium text-[16px] leading-[24px] text-[#808080] line-through`}>
            ${item.oldPrice}
          </p>
        </div>
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="flex items-center gap-1 text-[#FFAD33] text-[16px]">
            {[1, 2, 3, 4, 5].map((star) => {
              if (item.rating >= star) {
                return <FaStar />;
              }
              else if (item.rating >= star - 0.5) {
                return <FaStarHalfAlt />;
              }
              else {
                return <FaRegStar className="text-gray-300" />;
              }
            })}
          </div>
          <p className="text-[14px] text-[#808080] font-semibold ">
            ({item.reviews})
          </p>
        </div>
        <div className={`flex items-center gap-2 mt-1 ${item.colors && item.colors.length > 0 ? "flex" : "hidden"}`}>
          {item.colors?.map((color) => (
            <span className="w-5 h-5 rounded-[50%] border-2 p-0.5 flex items-center justify-center cursor-pointer" style={{ borderColor: color }} >
              <span className="w-full h-full rounded-full block" style={{ backgroundColor: color }}></span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Card;