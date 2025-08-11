import { useState } from "react";
import useUserStore from "../../stores/userStore.js";
import { useNavigate } from "react-router";

const initialInput = { username: "", password: "", confirmpassword: "" };

function Register() {
  const [input, setInput] = useState(initialInput);
  const register = useUserStore((state) => state.register);
    const navigate = useNavigate();


  function hdlChange(e) {
    console.log(e.target.value);
    setInput((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function hdlRegister(e) {
   try {
     e.preventDefault();
    await register(input);
    setInput(initialInput)
    navigate("/login")
   } catch (error) {
    setInput(initialInput)
    console.log(error, 'errorrrrrrrrrrrrrrr')
    alert(error.response.data.message)
   }
  }

  return (
    <div className="h-dvh bg-gradient-to-t from-[#f2d98d] to-[#FFFFFF] flex items-center justify-center">
      <div className="bg-white w-100 h-80 translate-y-[-150px] flex flex-col items-center justify-center p-5 rounded-3xl">
        <h1 className="text-2xl">Register</h1>

        <form onSubmit={hdlRegister} className="flex flex-col items-center justify-center p-5 gap-5">
          <input
            type="text"
            onChange={hdlChange}
            placeholder="Username"
            name="username"
            value={input.username}
            className="bg-[#FBF3DC] rounded-3xl px-5 py-1"
          />
          <input
            type="password"
            onChange={hdlChange}
            placeholder="Password"
            name="password"
            value={input.password}
            className="bg-[#FBF3DC] rounded-3xl px-5 py-1"
          />
          <input
            type="password"
            onChange={hdlChange}
            placeholder="Confirm password"
            value={input.confirmpassword}
            name="confirmpassword"
            className="bg-[#FBF3DC] rounded-3xl px-5 py-1"
          />
          <button type="submit" className="bg-[#918255] text-white w-full px-2 py-1 rounded-2xl cursor-pointer">
            ลงทะเบียน
          </button>
        </form>
        <div className="flex gap-10 text-sm"></div>
      </div>
    </div>
  );
}
export default Register;
