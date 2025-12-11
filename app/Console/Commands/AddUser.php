<?php

namespace App\Console\Commands;

use App\Models\User;
use Exception;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class AddUser extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:add-user {email} {name} {password}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Add a new user to the database.';

    /**
     * Execute the console command.
     */
    public function handle(User $user)
    {
        $this->info('Creating new user...');

        try {
            $user->create([
                'name' => $this->argument('name'),
                'email' => $this->argument('email'),
                'password' => Hash::make($this->argument('password')),
            ]);

            $this->info('User created successfully!');
            $this->line('Email: ' . $this->argument('email'));

        } catch (Exception $e) {
            $this->error($e->getMessage());
        }
    }
}
