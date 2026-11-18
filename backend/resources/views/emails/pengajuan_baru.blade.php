<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Notifikasi Pengajuan Peminjaman & Layanan</title>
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
            letter-spacing: 0.5px;
        }
        .header p {
            margin: 6px 0 0 0;
            font-size: 14px;
            opacity: 0.9;
        }
        .content {
            padding: 28px 24px;
        }
        .badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            background-color: #e0f2fe;
            color: #0284c7;
            margin-bottom: 16px;
        }
        .info-card {
            background-color: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 16px;
            margin-bottom: 20px;
        }
        .info-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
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
        .section-title {
            font-size: 15px;
            font-weight: 700;
            color: #1e293b;
            margin: 20px 0 10px 0;
            border-bottom: 2px solid #e2e8f0;
            padding-bottom: 6px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 16px;
            font-size: 13px;
        }
        th, td {
            padding: 10px 12px;
            text-align: left;
            border-bottom: 1px solid #e2e8f0;
        }
        th {
            background-color: #f1f5f9;
            color: #475569;
            font-weight: 600;
        }
        .total-box {
            background-color: #f0fdfa;
            border: 1px solid #99f6e4;
            border-radius: 8px;
            padding: 14px 16px;
            margin-top: 16px;
            text-align: right;
        }
        .total-label {
            font-size: 13px;
            color: #0f766e;
        }
        .total-amount {
            font-size: 18px;
            font-weight: 700;
            color: #0F9D96;
            margin-top: 2px;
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
            <p>{{ $isForAdmin ? 'Pemberitahuan Pengajuan Peminjaman / Layanan Baru' : 'Konfirmasi Pengajuan Peminjaman & Layanan' }}</p>
        </div>

        <div class="content">
            <span class="badge">Status: {{ $pengajuan->status_pengajuan ?? 'Menunggu Verifikasi' }}</span>

            <p style="font-size: 14px; line-height: 1.5; margin-top: 0;">
                Halo <strong>{{ $isForAdmin ? 'Tim Pengelola PNJ Prime' : ($user->nama_user ?? 'Pengguna') }}</strong>,<br>
                {{ $isForAdmin 
                    ? 'Ada pengajuan peminjaman/layanan baru yang masuk ke sistem dan memerlukan peninjauan.' 
                    : 'Pengajuan peminjaman/layanan Anda telah berhasil tercatat di sistem kami.' }}
            </p>

            <div class="info-card">
                <div class="info-row">
                    <span class="info-label">Nomor Pengajuan:</span>
                    <span class="info-value">#REQ-{{ sprintf('%05d', $pengajuan->id_pengajuan) }}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Tanggal Pengajuan:</span>
                    <span class="info-value">{{ \Carbon\Carbon::parse($pengajuan->tanggal_pengajuan ?? now())->translatedFormat('d F Y') }}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Nama Pemohon:</span>
                    <span class="info-value">{{ $user->nama_user ?? '-' }}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Email Pemohon:</span>
                    <span class="info-value">{{ $user->email ?? '-' }}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">No. Telepon:</span>
                    <span class="info-value">{{ $user->no_telp ?? '-' }}</span>
                </div>
                @if(!empty($user->jurusan))
                <div class="info-row">
                    <span class="info-label">Jurusan / Unit:</span>
                    <span class="info-value">{{ $user->jurusan }}</span>
                </div>
                @endif
                <div class="info-row">
                    <span class="info-label">Jenis Layanan:</span>
                    <span class="info-value">{{ ucwords(str_replace('_', ' ', $pengajuan->jenis_pengajuan ?? 'Layanan')) }}</span>
                </div>
            </div>

            <!-- Detail Ruangan / Fasilitas jika ada -->
            @if($pengajuan->detailRuangans && $pengajuan->detailRuangans->count() > 0)
                <div class="section-title">Detail Peminjaman Ruangan & Fasilitas</div>
                <table>
                    <thead>
                        <tr>
                            <th>Ruangan</th>
                            <th>Tanggal Pemakaian</th>
                            <th>Jam / Sesi</th>
                            <th>Keperluan</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($pengajuan->detailRuangans as $dr)
                        <tr>
                            <td><strong>{{ $dr->ruangan->nama_ruangan ?? 'Ruangan' }}</strong></td>
                            <td>{{ \Carbon\Carbon::parse($dr->tanggal_mulai)->format('d/m/Y') }} @if($dr->tanggal_selesai != $dr->tanggal_mulai) s/d {{ \Carbon\Carbon::parse($dr->tanggal_selesai)->format('d/m/Y') }} @endif</td>
                            <td>{{ $dr->jam_mulai ? substr($dr->jam_mulai, 0, 5) . ' - ' . substr($dr->jam_selesai, 0, 5) : 'Full Day' }}</td>
                            <td>{{ $dr->keperluan ?? '-' }}</td>
                        </tr>
                        @endforeach
                    </tbody>
                </table>
            @endif

            <!-- Detail Produk jika ada -->
            @if($pengajuan->detailProduks && $pengajuan->detailProduks->count() > 0)
                <div class="section-title">Detail Produk & Alat</div>
                <table>
                    <thead>
                        <tr>
                            <th>Nama Produk</th>
                            <th>Jumlah</th>
                            <th>Harga Satuan</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($pengajuan->detailProduks as $dp)
                        <tr>
                            <td><strong>{{ $dp->produk->nama_produk ?? 'Produk' }}</strong></td>
                            <td>{{ $dp->jumlah }} unit</td>
                            <td>Rp {{ number_format($dp->harga_saat_pesan ?? $dp->produk->harga_produk ?? 0, 0, ',', '.') }}</td>
                        </tr>
                        @endforeach
                    </tbody>
                </table>
            @endif

            <!-- Detail Jasa jika ada -->
            @if($pengajuan->detailJasas && $pengajuan->detailJasas->count() > 0)
                <div class="section-title">Detail Layanan Jasa & Konsultasi</div>
                <table>
                    <thead>
                        <tr>
                            <th>Layanan Jasa</th>
                            <th>Catatan Permintaan</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($pengajuan->detailJasas as $dj)
                        <tr>
                            <td><strong>{{ $dj->jasa->nama_jasa ?? 'Layanan Jasa' }}</strong></td>
                            <td>{{ $dj->catatan ?? '-' }}</td>
                        </tr>
                        @endforeach
                    </tbody>
                </table>
            @endif

            @if($pengajuan->pembayaran)
                <div class="total-box">
                    <div class="total-label">Total Tagihan Pembayaran:</div>
                    <div class="total-amount">Rp {{ number_format($pengajuan->pembayaran->jumlah_bayar, 0, ',', '.') }}</div>
                    <div style="font-size: 12px; color: #64748b; margin-top: 4px;">
                        Status: <strong>{{ $pengajuan->pembayaran->status_verifikasi ?? 'Menunggu Pembayaran' }}</strong>
                    </div>
                </div>
            @endif

            <div class="btn-wrapper">
                <a href="{{ url('/portal/layanan/requests') }}" class="btn">
                    {{ $isForAdmin ? 'Buka & Verifikasi Pengajuan' : 'Lihat Status Pengajuan Saya' }}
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

