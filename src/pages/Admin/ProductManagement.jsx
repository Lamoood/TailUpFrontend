import { useState } from "react";
import useUserStore from "../../stores/userStore.js";
import { useNavigate } from "react-router";

const initialInput = { productName: "", price: "", categoryId: "" };

function ProductManagement() {
  const [input, setInput] = useState(initialInput);
  // const register = useUserStore((state) => state.register);
  //   const navigate = useNavigate();

  function hdlChange(e) {
    console.log(e.target.value);
    setInput((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  // async function hdlRegister(e) {
  //  try {
  //    e.preventDefault();
  //   await register(input);
  //   setInput(initialInput)
  //   navigate("/login")
  //  } catch (error) {
  //   setInput(initialInput)
  //   console.log(error, 'errorrrrrrrrrrrrrrr')
  //   alert(error.response.data.message)
  //  }
  // }

  const [images, setImages] = useState([]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const previewImages = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));
    setImages(previewImages);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("productName", input.productName);
    formData.append("price", input.price);
    formData.append("categoryId", input.categoryId);

    images.forEach((imgObj) => {
      formData.append("images", imgObj.file); // 👈 name "images" ต้องตรงกับ backend
    });

for (let pair of formData.entries()) {
  if (pair[1] instanceof File) {
    console.log(pair[0], pair[1].name); // แสดงชื่อไฟล์
  } else {
    console.log(pair[0], pair[1]); // ข้อมูลทั่วไป
  }
}

    // ส่งไป backend (ถ้าใช้ cloudinary, backend จะรับ form-data แบบนี้)
    try {
      const res = await fetch("http://localhost:1997/products", {
        method: "POST",
        body: formData,
      });
      console.log("res", res)
      // console.log("Uploaded result:", result);
    } catch (err) {
      console.error("Upload failed:", err);
    }
  };

  return (
    <div className="h-dvh bg-gradient-to-t from-[#f2d98d] to-[#FFFFFF] flex items-center justify-center">
      <div className="bg-white w-100 h-80 translate-y-[-150px] flex flex-col items-center justify-center p-5 rounded-3xl">
        <h1 className="text-2xl">จัดการสินค้า</h1>

        <form
          className="flex flex-col items-center justify-center p-5 gap-5"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            onChange={hdlChange}
            placeholder="ชื่อสินค้า"
            name="productName"
            value={input.productName}
            className="bg-[#FBF3DC] rounded-3xl px-5 py-1"
          />
          <input
            type="text"
            onChange={hdlChange}
            placeholder="ราคา"
            name="price"
            value={input.price}
            className="bg-[#FBF3DC] rounded-3xl px-5 py-1"
          />

          <select
            onChange={hdlChange}
            id="categoryId"
            name="categoryId"
            className="block w-full rounded-3xl border border-gray-300 shadow-sm p-1 focus:ring-yellow-500 focus:border-yellow-500"
          >
            <option disabled value="">
              -- เลือก --
            </option>
            <option value="1">Food</option>
            <option value="2">item</option>
          </select>

          <div
            className="max-w-md mx-auto p-4 border rounded-lg shadow space-y-4"
          >
            <label className="block text-sm font-medium text-gray-700">
              อัปโหลดรูป
            </label>

            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageChange}
              className="block w-full text-sm text-gray-500
          file:mr-4 file:py-2 file:px-4
          file:rounded-full file:border-0
          file:text-sm file:font-semibold
          file:bg-yellow-50 file:text-yellow-700
          hover:file:bg-yellow-100"
            />

            {/* รูป preview ทั้งหมด */}
            <div className="grid grid-cols-3 gap-4">
              {images.map((imgObj, idx) => (
                <img
                  key={idx}
                  src={imgObj.url}
                  alt={`preview-${idx}`}
                  className="w-full h-32 object-cover rounded-md shadow"
                />
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="bg-[#918255] text-white w-full px-2 py-1 rounded-2xl cursor-pointer"
          >
            สร้างสินค้า
          </button>
        </form>
        <div className="flex gap-10 text-sm"></div>
      </div>
    </div>
  );
}
export default ProductManagement;
