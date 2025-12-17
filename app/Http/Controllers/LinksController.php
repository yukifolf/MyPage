<?php

namespace App\Http\Controllers;

use App\Models\Link;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LinksController extends Controller
{
    public function index()
    {
        $links = Link::all()->map(fn($link) => [
            'id' => (string)$link->id,
            'title' => $link->title,
            'url' => $link->url,
            'icon' => $link->icon,
            'color' => $link->color,
        ]);

        return Inertia::render('links', ['links' => $links]);
    }


    public function create()
    {
        return Inertia::render('dashboard/links/create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'url' => 'required|url',
            'icon' => 'required|string',
            'color' => 'required|string',
        ]);

        Link::create($validated);

        return back()->with('success', 'Projekt dodany pomyślnie!');
    }

    public function edit(Link $link)
    {
        return inertia('dashboard/links/create', [
            'link' => $link
        ]);
    }

    public function update(Request $request, Link $link)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'url' => 'required|url',
            'icon' => 'required|string',
            'color' => 'required|string',
        ]);

        $link->update($validated);

        return back()->with('success', 'Link został zaktualizowany!');
    }

    public function destroy(Link $link)
    {
        $link->delete();

        return redirect()->route('links.index')
            ->with('success', 'Link został usunięty!');
    }
}
