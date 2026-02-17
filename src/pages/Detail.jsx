import React from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

function Detail() {
  const { id } = useParams();
  const { images } = useSelector((state) => state.images);

  const kerakliImg = images.find((item) => item.id === Number(id));

  if (!kerakliImg) return <p>Image not found</p>;

  return (
    <section className="w-full max-w-300 mx-auto px-5">
      <div>
        <img
          src={kerakliImg.img}
          alt={`Image ${kerakliImg.id}`}
          className="w-full rounded-lg"
        />
      </div>
    </section>
  );
}

export default Detail;
