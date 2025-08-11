import { useState } from "react";

function Products() {

   const [count, setCount] = useState(0);
  
    function hdlClickPlus() {
      setCount((prev) => prev + 1);
    }
  
    function hdlClickMinus() {
      if (count >= 1) {
        setCount((prev) => prev - 1);
      }
    }
  
  return (
    <div className="h-136 bg-gradient-to-t from-[#f2d98d] to-[#FFFFFF] flex items-center justify-center">
         <div className="flex flex-col gap-5 items-center">
          <h1 className="text-[25px] text-[#554C31]">
            Tail Up Tag ความอุ่นใจที่เจ้าของเลือกได้
          </h1>
          <img
            src="/TailUpTag.png"
            alt="TailUpTag"
            className="w-50 rounded-full shadow-[0_3px_10px_rgb(0,0,0,0.2)]"
          />
          <h2 className="text-[20px] text-[#554C31]">299.-</h2>
          <h3 className="text-[15px] text-[#554C31] font-light">
            แท็กบันทึกข้อมูลสัตว์เลี้ยง | Tail Up Tag
          </h3>
          <div className="flex gap-10 bg-white py-1 rounded-2xl">
            <button
              onClick={hdlClickMinus}
              className="text-xl px-5 cursor-pointer"
            >
              -
            </button>
            <p className="text-xl">{count}</p>
            <button
              onClick={hdlClickPlus}
              className="text-xl px-5 cursor-pointer"
            >
              +
            </button>
          </div>
          <button className="text-[#FFFFFF] cursor-pointer border border-[#918255] bg-[#918255] px-4 py-1 rounded-4xl text-l left-35 bottom-50">
            ซื้อเลย
          </button>
        </div>
       </div>
  )
}
export default Products