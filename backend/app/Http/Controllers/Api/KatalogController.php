<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Jasa;
use App\Models\JenisJasa;
use App\Models\Produk;
use App\Models\Ruangan;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Carbon;

class KatalogController extends Controller
{
    // Hanya item yang sudah disetujui Pimpinan RTPU / Super Admin yang tampil di katalog
    private const DISETUJUI = 'disetujui';

    private function perPage(Request $r): int
    {
        return max(1, min((int) $r->query('per_page', 12), 50));
    }

    private function gambar($item, string $placeholder): string
    {
        $mediaAsli = $item->medias->first(function ($m) {
            return !str_contains((string)$m->url_file, 'placeholder');
        });

        return asset($mediaAsli ? $mediaAsli->url_file : "images/{$placeholder}");
    }

    private function getUnitName($item)
    {
        if (!$item->user) return 'PNJ';
        return ($item->asal_unit ?? null)
            ?: ($item->user->jurusan ?? $item->user->role->nama_role ?? 'PNJ');
    }

    public function produk(Request $request)
    {
        $tipe = $request->query('tipe', 'jual');

        $query = Produk::query()
            ->where('status_verifikasi', self::DISETUJUI)
            ->when(
                in_array($tipe, ['jual', 'sewa'], true),
                fn ($q) => $q->where('tipe_transaksi', $tipe)
            )
            ->with(['medias', 'user.role'])
            ->withSum(['detailProduks as jumlah_pesanan' => fn ($q) => $q->whereHas('pengajuanLayanan', fn ($p) => $p->whereNotIn('status_pengajuan', ['Dibatalkan', 'Ditolak']))], 'jumlah');

        if ($q = trim((string) $request->query('q'))) {
            $query->where(fn ($w) => $w
                ->where('nama_produk', 'ilike', "%{$q}%")
                ->orWhere('deskripsi', 'ilike', "%{$q}%")
                ->orWhere('jenis_produk', 'ilike', "%{$q}%"));
        }
        if ($jenis = $request->query('jenis')) {
            $query->where('jenis_produk', $jenis);
        }
        if ($request->filled('harga_min')) $query->where('harga_produk', '>=', $request->query('harga_min'));
        if ($request->filled('harga_max')) $query->where('harga_produk', '<=', $request->query('harga_max'));

        match ($request->query('urut', 'rekomendasi')) {
            'terbaru' => $query->orderByDesc('id_produk'),
            default   => $query->orderByRaw('jumlah_pesanan DESC NULLS LAST')->orderByDesc('id_produk'),
        };

        return response()->json($query->paginate($this->perPage($request))->withQueryString()->through(fn ($p) => [
            'id'             => $p->id_produk,
            'nama_produk'    => $p->nama_produk,
            'jenis_produk'   => $p->jenis_produk,
            'deskripsi'      => $p->deskripsi,
            'harga_produk'   => (float) $p->harga_produk,
            'stok'           => $p->kuantitas,
            'jumlah_pesanan' => (int) ($p->jumlah_pesanan ?? 0),
            'gambar'         => $this->gambar($p, 'placeholder-produk.png'),
            'tipe_transaksi' => $p->tipe_transaksi,
            'department'     => $this->getUnitName($p),
            'status_ketersediaan' => $p->status_ketersediaan ?? 'ready',
        ]));
    }

