<?php

declare(strict_types=1);

namespace Turbocat\FilamentAnnotatableFileUpload\Components;

use Filament\Forms\Components\FileUpload;
use Turbocat\FilamentAnnotatableFileUpload\Concerns\HasAnnotation;

class AnnotatableFileUpload extends FileUpload
{
    use HasAnnotation;

    protected string $view = 'filament-annotatable-file-upload::annotatable-file-upload';

    /**
     * Configure the component with sensible defaults for image annotation.
     */
    public static function make(?string $name = null): static
    {
        return parent::make($name)
            ->image()
            ->imageEditor();
    }
}
