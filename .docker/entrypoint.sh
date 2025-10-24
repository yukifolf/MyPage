#!/bin/sh

# Install Composer dependencies
composer install --no-interaction

# Install NPM dependencies
npm install

# Run database migrations
php artisan migrate --force

# Start Vite dev server in the background
npm run dev &

# Start the main process (PHP server)
exec "$@"