    public function ruangan(Request $request)
    {
        $query = Ruangan::query()
            ->where('status_verifikasi', self::DISETUJUI)
            ->with(['medias', 'user.role'])
            ->withCount(['detailRuangans as jumlah_pesanan' => fn ($q) => $q->whereHas('pengajuanLayanan', fn ($p) => $p->whereNotIn('status_pengajuan', ['Dibatalkan', 'Ditolak']))]);

        if ($q = trim((string) $request->query('q'))) {
            $query->where(fn ($w) => $w
                ->where('nama_ruangan', 'ilike', "%{$q}%")
                ->orWhere('deskripsi', 'ilike', "%{$q}%")
                ->orWhere('lokasi', 'ilike', "%{$q}%")
                ->orWhere('jenis_ruangan', 'ilike', "%{$q}%"));
        }
        if ($jenis = $request->query('jenis')) $query->where('jenis_ruangan', $jenis);
        if ($lokasi = $request->query('lokasi')) $query->where('lokasi', 'ilike', "%{$lokasi}%");
        if ($request->filled('kapasitas_min')) $query->where('kapasitas', '>=', (int) $request->query('kapasitas_min'));
        if ($request->filled('harga_max')) $query->where('harga_sewa', '<=', $request->query('harga_max'));

        match ($request->query('urut', 'rekomendasi')) {
            'terbaru' => $query->orderByDesc('id_ruangan'),
            default   => $query->orderByDesc('jumlah_pesanan')->orderByDesc('id_ruangan'),
        };

        return response()->json($query->paginate($this->perPage($request))->withQueryString()->through(fn ($r) => [
            'id'             => $r->id_ruangan,
            'nama_ruangan'   => $r->nama_ruangan,
            'jenis_ruangan'  => $r->jenis_ruangan,
            'lokasi'         => $r->lokasi,
            'kapasitas'      => $r->kapasitas,
            'deskripsi'      => $r->deskripsi,
            'harga_sewa'     => (float) $r->harga_sewa,
            'durasi_sewa'    => $r->durasi_sewa ?? 'full_day',
            'jumlah_pesanan' => (int) $r->jumlah_pesanan,
            'gambar'         => $this->gambar($r, 'placeholder-ruangan.png'),
            'department'     => $this->getUnitName($r),
        ]));
    }

    public function jasa(Request $request)
    {
        $query = Jasa::query()
            ->where('status', 'aktif')
            ->where('status_verifikasi', self::DISETUJUI)
            ->with(['jenisJasa', 'medias', 'user.role'])
            ->withSum('detailJasas as jumlah_pesanan', 'jumlah');

        if ($q = trim((string) $request->query('q'))) {
            $query->where(fn ($w) => $w
                ->where('nama_jasa', 'ilike', "%{$q}%")
                ->orWhere('deskripsi', 'ilike', "%{$q}%"));
        }
        if ($jenis = $request->query('jenis')) {
            $query->whereHas('jenisJasa', fn ($w) => $w->where('nama_jenis_jasa', $jenis));
        }
        if ($ketersediaan = $request->query('ketersediaan')) $query->where('ketersediaan', $ketersediaan);

        match ($request->query('urut', 'rekomendasi')) {
            'terbaru' => $query->orderByDesc('id_jasa'),
            default   => $query->orderByRaw('jumlah_pesanan DESC NULLS LAST')->orderByDesc('id_jasa'),
        };

        return response()->json($query->paginate($this->perPage($request))->withQueryString()->through(fn ($j) => [
            'id'             => $j->id_jasa,
            'nama_jasa'      => $j->nama_jasa,
            'jenis_jasa'     => $j->jenisJasa?->nama_jenis_jasa,
            'deskripsi'      => $j->deskripsi,
            'ketersediaan'   => $j->ketersediaan,
            'jumlah_pesanan' => (int) ($j->jumlah_pesanan ?? 0),
            'gambar'         => $this->gambar($j, 'placeholder-jasa.png'),
            'department'     => $this->getUnitName($j),
        ]));
    }

    public function jenis(string $tipe)
    {
        return response()->json(match ($tipe) {
            'produk'  => Produk::where('status_verifikasi', self::DISETUJUI)->distinct()->orderBy('jenis_produk')->pluck('jenis_produk'),
            'ruangan' => Ruangan::where('status_verifikasi', self::DISETUJUI)->distinct()->orderBy('jenis_ruangan')->pluck('jenis_ruangan'),
            'jasa'    => JenisJasa::distinct()->orderBy('nama_jenis_jasa')->pluck('nama_jenis_jasa'),
            default   => abort(404),
        });
    }

