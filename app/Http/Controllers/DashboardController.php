<?php

namespace App\Http\Controllers;

use App\Models\Projects;

class DashboardController extends Controller
{
    public function index()
    {
        $projects = Projects::all();

        // Temporarily dump and die to see the data
        dd([
            'count' => $projects->count(),
            'projects' => $projects->toArray()
        ]);

        return inertia('dashboard', [
            'projects' => $projects
        ]);
    }
}
