<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\LinksController;
use App\Http\Controllers\ProjectsController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/projects', [ProjectsController::class, 'index'])->name('projects.index');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/dashboard/projects/create', [ProjectsController::class, 'create'])->name('projects.create');
    Route::post('/dashboard/projects', [ProjectsController::class, 'store'])->name('projects.store');
    Route::get('/dashboard/projects/{project}/edit', [ProjectsController::class, 'edit'])->name('projects.edit');
    Route::put('/dashboard/projects/{project}', [ProjectsController::class, 'update'])->name('projects.update');
    Route::delete('/dashboard/projects/{project}', [ProjectsController::class, 'destroy'])->name('projects.destroy');
    Route::get('/dashboard/links', [LinksController::class, 'dashboard'])->name('links.index');
    Route::get('/dashboard/links/create', [LinksController::class, 'create'])->name('links.create');
    Route::post('/dashboard/links', [LinksController::class, 'store'])->name('links.store');
    Route::get('/dashboard/links/{link}/edit', [LinksController::class, 'edit'])->name('links.edit');
    Route::put('/dashboard/links/{link}', [LinksController::class, 'update'])->name('links.update');
    Route::delete('/dashboard/links/{link}', [LinksController::class, 'destroy'])->name('links.destroy');
});

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('/login', function () {
    return Inertia::render('auth/login');
})->name('login');

Route::get('/links', [LinksController::class, 'index']);

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
