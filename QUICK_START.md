# 🚀 QUICK REGISTRATION CHECKLIST - Midtrans

## 📱 **LINK YANG DIBUTUHKAN:**

### **1. Registrasi Sandbox**
🔗 **Direct Link**: https://dashboard.sandbox.midtrans.com/register

### **2. Login Setelah Registrasi**  
🔗 **Sandbox Dashboard**: https://dashboard.sandbox.midtrans.com/
🔗 **Production Dashboard**: https://dashboard.midtrans.com/ (setelah KYC)

## 📋 **DATA REGISTRASI CONTOH:**

```
┌─ INFO REGISTRASI ─────────────────────┐
│                                      │
│ Email: admin@popbayar.com            │
│ Password: Popbayar123                │
│ Full Name: Admin Popbayar            │
│ Phone: +6281234567890              │
│ Company: popbayar                   │
│                                      │
└───────────────────────────────────────┘
```

## 🔑 **SETUP LANGSUNG:**

### **Step 1 - Buka Link Registrasi**
Klik: https://dashboard.sandbox.midtrans.com/register

### **Step 2 - Isi Form**
Copy paste data di atas ke form registrasi

### **Step 3 - Verifikasi Email**
1. Cek inbox (termasuk spam)
2. Klik link dari Midtrans
3. Akan redirect ke dashboard

### **Step 4 - Dapatkan API Keys**
1. Login: https://dashboard.sandbox.midtrans.com/
2. Menu: Settings → Access Keys
3. Copy Server Key & Client Key

### **Step 5 - Update .env**
Edit file `.env` dan ganti:
```env
MIDTRANS_SERVER_KEY=SB-Mid-server-PASTE_SERVER_KEY_DISINI
MIDTRANS_CLIENT_KEY=SB-Mid-client-PASTE_CLIENT_KEY_DISINI
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-PASTE_CLIENT_KEY_DISINI
```

## 🧪 **TEST PAYMENT:**

### **Test Card (Sandbox)**
```
Card Number: 4811111111114
CVV: 123
Expiry: 12/25
Name: Test User
```

### **Test Flow**
1. `npm run dev`
2. Buka http://localhost:3000
3. Pilih game → Top Up
4. Isi data → Pilih payment
5. Gunakan test card → Success!

## 📞 **JIKADA KENDALA:**

### **Email Tidak Masuk?**
- Cek folder Spam/Promotions
- Tambah noreply@midtrans.com ke contacts

### **Login Gagal?**
- Pastikan email sudah verified
- Reset password: "Forgot Password"

### **API Keys Tidak Muncul?**
- Pastikan sudah login
- Menu: Settings (ikon gear) → Access Keys

---

## ⚡ **QUICK START:**

1. 📂 **Buka**: https://dashboard.sandbox.midtrans.com/register
2. 📝 **Isi**: Data registrasi di atas
3. 📧 **Verify**: Cek email & klik link
4. 🔑 **Copy**: Server Key & Client Key
5. ⚙️ **Update**: File .env dengan keys
6. 🧪 **Test**: Jalankan website & coba payment

**🎉 SELAMAT! Website popbayar Anda siap menerima pembayaran!**