@foreach($projects as $project)
    <div class="project" style="border-color: {{ $project->color }}">
        <h2 class="title">{{ $project->title }}</h2>
        <p class="subtitle">{{ $project->subtitle }}</p>
        <p class="description">{{ $project->description }}</p>

        <div class="highlights">
            @foreach($project->highlights as $highlight)
                <span class="highlight">{{ $highlight }}</span>
            @endforeach
        </div>

        <div class="tech">
            @foreach($project->tech as $technology)
                <span class="tech-badge">{{ $technology }}</span>
            @endforeach
        </div>

        <div class="links">
            <a href="{{ $project->github }}" target="_blank" class="github-link">
                <i class="icon-github"></i> GitHub
            </a>
        </div>

        <p class="meta">
            Created: {{ $project->created_at->format('d.m.Y') }}
        </p>
    </div>
@endforeach
