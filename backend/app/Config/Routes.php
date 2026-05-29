<?php

use CodeIgniter\Router\RouteCollection;

/** @var RouteCollection $routes */
$routes->get('/', 'Home::index');
$routes->options('api/students', 'StudentController::options');
$routes->options('api/students/(:num)', 'StudentController::options');
$routes->group('api', static function ($routes) {
    $routes->resource('students', [
        'controller' => 'StudentController',
    ]);
});
