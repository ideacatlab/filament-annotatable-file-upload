<?php

declare(strict_types=1);

namespace Turbocat\FilamentAnnotatableFileUpload\Concerns;

use Closure;

trait HasAnnotation
{
    protected bool|Closure $hasAnnotation = false;

    /**
     * Available marker types for annotation.
     * Options: ArrowMarker, FrameMarker, FreehandMarker, EllipseMarker,
     *          HighlightMarker, TextMarker, CalloutMarker, LineMarker
     */
    protected array|Closure $annotationTools = [
        'ArrowMarker',
        'FrameMarker',
        'FreehandMarker',
        'EllipseMarker',
        'HighlightMarker',
        'TextMarker',
        'CalloutMarker',
        'LineMarker',
    ];

    /**
     * Color palette for annotations.
     */
    protected array|Closure $annotationColors = [
        '#EF4444', // Red
        '#F97316', // Orange
        '#F59E0B', // Amber
        '#10B981', // Emerald
        '#3B82F6', // Blue
        '#8B5CF6', // Violet
        '#EC4899', // Pink
        '#000000', // Black
        '#FFFFFF', // White
    ];

    /**
     * Default stroke width for annotation markers.
     */
    protected int|Closure $annotationStrokeWidth = 3;

    /**
     * Position of the annotation toolbar.
     * Options: 'top', 'bottom'
     */
    protected string|Closure $annotationToolbarPosition = 'bottom';

    /**
     * Default color for annotations.
     */
    protected string|Closure $annotationDefaultColor = '#EF4444';

    /**
     * Enable or disable annotation functionality.
     */
    public function annotatable(bool|Closure $condition = true): static
    {
        $this->hasAnnotation = $condition;

        // Auto-enable image editor when annotation is enabled
        if ($this->evaluate($condition)) {
            $this->imageEditor(true);
        }

        return $this;
    }

    /**
     * Check if annotation is enabled.
     */
    public function hasAnnotation(): bool
    {
        return (bool) $this->evaluate($this->hasAnnotation);
    }

    /**
     * Set available annotation tools.
     *
     * @param  array<string>|Closure  $tools
     */
    public function annotationTools(array|Closure $tools): static
    {
        $this->annotationTools = $tools;

        return $this;
    }

    /**
     * Get available annotation tools.
     *
     * @return array<string>
     */
    public function getAnnotationTools(): array
    {
        return (array) $this->evaluate($this->annotationTools);
    }

    /**
     * Set annotation color palette.
     *
     * @param  array<string>|Closure  $colors  Array of hex color codes
     */
    public function annotationColors(array|Closure $colors): static
    {
        $this->annotationColors = $colors;

        return $this;
    }

    /**
     * Get annotation color palette.
     *
     * @return array<string>
     */
    public function getAnnotationColors(): array
    {
        return (array) $this->evaluate($this->annotationColors);
    }

    /**
     * Set default stroke width for annotations.
     */
    public function annotationStrokeWidth(int|Closure $width): static
    {
        $this->annotationStrokeWidth = $width;

        return $this;
    }

    /**
     * Get default stroke width for annotations.
     */
    public function getAnnotationStrokeWidth(): int
    {
        return (int) $this->evaluate($this->annotationStrokeWidth);
    }

    /**
     * Set annotation toolbar position.
     *
     * @param  string|Closure  $position  'top' or 'bottom'
     */
    public function annotationToolbarPosition(string|Closure $position): static
    {
        $this->annotationToolbarPosition = $position;

        return $this;
    }

    /**
     * Get annotation toolbar position.
     */
    public function getAnnotationToolbarPosition(): string
    {
        return (string) $this->evaluate($this->annotationToolbarPosition);
    }

    /**
     * Set default annotation color.
     *
     * @param  string|Closure  $color  Hex color code
     */
    public function annotationDefaultColor(string|Closure $color): static
    {
        $this->annotationDefaultColor = $color;

        return $this;
    }

    /**
     * Get default annotation color.
     */
    public function getAnnotationDefaultColor(): string
    {
        return (string) $this->evaluate($this->annotationDefaultColor);
    }

    /**
     * Get annotation configuration for JavaScript.
     */
    public function getAnnotationConfigForJs(): array
    {
        return [
            'tools' => $this->getAnnotationTools(),
            'colors' => $this->getAnnotationColors(),
            'strokeWidth' => $this->getAnnotationStrokeWidth(),
            'toolbarPosition' => $this->getAnnotationToolbarPosition(),
            'defaultColor' => $this->getAnnotationDefaultColor(),
        ];
    }
}
