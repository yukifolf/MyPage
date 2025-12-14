<?php

namespace App\Http\Controllers;

use App\Models\Projects;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Log;

class ProjectsController extends Controller
{
    public function index(): Response
    {
        $projects = Projects::all()->toArray();

        return Inertia::render('projects', ['projects' => $projects]);
    }

    public function dashboard(): Response
    {
        $projects = Projects::all()->toArray();

        Log::info(print_r($projects, true));

        return Inertia::render('dashboard', ['projects' => $projects]);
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

    public function edit(Projects $project)
    {
        return inertia('dashboard/projects/create', [
            'project' => $project
        ]);
    }

    public function update(Request $request, Projects $project)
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

        $project->update($validated);

        return back()->with('success', 'Projekt został zaktualizowany!');
    }

    public function destroy(Projects $project)
    {
        $project->delete();

        return redirect()->route('projects.index')
            ->with('success', 'Projekt został usunięty!');
    }

}