    private function galeri($item, string $placeholder): array
    {
        $daftar = $item->medias
            ->filter(fn ($m) => !str_contains((string)$m->url_file, 'placeholder'))
            ->map(fn ($m) => asset($m->url_file))
            ->values()
            ->all();

        return $daftar ?: [asset("images/{$placeholder}")];
    }

    private function mediaList($item, string $placeholder): array
    {
        $daftar = $item->medias
            ->filter(fn ($m) => !str_contains((string)$m->url_file, 'placeholder'))
            ->map(fn ($m) => [
                'url'  => asset($m->url_file),
                'tipe' => str_starts_with((string) $m->tipe_file, 'video') ? 'video' : 'image',
            ])->values()->all();

        return $daftar ?: [['url' => asset("images/{$placeholder}"), 'tipe' => 'image']];
    }

    private function tanggalTerisiProduk($produk): array
    {
        $kapasitas = (int) ($produk->kuantitas ?? 1);

        $rows = DB::table('detail_produk as d')
            ->join('pengajuan_layanan as p', 'p.id_pengajuan', '=', 'd.id_pengajuan')
            ->where('d.id_produk', $produk->id_produk)
            ->whereNotNull('d.tanggal_mulai')
            ->whereNotIn('p.status_pengajuan', ['Dibatalkan', 'Ditolak'])
            ->whereDate('d.tanggal_mulai', '>=', now()->startOfMonth())
            ->selectRaw('d.tanggal_mulai::date as tgl, SUM(d.jumlah) as total')
            ->groupByRaw('d.tanggal_mulai::date')
            ->get();

        $hasil = [];
        foreach ($rows as $r) {
            if ((int) $r->total >= 1) {
                $hasil[Carbon::parse($r->tgl)->toDateString()] = 'booked';
            }
        }

        return $hasil;
    }

    public function produkDetail($id)
    {
        $p = Produk::where('status_verifikasi', self::DISETUJUI)
            ->with(['medias' => fn ($q) => $q->orderBy('id_media'), 'user.role', 'pajak:id_pajak,nama_pajak,persentase_pajak'])
            ->withSum(['detailProduks as jumlah_pesanan' => fn ($q) => $q->whereHas('pengajuanLayanan', fn ($p) => $p->whereNotIn('status_pengajuan', ['Dibatalkan', 'Ditolak']))], 'jumlah')
            ->findOrFail($id);

        return response()->json([
            'id'             => $p->id_produk,
            'nama_produk'    => $p->nama_produk,
            'jenis_produk'   => $p->jenis_produk,
            'deskripsi'      => $p->deskripsi,
            'spesifikasi'    => $p->spesifikasi,
            'harga_produk'   => (float) $p->harga_produk,
            'stok'           => $p->kuantitas,
            'jumlah_pesanan' => (int) ($p->jumlah_pesanan ?? 0),
            'gambar'         => $this->gambar($p, 'placeholder-produk.png'),
            'media'          => $this->mediaList($p, 'placeholder-produk.png'),
            'galeri'         => $this->galeri($p, 'placeholder-produk.png'),
            'video_link'     => $p->video_link,
            'tipe_transaksi' => $p->tipe_transaksi,
            'department'     => $this->getUnitName($p),
            'status_ketersediaan' => $p->status_ketersediaan ?? 'ready',
            'persentase_pajak'    => (float) ($p->pajak->persentase_pajak ?? 0),
            'availability'        => strtolower($p->tipe_transaksi ?? '') === 'sewa'
                ? $this->tanggalTerisiProduk($p)
                : [],
            'reviewsStats'        => \App\Http\Controllers\Api\UlasanController::stats('id_produk', $p->id_produk),
        ]);
    }

