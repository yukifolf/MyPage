<?php

namespace App\Http\Controllers;

use App\Models\Projects;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProjectsController extends Controller
{
    public function index(): Response
    {
        $projects = Projects::all()->toArray();

        return Inertia::render('projects', ['projects' => $projects]);
    }


    public function create()
    {
        return Inertia::render('dashboard/projects/create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'subtitle' => 'required|string|max:255',
            'description' => 'required|string',
            'highlights' => 'required|array',
            'tech' => 'required|array',
            'github' => 'required|url',
            'color' => 'required|string',
        ]);

        Projects::create($validated);

        return back()->with('success', 'Projekt dodany pomyślnie!');
    }

}
