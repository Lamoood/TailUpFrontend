import { useState } from "react";

function Home() {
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
    <div>
      <div className="">
        {/* ครึ่งบน */}
        <div className="relative h-[700px]">
          <div className="bg-[#f2d98d] top-0 left-0 w-full h-[450px] absolute"></div>
          <div className="bg-white bottom-0 left-0 w-full h-[250px] absolute "></div>
          <div className="absolute w-80 h-80 rounded-full border-[40px] border-[#fbf3dc] bg-transparent opacity-50 right-80 bottom-70"></div>
          <img
            src="/golden.png"
            alt="Golden"
            className="absolute w-140 right-80 bottom-40"
          />
          <img
            src="/Beagle.png"
            alt="Beagle"
            className="absolute w-75 right-65 bottom-35"
          />
          <img
            src="/cat1.png"
            alt="white cat"
            className="absolute w-50 right-150 bottom-47"
          />
          <img
            src="/cat2.png"
            alt="gray cat"
            className="absolute w-65 right-40 bottom-50"
          />

          <div>
            <h1 className="absolute text-[#554C31] text-5xl left-37 bottom-85">
              พบสัตว์หลง
            </h1>
            <p className="absolute text-[#554C31] text-3xl left-97 bottom-85">
              คลิกที่นี่
            </p>
            <button className="absolute text-[#FFFFFF] cursor-pointer border border-[#918255] bg-[#918255] p-2 rounded-4xl text-xl left-35 bottom-70">
              ตามหาเจ้าของ
            </button>
            <button className="absolute text-[#918255] cursor-pointer border border-[#FFFFFF] bg-[#FFFFFF] p-2 rounded-4xl text-xl left-70 bottom-70">
              ลงทะเบียน Tail Up Tag
            </button>
          </div>
        </div>

        {/* ขายสินค้า */}
        <div className="flex flex-col gap-8 items-center h-[700px]">
          <h1 className="text-[30px] pt-10 text-[#554C31]">
            Tail Up Tag ความอุ่นใจที่เจ้าของเลือกได้
          </h1>
          <img
            src="/TailUpTag.png"
            alt="TailUpTag"
            className="w-60 rounded-full shadow-[0_3px_10px_rgb(0,0,0,0.2)]"
          />
          <h2 className="text-[25px] text-[#554C31]">299.-</h2>
          <h3 className="text-[20px] text-[#554C31] font-light">
            แท็กบันทึกข้อมูลสัตว์เลี้ยง | Tail Up Tag
          </h3>
          <div className="flex gap-10 border border-black py-2 rounded-2xl">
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
          <button className="text-[#FFFFFF] cursor-pointer border border-[#918255] bg-[#918255] px-4 py-2 rounded-4xl text-xl left-35 bottom-50">
            ซื้อเลย
          </button>
        </div>
      </div>
    </div>
  );
}
export default Home;
