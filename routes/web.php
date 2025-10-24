<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('/register', function () {
    return Inertia::render('auth/register');
})->name('register');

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

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
