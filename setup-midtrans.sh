# Script untuk setup Midtrans otomatis
# Simpan sebagai setup-midtrans.sh dan jalankan dengan: bash setup-midtrans.sh

echo "🚀 MIDTRANS SETUP HELPER - popbayar"
echo "=================================="
echo ""

echo "📋 STEP 1: REGISTRASI"
echo "Buka browser dan kunjungi:"
echo "https://dashboard.sandbox.midtrans.com/register"
echo ""
echo "Isi data berikut:"
echo "Email: admin@popbayar.com"
echo "Password: Popbayar123"
echo "Full Name: Admin Popbayar"
echo "Phone: +6281234567890"
echo "Company: popbayar"
echo ""
echo "Setelah registrasi, cek email untuk verifikasi!"
echo ""

echo "🔑 STEP 2: DAPATKAN API KEYS"
echo "Login ke: https://dashboard.sandbox.midtrans.com/"
echo "Menu: Settings → Access Keys"
echo "Copy Server Key dan Client Key"
echo ""

echo "⚙️ STEP 3: UPDATE .ENV FILE"
echo "Edit file .env dan ganti dengan keys Anda:"
echo ""

# Baca file .env saat ini
if [ -f ".env" ]; then
    echo "File .env saat ini:"
    cat .env
    echo ""
    echo "Ganti bagian ini:"
    echo "MIDTRANS_SERVER_KEY=SB-Mid-server-GANTI_DENGAN_SERVER_KEY_ANDA"
    echo "MIDTRANS_CLIENT_KEY=SB-Mid-client-GANTI_DENGAN_CLIENT_KEY_ANDA"
    echo "NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-GANTI_DENGAN_CLIENT_KEY_ANDA"
else
    echo "File .env tidak ditemukan!"
    echo "Buat file .env dengan isi:"
    echo "DATABASE_URL=file:/home/z/my-project/db/custom.db"
    echo "MIDTRANS_SERVER_KEY=SB-Mid-server-GANTI_DENGAN_SERVER_KEY_ANDA"
    echo "MIDTRANS_CLIENT_KEY=SB-Mid-client-GANTI_DENGAN_CLIENT_KEY_ANDA"
    echo "MIDTRANS_PRODUCTION=false"
    echo "NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-GANTI_DENGAN_CLIENT_KEY_ANDA"
fi

echo ""
echo "🧪 STEP 4: TESTING"
echo "Jalankan: npm run dev"
echo "Buka: http://localhost:3000"
echo "Test payment dengan test card: 4811111111114"
echo ""

echo "✅ SETUP SELESAI!"
echo "Website popbayar Anda siap menerima pembayaran!"