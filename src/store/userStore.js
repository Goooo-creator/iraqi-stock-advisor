import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useUserStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      token: null,
      loading: false,
      error: null,

      // تسجيل دخول المستخدم
      login: (userData, token) => {
        set({
          user: userData,
          isAuthenticated: true,
          token: token,
          error: null,
          loading: false
        });
      },

      // تسجيل خروج المستخدم
      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          token: null,
          error: null
        });
      },

      // تحديث بيانات المستخدم
      updateUser: (userData) => {
        set({
          user: { ...get().user, ...userData }
        });
      },

      // تعيين حالة التحميل
      setLoading: (loading) => {
        set({ loading });
      },

      // تعيين الخطأ
      setError: (error) => {
        set({ error });
      },

      // التحقق من حالة المصادقة
      isLoggedIn: () => get().isAuthenticated,

      // الحصول على المستخدم
      getUser: () => get().user,

      // الحصول على التوكن
      getToken: () => get().token
    }),
    {
      name: 'user-storage' // اسم التخزين المحلي
    }
  )
);
