import React from "react";
import { useSelector, useDispatch } from "react-redux";
function Likes() {
  let { images } = useSelector((state) => state.images);
  return <div>Likes</div>;
}
export default Likes;
