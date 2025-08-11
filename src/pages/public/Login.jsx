import { useState } from "react";
import { Link, useNavigate } from "react-router";
import useUserStore from "../../stores/userStore.js";

const initialInput = { username: "", password: "" };

function Login() {
  const [input, setInput] = useState(initialInput);
  const login = useUserStore((state) => state.login);
  const user = useUserStore((state) => state.user);
  const navigate = useNavigate();

  function hdlChange(e) {
    setInput((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function hdlLogin(e) {
    e.preventDefault();
    const res = await login(input);
    navigate("/");
  }

  console.log(user);

  return (
    <div className="h-dvh bg-gradient-to-t from-[#f2d98d] to-[#FFFFFF] flex items-center justify-center">
      <div className="bg-white w-[400px] h-auto translate-y-[-150px] flex flex-col items-center justify-center p-5 rounded-3xl gap-5">
        <h1 className="text-2xl">Login</h1>
        <form onSubmit={hdlLogin} className="flex flex-col gap-3">
          <input
            onChange={hdlChange}
            name="username"
            value={input.username}
            type="text"
            placeholder="Username"
            className="bg-[#FBF3DC] rounded-3xl px-5 py-1"
          />
          <input
            onChange={hdlChange}
            name="password"
            value={input.password}
            type="password"
            placeholder="Password"
            className="bg-[#FBF3DC] rounded-3xl px-5 py-1"
          />
          <button
            type="submit"
            className="bg-[#918255] text-white px-2 py-1 rounded-2xl cursor-pointer"
          >
            เข้าสู่ระบบ
          </button>
        </form>
        <div className="flex gap-10 text-sm">
          <Link to="/register" className="cursor-pointer">
            สมัครสมาชิก
          </Link>
          <Link to="/forgotpassword" className="cursor-pointer">
            ลืมรหัสผ่าน
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
