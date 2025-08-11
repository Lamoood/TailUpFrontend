function Petinfo() {

  
  
  return (
    <div>
      <div></div>

      <form className="flex flex-col gap-2 items-center">
        <div className="flex gap-2 items-center">
          <label>ชื่อน้อง</label>
          <input className="bg-[#FBF3DC] rounded-3xl px-5 py-1" />
        </div>

        <div className="flex gap-1">
          <div className="flex gap-1">
            <input type="checkbox" className="accent-[#FBF3DC]" />
            <label>มีเจ้าของ</label>
          </div>
          <div className="flex gap-1">
            <input type="checkbox" className="accent-[#FBF3DC]" />
            <label>ไม่มีเจ้าของ</label>
          </div>
        </div>

        <div className="flex gap-1">
          <div className="flex gap-1">
            <input type="checkbox" className="accent-[#FBF3DC]" />
            <label>ทำหมันแล้ว</label>
          </div>
          <div className="flex gap-1">
            <input type="checkbox" className="accent-[#FBF3DC]" />
            <label>ยังไม่ทำหมัน</label>
          </div>
        </div>

        <div className="flex gap-2 items-center">
          <label>วันเกิด</label>
          <input className="bg-[#FBF3DC] rounded-3xl px-5 py-1" />
        </div>

        <div className="flex gap-2 items-center">
          <label>โรคประจำตัว</label>
          <input className="bg-[#FBF3DC] rounded-3xl px-5 py-1" />
        </div>

        <div className="flex gap-2 items-center">
          <label>ชื่อเจ้าของ</label>
          <input className="bg-[#FBF3DC] rounded-3xl px-5 py-1" />
        </div>

        <div className="flex gap-2 items-center">
          <label>เบอร์ติดต่อ</label>
          <input className="bg-[#FBF3DC] rounded-3xl px-5 py-1" />
        </div>

        <div className="flex gap-2 items-center">
          <label>อื่น ๆ</label>
          <input className="bg-[#FBF3DC] rounded-3xl px-5 py-1" />
        </div>
        <button
          type="submit"
          className="bg-[#918255] text-white px-2 py-1 rounded-2xl cursor-pointer"
        >
          แก้ไข
        </button>
      </form>
    </div>
  );
}
export default Petinfo;
