# 📋 Midtrans Setup Guide - popbayar

## 🚀 Langkah 1: Registrasi Akun Midtrans

### **A. Registrasi Sandbox (Gratis untuk Testing)**

1. **Buka Browser**: https://dashboard.sandbox.midtrans.com/register
2. **Isi Form Registrasi**:
   ```
   Email: email@domainanda.com
   Password: Minimal 8 karakter (contoh: Popbayar123)
   Full Name: Nama Lengkap Anda
   Phone: +6281234567890
   Company: popbayar
   ```
3. **Klik "Sign Up"**
4. **Verifikasi Email** (cek inbox/spam)
5. **Login**: https://dashboard.sandbox.midtrans.com/

### **B. Upgrade ke Production (Untuk Real Transaction)**

1. **Login ke Dashboard**: https://dashboard.sandbox.midtrans.com/
2. **Klik "Go to Production"**
3. **Lengkapi KYC**:
   - Upload KTP/SIM/Paspor
   - Upload NPWP (jika perusahaan)
   - Isi data rekening bank
   - Verifikasi email & nomor HP
4. **Tunggu Approval** (1-3 hari kerja)

## 🔑 Langkah 2: Dapatkan API Keys

### **Sandbox Keys (Testing)**
1. **Login**: https://dashboard.sandbox.midtrans.com/
2. **Menu**: Settings → Access Keys
3. **Copy Keys**:
   ```
   Server Key: SB-Mid-server-XXXXXXXXXXXXXXXXXXXX
   Client Key: SB-Mid-client-XXXXXXXXXXXXXXXXXXXX
   ```

### **Production Keys (Live)**
1. **Login**: https://dashboard.midtrans.com/
2. **Menu**: Settings → Access Keys  
3. **Copy Keys**:
   ```
   Server Key: Mid-server-XXXXXXXXXXXXXXXXXXXX
   Client Key: Mid-client-XXXXXXXXXXXXXXXXXXXX
   ```

## ⚙️ Langkah 3: Setup di popbayar

### **Edit File .env**
```bash
# Buka file .env di project root
nano .env
```

### **Ganti dengan Keys Anda**:
```env
DATABASE_URL=file:/home/z/my-project/db/custom.db

# Midtrans Configuration
MIDTRANS_SERVER_KEY=SB-Mid-server-GANTI_DENGAN_SERVER_KEY_ANDA
MIDTRANS_CLIENT_KEY=SB-Mid-client-GANTI_DENGAN_CLIENT_KEY_ANDA
MIDTRANS_PRODUCTION=false
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-GANTI_DENGAN_CLIENT_KEY_ANDA
```

### **Contoh Real Keys**:
```env
MIDTRANS_SERVER_KEY=SB-Mid-server-SB3y0v468231ABCdef
MIDTRANS_CLIENT_KEY=SB-Mid-client-SB3y0v468231ABCdef
MIDTRANS_PRODUCTION=false
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-SB3y0v468231ABCdef
```

## 🧪 Langkah 4: Testing Payment

### **Test Transaksi Sandbox**
1. **Start Development Server**:
   ```bash
   npm run dev
   ```

2. **Buka Website**: http://localhost:3000

3. **Test Flow**:
   - Pilih game → "Top Up Sekarang"
   - Isi data player → "Lanjut ke Pembayaran"
   - Pilih metode pembayaran
   - Gunakan **test cards**:

### **Test Cards untuk Sandbox**:
```
Visa Success: 4811111111111114
Mastercard Success: 5111111111111116
CVV: 123
Expiry: 12/25
```

### **Test E-Wallet Sandbox**:
- **GoPay**: Klik "Pay" → auto success
- **ShopeePay**: Klik "Pay" → auto success
- **QRIS**: Scan QR dengan HP → auto success

## 🌐 Langkah 5: Production Deployment

### **Switch ke Production**:
```env
# Ganti di .env
MIDTRANS_PRODUCTION=true
MIDTRANS_SERVER_KEY=Mid-server-PRODUCTION_KEY_ANDA
MIDTRANS_CLIENT_KEY=Mid-client-PRODUCTION_KEY_ANDA
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=Mid-client-PRODUCTION_KEY_ANDA
```

### **Update Callback URLs** di Midtrans Dashboard:
```
Finish URL: https://domainanda.com/payment/success
Error URL: https://domainanda.com/payment/failed
Pending URL: https://domainanda.com/payment/pending
```

## 📱 Langkah 6: Mobile Banking Test

### **Test Virtual Account Sandbox**:
1. **BCA VA**: 1234567890 (auto approve)
2. **BNI VA**: 1234567890 (auto approve)  
3. **BRI VA**: 1234567890 (auto approve)

### **Test Minimarket Sandbox**:
- **Indomaret**: Klik "Pay" → auto approve
- **Alfamart**: Klik "Pay" → auto approve

## 🔍 Langkah 7: Monitoring & Debugging

### **Cek Transaction Status**:
1. **Dashboard**: https://dashboard.sandbox.midtrans.com/
2. **Menu**: Transactions → Transaction History
3. **Filter**: Order ID, Date, Status

### **Debug Common Issues**:
```bash
# Cek console browser untuk error
F12 → Console Tab

# Cek network requests
F12 → Network Tab

# Cek server logs
tail -f dev.log
```

## 💰 Biaya Midtrans

### **Sandbox**: GRATIS
### **Production**:
- **E-Wallet**: 1.5% - 2%
- **Virtual Account**: Rp 4,000
- **Credit Card**: 2.5% + Rp 1,000
- **Minimarket**: Rp 2,500 - Rp 5,000

## 📞 Support Midtrans

### **Contact Support**:
- **Email**: support@midtrans.com
- **WhatsApp**: +62 811-1500-348
- **Phone**: (021) 5369-5848
- **Live Chat**: Available di dashboard

### **Documentation**:
- **API Docs**: https://api-docs.midtrans.com/
- **Snap Docs**: https://snap-docs.midtrans.com/
- **Guides**: https://midtrans.com/docs/

---

## ⚠️ Important Notes

1. **Jangan bagikan Server Key** ke siapapun
2. **Gunakan Sandbox** untuk testing sebelum production
3. **Simpan API Keys** di environment variables
4. **Monitor transactions** secara berkala
5. **Update callback URLs** saat ganti domain

## 🎯 Quick Start Checklist

- [ ] Registrasi akun Midtrans Sandbox
- [ ] Dapatkan Server & Client Keys
- [ ] Update file .env dengan keys
- [ ] Test payment flow di localhost
- [ ] Cek transaction di dashboard
- [ ] Setup production account (jika ready)
- [ ] Update production keys
- [ ] Deploy ke production server

**Selamat! Website popbayar Anda siap menerima pembayaran!** 🎮💳✨