// // Add this helper function inside your Orders component
// export const getItemImage = (imagePath: string) => {
//   if (!imagePath) return "/placeholder.jpg";

//   // If already a full URL, return as is
//   if (imagePath.includes("http")) return imagePath;

//   // Extract filename from Windows/Unix path
//   const filename = imagePath.split("\\").pop().split("/").pop();

//   // Construct proper URL
//   return `http://localhost:5000/uploads/products/${filename}`;
// };
const Api = import.meta.env.VITE_API_URL_API;
export const getItemImage = (imagePath?: string): string => {
  if (!imagePath) return "/placeholder.jpg";

  // If already a full URL, return as is
  if (imagePath.startsWith("http")) return imagePath;

  // Safely extract filename
  const filename = imagePath.split("\\").pop()?.split("/").pop();

  if (!filename) return "/placeholder.jpg";

  return `${Api}/uploads/products/${filename}`;
};
