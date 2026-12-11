<?php

namespace App\Providers;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        try {
            $connection = DB::connection();
            if ($connection->getDriverName() === 'sqlite') {
                $dbPath = $connection->getDatabaseName();
                if ($dbPath && $dbPath !== ':memory:') {
                    $connection->statement('PRAGMA journal_mode=WAL;');
                    $connection->statement('PRAGMA synchronous=NORMAL;');
                    $connection->statement('PRAGMA busy_timeout=5000;');
                }
            }
        } catch (\Throwable $e) {
            // Do not block application boot if database file is not yet initialized (e.g. during build/artisan package:discover)
        }
    }
}