    private function tanggalTerisi($idRuangan): array
    {
        $rows = DB::table('detail_ruangan as d')
            ->join('pengajuan_layanan as p', 'p.id_pengajuan', '=', 'd.id_pengajuan')
            ->where('d.id_ruangan', $idRuangan)
            ->whereNotIn('p.status_pengajuan', ['Dibatalkan', 'Ditolak'])
            ->whereDate('d.tanggal_selesai', '>=', now()->startOfMonth())
            ->get(['d.tanggal_mulai', 'd.tanggal_selesai']);

        $hasil = [];
        foreach ($rows as $r) {
            $akhir = Carbon::parse($r->tanggal_selesai ?? $r->tanggal_mulai);
            for ($t = Carbon::parse($r->tanggal_mulai); $t->lte($akhir); $t->addDay()) {
                $hasil[$t->toDateString()] = 'booked';
            }
        }

        return $hasil;
    }

    public function ruanganDetail($id)
    {
        $r = Ruangan::where('status_verifikasi', self::DISETUJUI)
            ->with(['medias' => fn ($q) => $q->orderBy('id_media'), 'user.role'])
            ->withCount(['detailRuangans as jumlah_pesanan' => fn ($q) => $q->whereHas('pengajuanLayanan', fn ($p) => $p->whereNotIn('status_pengajuan', ['Dibatalkan', 'Ditolak']))])
            ->findOrFail($id);
            

        return response()->json([
            'id'             => $r->id_ruangan,
            'nama_ruangan'   => $r->nama_ruangan,
            'jenis_ruangan'  => $r->jenis_ruangan,
            'lokasi'         => $r->lokasi,
            'kapasitas'      => $r->kapasitas,
            'deskripsi'      => $r->deskripsi,
            'harga_sewa'     => (float) $r->harga_sewa,
            'durasi_sewa'    => $r->durasi_sewa ?? 'full_day',
            'fasilitas'      => $r->fasilitas ?? [],
            'jumlah_pesanan' => (int) $r->jumlah_pesanan,
            'gambar'         => $this->gambar($r, 'placeholder-ruangan.png'),
            'media'          => $this->mediaList($r, 'placeholder-ruangan.png'),
            'galeri'         => $this->galeri($r, 'placeholder-ruangan.png'),
            'video_link'     => $r->video_link,
            'department'     => $this->getUnitName($r),
            'availability'   => $this->tanggalTerisi($r->id_ruangan),
            'reviewsStats'   => \App\Http\Controllers\Api\UlasanController::stats('id_ruangan', $r->id_ruangan),
        ]);
    }

    public function jasaDetail($id)
    {
        $j = Jasa::where('status', 'aktif')
            ->where('status_verifikasi', self::DISETUJUI)
            ->with(['jenisJasa', 'medias' => fn ($q) => $q->orderBy('id_media'), 'user.role'])
            ->withSum('detailJasas as jumlah_pesanan', 'jumlah')
            ->findOrFail($id);

        return response()->json([
            'id'             => $j->id_jasa,
            'nama_jasa'      => $j->nama_jasa,
            'jenis_jasa'     => $j->jenisJasa?->nama_jenis_jasa,
            'deskripsi'      => $j->deskripsi,
            'spesifikasi'    => $j->spesifikasi,
            'ketersediaan'   => $j->ketersediaan,
            'jumlah_pesanan' => (int) ($j->jumlah_pesanan ?? 0),
            'gambar'         => $this->gambar($j, 'placeholder-jasa.png'),
            'media'          => $this->mediaList($j, 'placeholder-jasa.png'),
            'galeri'         => $this->galeri($j, 'placeholder-jasa.png'),
            'video_link'     => $j->video_link,
            'department'     => $this->getUnitName($j),
            'reviewsStats'   => \App\Http\Controllers\Api\UlasanController::stats('id_jasa', $j->id_jasa),
        ]);
    }

    public function ringkasan()
    {
        return response()->json([
            'ruangan'     => Ruangan::where('status_verifikasi', self::DISETUJUI)->count(),
            'produk'      => Produk::where('status_verifikasi', self::DISETUJUI)->count(),
            'produk_jual' => Produk::where('status_verifikasi', self::DISETUJUI)->where('tipe_transaksi', 'jual')->count(),
            'pengujian'   => Produk::where('status_verifikasi', self::DISETUJUI)->where('tipe_transaksi', 'sewa')->count(),
            'jasa'        => Jasa::where('status', 'aktif')->where('status_verifikasi', self::DISETUJUI)->count(),
        ]);
    }

