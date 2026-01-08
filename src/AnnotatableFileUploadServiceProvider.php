<?php

declare(strict_types=1);

namespace Turbocat\FilamentAnnotatableFileUpload;

use Filament\Support\Assets\AlpineComponent;
use Filament\Support\Assets\Css;
use Filament\Support\Facades\FilamentAsset;
use Spatie\LaravelPackageTools\Package;
use Spatie\LaravelPackageTools\PackageServiceProvider;

class AnnotatableFileUploadServiceProvider extends PackageServiceProvider
{
    public static string $name = 'filament-annotatable-file-upload';

    public static string $viewNamespace = 'filament-annotatable-file-upload';

    public function configurePackage(Package $package): void
    {
        $package
            ->name(static::$name)
            ->hasViews(static::$viewNamespace)
            ->hasConfigFile();
    }

    public function packageBooted(): void
    {
        FilamentAsset::register([
            AlpineComponent::make(
                'annotatable-file-upload',
                __DIR__ . '/../dist/annotatable-file-upload.js'
            ),
            Css::make(
                'annotatable-file-upload-styles',
                __DIR__ . '/../dist/annotatable-file-upload.css'
            ),
        ], 'turbocat/filament-annotatable-file-upload');
    }
}
