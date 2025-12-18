import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      "app_name": "Book Store",
      "login_title": "Login",
      "login_subtitle": "Sign in to your account",
      "username": "Username",
      "password": "Password",
      "btn_login": "Log In",
      "logout_confirm": "Confirm Logout",
      "logout_msg": "Are you sure you want to log out?",
      "btn_logout": "Logout",
      "btn_cancel": "Cancel",
      "inventory": "Inventory",
      "add_book": "Add Book",
      "search_ph": "Search...",
      "filter_cat": "Category",
      "sort_newest": "Newest",
      "sort_price_low": "Price: Low-High",
      "sort_price_high": "Price: High-Low",
      "sort_name": "Name (A-Z)",
      "sort_like": "Most Liked",
      "col_cover": "Cover",
      "col_title": "Title",
      "col_author": "Author",
      "col_cat": "Category",
      "col_price": "Price",
      "col_stock": "Stock",
      "col_action": "Action",
      "stock_out": "Out of Stock",
      "stock_low": "Low",
      "stock_left": "left"
    }
  },
  th: {
    translation: {
      "app_name": "ร้านหนังสือออนไลน์",
      "login_title": "เข้าสู่ระบบ",
      "login_subtitle": "กรุณาลงชื่อเข้าใช้งาน",
      "username": "ชื่อผู้ใช้",
      "password": "รหัสผ่าน",
      "btn_login": "เข้าสู่ระบบ",
      "logout_confirm": "ยืนยันการออก",
      "logout_msg": "คุณต้องการออกจากระบบใช่หรือไม่?",
      "btn_logout": "ออกระบบ",
      "btn_cancel": "ยกเลิก",
      "inventory": "คลังสินค้า",
      "add_book": "เพิ่มหนังสือ",
      "search_ph": "ค้นหา...",
      "filter_cat": "หมวดหมู่",
      "sort_newest": "ใหม่ล่าสุด",
      "sort_price_low": "ราคา: ต่ำ-สูง",
      "sort_price_high": "ราคา: สูง-ต่ำ",
      "sort_name": "ชื่อ (ก-ฮ)",
      "sort_like": "ยอดไลค์สูงสุด",
      "col_cover": "ปก",
      "col_title": "ชื่อเรื่อง",
      "col_author": "ผู้แต่ง",
      "col_cat": "หมวดหมู่",
      "col_price": "ราคา",
      "col_stock": "สต็อก",
      "col_action": "จัดการ",
      "stock_out": "สินค้าหมด",
      "stock_low": "เหลือ",
      "stock_left": "ชิ้น"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", 
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;