    public function terjual(Request $request)
    {
        $user        = $request->user();
        $userRole    = strtolower($user->role->nama_role ?? '');
        $isAdminRtpu = in_array($userRole, ['admin rtpu', 'super admin', 'pimpinan rtpu', 'direktur']);

        // Admin RTPU melihat semua; admin lain hanya katalog miliknya
        $milikSaya = fn ($q) => $q->whereHas('user', fn ($u) => $u->whereKey($user->getKey()));

        $sah = fn ($q) => $q->whereHas('pengajuanLayanan', fn ($p) =>
            $p->whereNotIn('status_pengajuan', ['Ditolak', 'Dibatalkan'])
        );

        $tgl = fn ($d) => $d ? $d->locale('id')->translatedFormat('d M Y') : '-';

        $produk = Produk::where('status_verifikasi', self::DISETUJUI)
            ->when(!$isAdminRtpu, $milikSaya)
            ->with(['medias', 'user.role'])
            ->withSum(['detailProduks as terjual' => $sah], 'jumlah')
            ->get()
            ->map(fn ($p) => [
                'id'            => 'produk-' . $p->id_produk,
                'rawId'         => $p->id_produk,
                'tipe'          => $p->tipe_transaksi,
                'noProduk'      => 'PRD-' . str_pad($p->id_produk, 4, '0', STR_PAD_LEFT),
                'title'         => $p->nama_produk,
                'category'      => 'produk',
                'image'         => $this->gambar($p, 'placeholder-produk.png'),
                'publishedDate' => $tgl($p->created_at),
                'soldCount'     => (int) ($p->terjual ?? 0),
                'sourceCatalog' => $isAdminRtpu ? $this->getUnitName($p) : null,
            ]);

        $ruangan = Ruangan::where('status_verifikasi', self::DISETUJUI)
            ->when(!$isAdminRtpu, $milikSaya)
            ->with(['medias', 'user.role'])
            ->withCount(['detailRuangans as terjual' => $sah])
            ->get()
            ->map(fn ($r) => [
                'id'            => 'ruangan-' . $r->id_ruangan,
                'rawId'         => $r->id_ruangan,
                'noProduk'      => 'RNG-' . str_pad($r->id_ruangan, 4, '0', STR_PAD_LEFT),
                'title'         => $r->nama_ruangan,
                'category'      => 'ruangan',
                'image'         => $this->gambar($r, 'placeholder-ruangan.png'),
                'publishedDate' => $tgl($r->created_at),
                'soldCount'     => (int) $r->terjual,
                'sourceCatalog' => $isAdminRtpu ? $this->getUnitName($r) : null,
            ]);

        $jasa = Jasa::where('status_verifikasi', self::DISETUJUI)
            ->when(!$isAdminRtpu, $milikSaya)
            ->with(['medias', 'user.role'])
            ->withSum(['detailJasas as terjual' => $sah], 'jumlah')
            ->get()
            ->map(fn ($j) => [
                'id'            => 'jasa-' . $j->id_jasa,
                'rawId'         => $j->id_jasa,
                'noProduk'      => 'JSA-' . str_pad($j->id_jasa, 4, '0', STR_PAD_LEFT),
                'title'         => $j->nama_jasa,
                'category'      => 'jasa',
                'image'         => $this->gambar($j, 'placeholder-jasa.png'),
                'publishedDate' => $tgl($j->created_at),
                'soldCount'     => (int) ($j->terjual ?? 0),
                'sourceCatalog' => $isAdminRtpu ? $this->getUnitName($j) : null,
            ]);

        return response()->json(
            $produk->concat($ruangan)->concat($jasa)
                ->filter(fn ($r) => $r['soldCount'] > 0)
                ->sortByDesc('soldCount')
                ->values()
        );
    }

}