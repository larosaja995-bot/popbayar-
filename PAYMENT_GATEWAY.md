# Payment Gateway Integration - popbayar

## 🚀 Payment Gateway Features

Website popbayar telah terintegrasi dengan **Midtrans** sebagai payment gateway utama untuk memproses transaksi pembelian game top-up.

## 💳 Metode Pembayaran yang Tersedia

### 1. **E-Wallet (Instant)**
- **GoPay** - Proses instan
- **ShopeePay** - Proses instan
- **QRIS** - Universal QR code untuk semua e-wallet

### 2. **Virtual Account (5-10 menit)**
- **BCA Virtual Account**
- **BNI Virtual Account**
- **BRI Virtual Account**
- **Permata Virtual Account**
- **CIMB Niaga Virtual Account**

### 3. **Over the Counter (1-2 jam)**
- **Indomaret** - Bayar di gerai Indomaret
- **Alfamart** - Bayar di gerai Alfamart

### 4. **Kartu Kredit/Debit**
- **Visa, Mastercard, JCB** - Proses instan

## 🔧 Setup Configuration

### Environment Variables
```env
# Midtrans Configuration
MIDTRANS_SERVER_KEY=SB-Mid-server-YOUR_SERVER_KEY
MIDTRANS_CLIENT_KEY=SB-Mid-client-YOUR_CLIENT_KEY
MIDTRANS_PRODUCTION=false
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-YOUR_CLIENT_KEY
```

### Production Setup
1. Ganti `MIDTRANS_PRODUCTION=true` untuk environment production
2. Gunakan production keys dari Midtrans dashboard
3. Update callback URLs di Midtrans dashboard

## 📱 Alur Pembayaran

### 1. **Checkout Flow**
```
Pilih Product → Checkout Form → Data Player → Payment Method → Midtrans → Payment Result
```

### 2. **Payment Status**
- **Pending** - Menunggu pembayaran
- **Success** - Pembayaran berhasil, item dikirim
- **Failed** - Pembayaran gagal, bisa coba lagi
- **Expired** - Pembayaran kadaluarsa

## 🛠️ API Endpoints

### 1. **Create Transaction**
```
POST /api/payment/create-transaction
{
  "productId": "product_id",
  "quantity": 1,
  "playerData": {
    "playerId": "12345678",
    "server": "1234",
    "email": "user@example.com",
    "phone": "+628123456789"
  }
}
```

### 2. **Create Payment**
```
POST /api/payment/create-payment
{
  "transactionId": "transaction_id"
}
```

### 3. **Check Payment Status**
```
POST /api/payment/status
{
  "transactionId": "transaction_id"
}
```

## 🎯 Pages

### 1. **Checkout Page** (`/checkout`)
- Form data pembayaran
- Validasi input
- Ringkasan pesanan
- Integrasi Midtrans

### 2. **Payment Success** (`/payment/success`)
- Konfirmasi pembayaran berhasil
- Detail transaksi
- Download invoice
- Share functionality

### 3. **Payment Failed** (`/payment/failed`)
- Informasi kegagalan
- Alasan kegagalan
- Retry payment option

### 4. **Payment Pending** (`/payment/pending`)
- Instruksi pembayaran
- Virtual account details
- Countdown timer
- Status check

## 🔒 Security Features

### 1. **Data Validation**
- Server-side validation
- Input sanitization
- SQL injection prevention

### 2. **Payment Security**
- Midtrans signature verification
- HTTPS encryption
- Secure token handling

### 3. **Fraud Detection**
- Midtrans fraud detection
- Transaction monitoring
- Suspicious activity alerts

## 📊 Database Schema

### Transaction Table
```sql
- id, invoiceNumber, userId, productId
- quantity, totalPrice, status, paymentMethod
- paymentToken, paymentUrl, paymentId
- playerData, expiryTime, createdAt, updatedAt
```

### Payment Table
```sql
- id, transactionId, paymentType, paymentChannel
- amount, fee, tax, currency, status
- fraudStatus, approvalCode, bank, vaNumber
- settlementTime, rawResponse, createdAt, updatedAt
```

## 🎨 UI Components

### 1. **PaymentForm Component**
- Form validation
- Dynamic fields based on game
- Real-time error handling
- Loading states

### 2. **PaymentMethods Component**
- Visual payment method selection
- Popular method badges
- Fee information
- Tips and guidance

### 3. **MidtransSnap Component**
- Midtrans Snap integration
- Callback handling
- Error management

## 🚀 Deployment

### 1. **Environment Setup**
```bash
# Install dependencies
npm install midtrans-client

# Setup environment variables
cp .env.example .env
# Edit .env with your Midtrans keys
```

### 2. **Database Migration**
```bash
npm run db:push
```

### 3. **Seed Data**
```bash
npx tsx seed.ts
```

## 📞 Support

### Customer Support
- **Email**: support@popbayar.com
- **WhatsApp**: +62 812-3456-7890
- **Hours**: 24/7

### Technical Support
- **Documentation**: Available in this README
- **API Reference**: Check API endpoints
- **Issues**: Report via GitHub issues

## 🔮 Future Enhancements

### 1. **Additional Payment Methods**
- DANA
- OVO
- LinkAja
- Sakuku

### 2. **Advanced Features**
- Subscription payments
- Recurring billing
- Multi-currency support
- Advanced analytics

### 3. **User Experience**
- One-click payments
- Saved payment methods
- Payment history
- Refund management

---

**Note**: Pastikan untuk mengganti Midtrans keys dengan production keys saat deploy ke production environment.