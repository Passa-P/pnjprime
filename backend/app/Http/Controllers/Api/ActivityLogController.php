<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use Illuminate\Http\Request;

class ActivityLogController extends Controller
{
    /**
     * Mengambil daftar log aktivitas sistem dengan filter & pagination
     * GET /api/admin/activity-logs
     */
    public function index(Request $request)
    {
        try {
            $query = ActivityLog::with('user:id_user,nama_user,email,foto_ktp');

            // Pencarian nama, email, action, target, atau code
            if ($request->filled('search')) {
                $search = trim($request->query('search'));
                $query->where(function ($q) use ($search) {
                    $q->where('user_name', 'like', "%{$search}%")
                      ->orWhere('user_email', 'like', "%{$search}%")
                      ->orWhere('action', 'like', "%{$search}%")
                      ->orWhere('target', 'like', "%{$search}%")
                      ->orWhere('code', 'like', "%{$search}%");
                });
            }

            // Filter jenis aktivitas
            if ($request->filled('activity') && $request->query('activity') !== 'all') {
                $query->where('action', $request->query('activity'));
            }

            // Filter rentang tanggal
            $startDate = $request->query('startDate') ?: $request->query('start_date');
            if ($startDate) {
                $query->whereDate('created_at', '>=', $startDate);
            }

            $endDate = $request->query('endDate') ?: $request->query('end_date');
            if ($endDate) {
                $query->whereDate('created_at', '<=', $endDate);
            }

            $perPage = (int) $request->query('per_page', 10);
            $paginated = $query->orderBy('created_at', 'desc')->paginate($perPage);

            // Daftar opsi tipe aktivitas untuk dropdown filter
            $distinctActions = ActivityLog::distinct()->pluck('action')->filter()->values();
            $activityOptions = collect([['value' => 'all', 'label' => 'Semua Aktivitas']])
                ->merge($distinctActions->map(fn($act) => ['value' => $act, 'label' => $act]))
                ->values();

            // Transformasi data agar cocok dengan ekspektasi UserActivityLogTable
            $formattedItems = collect($paginated->items())->map(function ($log) {
                $createdAt = $log->created_at;
                return [
                    'id'           => (string)$log->id,
                    'code'         => $log->code ?: sprintf('PNJ-2024-%03d', $log->id_user ?: $log->id),
                    'date'         => $createdAt ? $createdAt->format('d M Y') : '-',
                    'time'         => $createdAt ? $createdAt->format('H:i:s') : '-',
                    'relativeTime' => $createdAt ? $createdAt->diffForHumans() : 'Baru saja',
                    'user'         => [
                        'name'   => $log->user_name ?: ($log->user->nama_user ?? 'Sistem'),
                        'email'  => $log->user_email ?: ($log->user->email ?? '-'),
                        'avatar' => null, // frontend handles fallback
                    ],
                    'action'       => $log->action,
                    'target'       => $log->target ?: '-',
                    'statusType'   => $log->status_type ?: 'blue',
                    'created_at'   => $log->created_at,
                ];
            });

            return response()->json([
                'success' => true,
                'data'    => [
                    'logs'             => $formattedItems,
                    'activity_options' => $activityOptions,
                    'pagination'       => [
                        'current_page' => $paginated->currentPage(),
                        'per_page'     => $paginated->perPage(),
                        'total'        => $paginated->total(),
                        'last_page'    => $paginated->lastPage(),
                    ],
                ],
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal mengambil log aktivitas: ' . $e->getMessage(),
            ], 500);
        }
    }

        /**
     * Aktivitas terbaru untuk halaman profil
     * GET /api/profil/aktivitas
     */
    public function profil(Request $request)
    {
        $user = $request->user();
        $isSuperAdmin = (int) $user->id_role === 1;

        $query = ActivityLog::orderBy('created_at', 'desc')->limit(10);

        if (!$isSuperAdmin) {
            $query->where('id_user', $user->id_user);
        }

        $data = $query->get()->map(function ($log) use ($isSuperAdmin) {
            $target = $log->target ?: '';

            return [
                'id'          => $log->id,
                'title'       => $log->action,
                'description' => $isSuperAdmin
                    ? trim(($log->user_name ?: 'Sistem') . ' · ' . $target, ' ·')
                    : $target,
                'created_at'  => $log->created_at,
                'type'        => $log->status_type ?: 'blue',
            ];
        });

        return response()->json(['success' => true, 'data' => $data]);
    }
}

