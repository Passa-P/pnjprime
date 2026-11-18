<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ActivityLog extends Model
{
    use HasFactory;

    protected $table = 'activity_logs';

    protected $fillable = [
        'id_user',
        'user_name',
        'user_email',
        'code',
        'action',
        'target',
        'status_type',
        'details',
        'ip_address',
        'user_agent',
    ];

    protected $casts = [
        'details' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'id_user', 'id_user');
    }

    /**
     * Helper static untuk mencatat aktivitas sistem
     */
    public static function record(
        ?int $userId,
        string $action,
        ?string $target = null,
        ?string $code = null,
        string $statusType = 'blue',
        ?array $details = null
    ): self {
        $user = $userId ? User::find($userId) : null;

        return self::create([
            'id_user'     => $userId,
            'user_name'   => $user ? $user->nama_user : 'Sistem',
            'user_email'  => $user ? $user->email : 'system@pnj.ac.id',
            'code'        => $code ?: ($user ? sprintf('PNJ-2024-%03d', $user->id_user) : 'SYS-001'),
            'action'      => $action,
            'target'      => $target,
            'status_type' => $statusType,
            'details'     => $details,
            'ip_address'  => request()->ip(),
            'user_agent'  => request()->userAgent(),
        ]);
    }
}

