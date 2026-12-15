<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MasterData extends Model
{
    use HasFactory;

    protected $table = 'master_data';

    protected $fillable = [
        'category',
        'group_id',
        'name',
        'status',
        'persentase',
        'nilai',
        'jenis_nilai',
        'sort_order',
    ];

    protected $casts = [
        'sort_order' => 'integer',
        'persentase' => 'float',
        'nilai'      => 'float',
    ];

}