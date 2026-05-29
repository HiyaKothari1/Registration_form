<?php

namespace App\Controllers;

use App\Models\StudentModel;
use CodeIgniter\RESTful\ResourceController;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use Psr\Log\LoggerInterface;

class StudentController extends ResourceController
{
    protected $format = 'json';
    public function initController(RequestInterface $request, ResponseInterface $response, LoggerInterface $logger)
{
    parent::initController($request, $response, $logger);

    $this->response->setHeader('Access-Control-Allow-Origin', '*');
    $this->response->setHeader('Access-Control-Allow-Headers', 'Content-Type');
    $this->response->setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
}

public function options()
{
    return $this->response->setStatusCode(200);
}

    public function index()
    {
        $students = (new StudentModel())
            ->orderBy('id', 'DESC')
            ->findAll();

        return $this->respond([
            'status' => true,
            'data' => $students,
        ]);
    }

    public function show($id = null)
    {
        $student = (new StudentModel())->find($id);

        if (! $student) {
            return $this->failNotFound('Student not found');
        }

        return $this->respond([
            'status' => true,
            'data' => $student,
        ]);
    }

    public function create()
    {
        $data = $this->request->getJSON(true) ?? $this->request->getPost();

        if (! $this->validateStudent($data)) {
            return $this->failValidationErrors($this->validator->getErrors());
        }

        $model = new StudentModel();
        $model->insert($data);

        return $this->respondCreated([
            'status' => true,
            'message' => 'Student created successfully',
            'data' => $model->find($model->getInsertID()),
        ]);
    }

    public function update($id = null)
    {
        $model = new StudentModel();

        if (! $model->find($id)) {
            return $this->failNotFound('Student not found');
        }

        $data = $this->request->getJSON(true) ?? $this->request->getRawInput();

        if (! $this->validateStudent($data, false)) {
            return $this->failValidationErrors($this->validator->getErrors());
        }

        $model->update($id, $data);

        return $this->respond([
            'status' => true,
            'message' => 'Student updated successfully',
            'data' => $model->find($id),
        ]);
    }

    public function delete($id = null)
    {
        $model = new StudentModel();

        if (! $model->find($id)) {
            return $this->failNotFound('Student not found');
        }

        $model->delete($id);

        return $this->respondDeleted([
            'status' => true,
            'message' => 'Student deleted successfully',
        ]);
    }

    private function validateStudent(array $data, bool $isCreate = true): bool
    {
        $required = $isCreate ? 'required|' : 'permit_empty|';

        return $this->validateData($data, [
            'full_name' => $required . 'min_length[3]|max_length[100]',
            'email' => $required . 'valid_email|max_length[150]',
            'phone' => $required . 'regex_match[/^[0-9]{10}$/]',
            'gender' => $required . 'in_list[Male,Female,Others]',
            'course' => $required . 'max_length[100]',
            'dob' => $required . 'valid_date[Y-m-d]',
            'address' => $required . 'max_length[255]',
            'city' => $required . 'max_length[80]',
            'state' => $required . 'max_length[80]',
            'pincode' => $required . 'regex_match[/^[0-9]{6}$/]',
            'photo' => 'permit_empty|max_length[255]',
        ]);
    }
}
