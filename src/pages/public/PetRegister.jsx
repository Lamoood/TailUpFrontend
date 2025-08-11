function PetRegister() {
  return (
    <div className="h-136 bg-gradient-to-t from-[#f2d98d] to-[#FFFFFF] flex items-center justify-center">
      <div className="bg-white relative w-100 h-80 translate-y-[50px] flex flex-col items-center justify-center p-5 rounded-3xl">
        <img src="/pets.png" alt="pets" className="absolute bottom-56"/>
        <div className="flex flex-col gap-5">
        <h1 className="text-3xl">ลงทะเบียน Tail Up Tag</h1>
        <form className="flex flex-col gap-5">
        <input type="text" className="bg-[#FBF3DC] rounded-2xl px-4 py-1" placeholder="ID"/>
        <button type="submit" className="bg-[#918255] text-white px-2 py-1 rounded-2xl cursor-pointer">ตกลง</button>
        </form>
        </div>
      </div>
    </div>
  );
}
export default PetRegister;
