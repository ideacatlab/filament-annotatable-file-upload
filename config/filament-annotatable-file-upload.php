<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Default Annotation Tools
    |--------------------------------------------------------------------------
    |
    | Available marker types for annotation. You can customize which tools
    | are available by default when using the annotatable() method.
    |
    | Options: ArrowMarker, FrameMarker, FreehandMarker, EllipseMarker,
    |          HighlightMarker, TextMarker, CalloutMarker, LineMarker
    |
    */
    'default_tools' => [
        'ArrowMarker',
        'FrameMarker',
        'FreehandMarker',
        'EllipseMarker',
        'HighlightMarker',
        'TextMarker',
        'CalloutMarker',
        'LineMarker',
    ],

    /*
    |--------------------------------------------------------------------------
    | Default Color Palette
    |--------------------------------------------------------------------------
    |
    | The color palette available for annotations. These should be hex color
    | codes that will be displayed in the color picker.
    |
    */
    'default_colors' => [
        '#EF4444', // Red
        '#F97316', // Orange
        '#F59E0B', // Amber
        '#10B981', // Emerald
        '#3B82F6', // Blue
        '#8B5CF6', // Violet
        '#EC4899', // Pink
        '#000000', // Black
        '#FFFFFF', // White
    ],

    /*
    |--------------------------------------------------------------------------
    | Default Stroke Width
    |--------------------------------------------------------------------------
    |
    | The default stroke width for annotation markers in pixels.
    |
    */
    'default_stroke_width' => 3,

    /*
    |--------------------------------------------------------------------------
    | Toolbar Position
    |--------------------------------------------------------------------------
    |
    | Position of the annotation toolbar. Can be 'top' or 'bottom'.
    |
    */
    'toolbar_position' => 'bottom',

    /*
    |--------------------------------------------------------------------------
    | Default Annotation Color
    |--------------------------------------------------------------------------
    |
    | The default color selected when opening the annotation editor.
    |
    */
    'default_color' => '#EF4444',
];
