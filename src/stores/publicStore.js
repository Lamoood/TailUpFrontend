import axios from "axios";
import { create } from "zustand";

const usePublicStore = create((set) => ({
  getAllProducts: [],
  loading: false,
  error: null,

  fetchProducts: async () => {
    set({ loading: true, error: null });

    try {
      const response = await axios.get("http://localhost:1997/products");
      set({ getAllProducts: response.data.products, loading: false });
    } catch (error) {
      set({ error, loading: false });
      console.error("Fetch products failed:", error);
    }
  },
}));

export default usePublicStore;
