import React from "react";
import { FaRegHeart, FaHeart, FaEye } from "react-icons/fa";
import { addLike, addDown } from "../redux/features/images/imageSlice";
import { useDispatch } from "react-redux";
import { MdFileDownload } from "react-icons/md";
import { Link } from "react-router-dom";

function Image({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="relative">
      <div
        onClick={() => dispatch(addLike(item.id))}
        className="absolute right-7 top-5 cursor-pointer"
      >
        {item.liked ? (
          <FaHeart className="h-7 w-7 text-red-600" />
        ) : (
          <FaRegHeart className="h-7 w-7 text-red-600" />
        )}
      </div>

      <Link to={`/detail/${item.id}`} className="absolute top-5 left-7">
        <FaEye className="w-6 h-6 text-white"/>
      </Link>

      <a
        onClick={() => dispatch(addDown(item.id))}
        href={item.img}
        download
        className="absolute bottom-5 right-7 text-green-600 cursor-pointer"
      >
        <MdFileDownload className="w-6 h-6" />
      </a>

      <img src={item.img} alt={item.img} className="w-full rounded-lg" />
    </div>
  );
}

export default Image;
