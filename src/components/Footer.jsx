// src/components/Footer.js (ตัวอย่างการวางไฟล์)

import React from 'react';

function Footer() {
  return (
    <footer className="bg-[#f2d98d] text-[#554C31] py-10 px-4 sm:px-8">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        
        {/* ซ้าย */}
        <div>
          <h3 className="text-2xl font-bold mb-2">Tail Up</h3>
          <p className="font-light">
          เพื่อนคนแรกของคนรักสัตว์
          </p>
        </div>

        {/* กลาง */}
        <div>
          <h3 className="text-xl font-semibold mb-2">เมนู</h3>
          <ul className="space-y-2 font-light">
            <li><a href="/" className="hover:underline">หน้าแรก</a></li>
            <li><a href="/petregister" className="hover:underline">ลงทะเบียนสัตว์เลี้ยง</a></li>
            <li><a href="/lostandfound" className="hover:underline">พบสัตว์หลง</a></li>
            <li><a href="/products" className="hover:underline">สินค้าของเรา</a></li>
            <li><a href="/about" className="hover:underline">เกี่ยวกับเรา</a></li>
          </ul>
        </div>

        {/* ส่วนที่ 3: ช่องทางติดต่อ */}
        <div>
          <h3 className="text-xl font-semibold mb-2">ติดตามเรา</h3>
          {/* คุณสามารถใส่ไอคอนโซเชียลมีเดียตรงนี้ได้ */}
          <div className="flex justify-center md:justify-start space-x-4 mt-2 mb-4">
            <a href="https://www.facebook.com/tailup.friends" aria-label="Facebook" className="hover:opacity-75">Facebook</a>
          </div>
          <div className="font-light">
            <p><strong>Email:</strong> tailup.pet@gmail.com</p>
            <p><strong>Tel:</strong> 092-8565892</p>
          </div>
        </div>
      </div>

      {/* ส่วนลิขสิทธิ์ */}
      <div className="text-center text-sm font-light mt-10 border-t border-[#918255] pt-5">
        <p>&copy; {new Date().getFullYear()} Tail Up. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;