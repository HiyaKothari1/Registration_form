<?php

namespace App\Models;

use CodeIgniter\Model;

class StudentModel extends Model
{
    protected $table = 'students';
    protected $primaryKey = 'id';
    protected $returnType = 'array';
    protected $allowedFields = [
        'full_name',
        'email',
        'phone',
        'gender',
        'course',
        'dob',
        'address',
        'city',
        'state',
        'pincode',
        'photo',
    ];
    protected $useTimestamps = true;
}
