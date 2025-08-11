import { useState } from "react";

function Cart() {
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
    <div className="h-dvh bg-gradient-to-t from-[#f2d98d] to-[#FFFFFF] flex items-center justify-center gap-20">
      <div className="bg-white w-1/3 h-1/2">
        <h1 className="text-3xl p-10">ตะกร้าสินค้า</h1>
        <div className="flex gap-5">
          <div>
            <img src="/TailUpTag.png" alt="TailUpTag" className="w-50 pl-5" />
          </div>
          <div className="flex flex-col gap-3">
          <p className="p-3">Tail Up Tag - แท็กบันทึกข้อมูลสัตว์เลี้ยง</p>
          <div className="flex gap-3 w-30 justify-center border border-black rounded-2xl">
            <button
              onClick={hdlClickMinus}
              className="text-xl px-3 cursor-pointer"
            >
              -
            </button>
            <p className="text-xl">{count}</p>
            <button
              onClick={hdlClickPlus}
              className="text-xl px-3 cursor-pointer"
            >
              +
            </button>
            
          </div>
          <p className="text-xl">{count*299}</p>
          </div>
        </div>
      </div>
      <div className="bg-white w-1/3 h-1/2 relative">
      <div className="flex flex-col">
      <div className="flex justify-around p-10 pt-20">
        <p className="text-xl">รวมทั้งหมด</p>
        <p className="text-xl">{count * 299}</p>
        <p className="text-xl">บาท</p>
        </div>
      <button className="border border-black mx-20 cursor-pointer">ชำระเงิน</button>
      </div>
        <div className="absolute -bottom-10">
          <img src="/pets3.png" alt="dogs" />
        </div>
      </div>
    </div>
  );
}
export default Cart;
