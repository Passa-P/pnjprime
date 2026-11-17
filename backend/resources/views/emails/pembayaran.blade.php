<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Notifikasi Pembayaran Layanan</title>
    <style>
        body {
            font-family: 'Segoe UI', Helvetica, Arial, sans-serif;
            background-color: #f3f4f6;
            margin: 0;
            padding: 20px;
            color: #1f2937;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        .header {
            background: linear-gradient(135deg, #0F9D96 0%, #0c7c77 100%);
            color: #ffffff;
            padding: 28px 24px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 22px;
            font-weight: 700;
        }
        .header p {
            margin: 6px 0 0 0;
            font-size: 14px;
            opacity: 0.9;
        }
        .content {
            padding: 28px 24px;
        }
        .status-badge {
            display: inline-block;
            padding: 6px 16px;
            border-radius: 20px;
            font-size: 13px;
            font-weight: 700;
            margin-bottom: 20px;
        }
        .status-success {
            background-color: #dcfce7;
            color: #15803d;
        }
        .status-pending {
            background-color: #fef9c3;
            color: #a16207;
        }
        .status-danger {
            background-color: #fee2e2;
            color: #b91c1c;
        }
        .amount-card {
            background: linear-gradient(135deg, #f0fdfa 0%, #e6fffa 100%);
            border: 1px solid #99f6e4;
            border-radius: 10px;
            padding: 20px;
            text-align: center;
            margin-bottom: 24px;
        }
        .amount-title {
            font-size: 13px;
            color: #0f766e;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .amount-value {
            font-size: 26px;
            font-weight: 800;
            color: #0F9D96;
            margin-top: 4px;
        }
        .info-card {
            background-color: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 16px;
            margin-bottom: 24px;
        }
        .info-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;
            font-size: 13px;
        }
        .info-row:last-child {
            margin-bottom: 0;
        }
        .info-label {
            color: #64748b;
            font-weight: 500;
        }
        .info-value {
            color: #0f172a;
            font-weight: 600;
            text-align: right;
        }
        .btn-wrapper {
            text-align: center;
            margin: 28px 0 16px 0;
        }
        .btn {
            display: inline-block;
            background-color: #0F9D96;
            color: #ffffff !important;
            text-decoration: none;
            padding: 12px 28px;
            border-radius: 6px;
            font-weight: 600;
            font-size: 14px;
        }
        .footer {
            background-color: #f8fafc;
            border-top: 1px solid #e2e8f0;
            padding: 20px;
            text-align: center;
            font-size: 12px;
            color: #94a3b8;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>PNJ PRIME</h1>
            <p>{{ $isForAdmin ? 'Pemberitahuan Konfirmasi Pembayaran Baru Masuk' : 'Tanda Terima & Status Pembayaran Layanan' }}</p>
        </div>

        <div class="content">
            @php
                $statusClass = 'status-pending';
                $statusUpper = strtoupper($pembayaran->status_verifikasi ?? '');
                if (str_contains($statusUpper, 'LUNAS') || str_contains($statusUpper, 'DISETUJUI') || str_contains($statusUpper, 'BERHASIL')) {
                    $statusClass = 'status-success';
                } elseif (str_contains($statusUpper, 'TOLAK') || str_contains($statusUpper, 'BATAL')) {
                    $statusClass = 'status-danger';
                }
            @endphp

            <div style="text-align: center;">
                <span class="status-badge {{ $statusClass }}">
                    Status: {{ $pembayaran->status_verifikasi ?? 'Menunggu Verifikasi' }}
                </span>
            </div>

            <div class="amount-card">
                <div class="amount-title">Total Pembayaran</div>
                <div class="amount-value">Rp {{ number_format($pembayaran->jumlah_bayar, 0, ',', '.') }}</div>
            </div>

            <p style="font-size: 14px; line-height: 1.5; margin-top: 0;">
                Halo <strong>{{ $isForAdmin ? 'Tim Keuangan & Admin PNJ Prime' : ($user->nama_user ?? 'Pengguna') }}</strong>,<br>
                {{ $isForAdmin 
                    ? 'Terdapat bukti transaksi pembayaran baru yang telah dikirimkan oleh pemohon dan siap untuk diverifikasi.' 
                    : 'Terima kasih, konfirmasi pembayaran Anda telah kami terima pada sistem PNJ Prime.' }}
            </p>

            <div class="info-card">
                <div class="info-row">
                    <span class="info-label">ID Transaksi / Pembayaran:</span>
                    <span class="info-value">#PAY-{{ sprintf('%05d', $pembayaran->id_pembayaran) }}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Nomor Pengajuan Layanan:</span>
                    <span class="info-value">#REQ-{{ sprintf('%05d', $pengajuan->id_pengajuan) }}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Nama Pengguna:</span>
                    <span class="info-value">{{ $user->nama_user ?? '-' }}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Email Pengguna:</span>
                    <span class="info-value">{{ $user->email ?? '-' }}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Metode Pembayaran:</span>
                    <span class="info-value">{{ $pembayaran->metodePembayaran->nama_metode ?? $pembayaran->tipe_alur ?? 'Transfer Bank' }}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Waktu Transaksi:</span>
                    <span class="info-value">{{ \Carbon\Carbon::parse($pembayaran->tanggal_bayar ?? now())->translatedFormat('d F Y') }}</span>
                </div>
                @if(!empty($pembayaran->va_number))
                <div class="info-row">
                    <span class="info-label">Nomor Virtual Account:</span>
                    <span class="info-value" style="font-family: monospace;">{{ $pembayaran->va_number }}</span>
                </div>
                @endif
            </div>

            <div class="btn-wrapper">
                <a href="{{ url('/portal/payments') }}" class="btn">
                    {{ $isForAdmin ? 'Buka Verifikasi Pembayaran' : 'Lihat Status Pembayaran' }}
                </a>
            </div>
        </div>

        <div class="footer">
            <p style="margin: 0 0 6px 0;">Email ini dikirim secara otomatis oleh sistem <strong>PNJ Prime</strong>.</p>
            <p style="margin: 0;">Politeknik Negeri Jakarta &bull; Jl. Prof. DR. G.A. Siwabessy, Kampus UI Depok</p>
        </div>
    </div>
</body>
</html>

