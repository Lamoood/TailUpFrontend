import { Link } from "react-router"
import { ShoppingCart, User } from 'lucide-react'


function MainNav() {
  return (
   <div>
            <div className="bg-[#554C31] h-7"></div>
            <div className="bg-white h-20 flex justify-center items-center gap-8">
                <Link to="/" className="text-[#B6A36A]">หน้าแรก</Link>
                <Link to="/petregister" className="text-[#B6A36A]">ลงทะเบียนสัตว์เลี้ยง</Link>
                <Link to="/lostandfound" className="text-[#B6A36A]">พบสัตว์หลง</Link>
                <Link to="/" className=""><img src="/TailUpLogo.png" alt="Logo" className="h-15"/></Link>
                <Link to="/products" className="text-[#B6A36A]">สินค้าของเรา</Link>
                <Link to="/about" className="text-[#B6A36A]">เกี่ยวกับเรา</Link>
                <Link to="/cart" className="text-[#B6A36A]"><ShoppingCart /></Link>
                <Link to="/login" className="text-[#B6A36A]"><User /></Link>
            </div>
    </div>
  )
}
export default MainNav