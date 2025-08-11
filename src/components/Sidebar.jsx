import { Link } from "react-router";

function Sidebar() {
  return (
    <div className="flex flex-col h-screen w-1/8 items-center pt-5">
      <img src="/TailUpLogo.png" className="w-35 mb-4" />
      <div className="flex flex-col items-start gap-1">
        <button className="cursor-pointer hover:text-[#B6A36A]">สินค้า</button>
        <button className="cursor-pointer hover:text-[#B6A36A]">คำสั่งซื้อ</button>
        <button className="cursor-pointer hover:text-[#B6A36A]">แท็กบันทึกข้อมูล</button>
      </div>
    </div>
  );
}

export default Sidebar;
