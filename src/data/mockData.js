const modules = import.meta.glob("../images/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});
const imageArray = Object.values(modules);
export const images = imageArray.map((img, index) => ({
  id: index + 1,
  img,
  liked: false,
  saved: false,
}));
