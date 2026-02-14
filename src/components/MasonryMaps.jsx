import React from "react";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";

function MasonryMaps({ images, show }) {
  if (!images || images.length === 0) return <p>No images</p>;

  return (
    <div>
      <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3 }}>
        <Masonry gutter="16px">
          {images.slice(0, show).map((item) => (
            <img
              key={item.id}
              src={item.img}
              alt=""
              className="w-full rounded-lg"
            />
          ))}
        </Masonry>
      </ResponsiveMasonry>
    </div>
  );
}

export default MasonryMaps;
