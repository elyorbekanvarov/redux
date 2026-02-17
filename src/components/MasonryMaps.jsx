import React from "react";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import Image from "../components/Image";
function MasonryMaps({ images, show }) {
  return (
    <div className="">
      <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3 }}>
        <Masonry
          gutterBreakpoints={{
            350: "12px",
            750: "16px",
            900: "24px",
          }}
        >
          {images &&
            images.slice(0, show).map((item) => {
              return <Image key={item.id} item={item}></Image>;
            })}
        </Masonry>
      </ResponsiveMasonry>
    </div>
  );
}

export default MasonryMaps;
