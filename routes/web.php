<?php

use App\Http\Controllers\ProjectsController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/projects', [ProjectsController::class, 'index'])->name('projects.index');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard/projects/create', [ProjectsController::class, 'create'])->name('projects.create');
    Route::post('/dashboard/projects', [ProjectsController::class, 'store'])->name('projects.store');
});

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('/login', function () {
    return Inertia::render('auth/login');
})->name('login');


Route::get('{page}', function (string $page) {
    return Inertia::render(strtolower($page));
})->name('page', '[a-z]+');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
