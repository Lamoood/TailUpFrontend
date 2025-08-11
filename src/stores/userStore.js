import axios from "axios";
import { create } from "zustand";

const useUserStore = create((set) => ({
  user: null,
  register: async (input) => {
    try {
      const response = await axios.post(
        "http://localhost:1997/register",
        input
      );
      // console.log(response.data.message)
      alert(response.data.message);
    } catch (error) {
      throw error
    }
  },
  

  login: async (input) => {
    const response = await axios.post("http://localhost:1997/login", input);
    console.log(response.data.message);
    set({ user: response.data.user });
  },
}));

export default useUserStore;
