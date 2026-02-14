import React, { useState } from "react";
import { useSelector } from "react-redux";
import MasonryMaps from "../components/MasonryMaps";
import Button from "../components/Button";

function Home() {
  const { images } = useSelector((state) => state.images);
  let [show, setShow] = useState(10);
  return (
    <section>
      <div className="p-4 w-full max-w-[1200px] mx-auto">
        <MasonryMaps show={show} images={images} />;
        <div className="pt-10">
          <Button onClick={() => setShow(show += 10)}>Show More</Button>
        </div>
      </div>
    </section>
  );
}

export default Home;
