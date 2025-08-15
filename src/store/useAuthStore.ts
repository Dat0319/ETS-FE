import { ActionName } from "@/constants/actionName";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  avatar?: string;
  phone?: string;
  authority: string[];
}
interface PageConfig {
  title: string;
  layout: string;
  hasBack?: boolean;
  pathName: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  pageConfig: PageConfig | null;

  login: (
    email: string,
    password: string,
    callback?: () => void,
  ) => Promise<void>;
  logout: () => void;
  setUser: (user: User, token: string) => void;
  setPageConfig: (page: PageConfig | null) => void;
  setError: (error: string | null) => void;
  setLoading: (isLoading: boolean) => void;
}

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      pageConfig: {
        layout: "blank",
        title: "Dashboard",
        pathName: "/",
      },

      login: async (email: string, password: string, callback?: () => void) => {
        try {
          set({ isLoading: true, error: null });

          // TODO: Replace with your actual API call
          const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password }),
          });

          if (!res.ok) {
            throw new Error("Invalid credentials");
          }

          const data = await res.json();
          set({
            user: data.user,
            token: data.token,
            isAuthenticated: true,
            isLoading: false,
          });

          callback?.();
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : "An error occurred",
            isLoading: false,
          });
        }
      },

      setUser: (user: User, token: string) => {
        set({
          user: user,
          token: token,
          isAuthenticated: !!user && !!token,
          error: null,
        });
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          error: null,
        });
      },

      setPageConfig: (page: PageConfig | null) => {
        set({ pageConfig: page });
      },
      setError: (error: string | null) => {
        set({ error });
      },

      setLoading: (isLoading: boolean) => {
        set({ isLoading });
      },
    }),
    {
      name: "auth-storage",
      partialize: (state: AuthState) => ({
        // user: state.user,
        // token: state.token,
        // isAuthenticated: state.isAuthenticated,
        user: {
          id: "123",
          email: "test@example.com" + state.user?.email,
          name: "Test User",
          role: "user",
          authority: [
            ActionName.QLCauHinh,
            ActionName.QLPhanQuyen,
            ActionName.QLThongBao,
            ActionName.QLUser,
            ActionName.QLCongNo,
            ActionName.QLCongNoChiTiet,
            ActionName.ChiNganSach,
            ActionName.ChiQLHDChuyenMon,
            ActionName.ChiQLHDTHUTUC,
            ActionName.ChiHSThanhToan,
            ActionName.ChiKeHoacChi,
            ActionName.ChiDuyetChitgd,
            ActionName.ChiCapNhatKetoan,
            ActionName.ThuNganSach,
            ActionName.ThuTrienKhai,
            ActionName.ThuHSThanhToan,
            ActionName.ThuQLThuTienKT,
            ActionName.ThuQLThuTienTTVH,
            ActionName.ThuCapNhatKT,
            ActionName.BaoCaoDongTien,
          ],
        },
        token: "state.token",
        isAuthenticated: true,
      }),
    },
  ) as any,
);

export default useAuthStore;
