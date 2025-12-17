<?php


namespace App\Http\Controllers;

use App\Models\Link;
use App\Models\Projects;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $projects = Projects::all();
        $links = Link::all();

        return Inertia::render('dashboard', [
            'projects' => $projects,
            'links' => $links,
        ]);
    }
}
