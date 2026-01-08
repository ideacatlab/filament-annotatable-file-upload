@php
    use Filament\Support\Enums\Alignment;

    $fieldWrapperView = $getFieldWrapperView();
    $id = $getId();
    $imageCropAspectRatio = $getImageCropAspectRatio();
    $imageResizeTargetHeight = $getImageResizeTargetHeight();
    $imageResizeTargetWidth = $getImageResizeTargetWidth();
    $isAvatar = $isAvatar();
    $isMultiple = $isMultiple();
    $key = $getKey();
    $statePath = $getStatePath();
    $isDisabled = $isDisabled();
    $hasImageEditor = $hasImageEditor();
    $hasCircleCropper = $hasCircleCropper();
    $livewireKey = $getLivewireKey();

    // Annotation-specific
    $hasAnnotation = method_exists($field, 'hasAnnotation') ? $field->hasAnnotation() : false;
    $annotationConfig = method_exists($field, 'getAnnotationConfigForJs') ? $field->getAnnotationConfigForJs() : [];

    $alignment = $getAlignment() ?? Alignment::Start;

    if (! $alignment instanceof Alignment) {
        $alignment = filled($alignment) ? (Alignment::tryFrom($alignment) ?? $alignment) : null;
    }
@endphp

<x-dynamic-component
    :component="$fieldWrapperView"
    :field="$field"
    label-tag="div"
>
    <div
        @if ($hasAnnotation)
            x-load
            x-load-src="{{ \Filament\Support\Facades\FilamentAsset::getAlpineComponentSrc('annotatable-file-upload', 'turbocat/filament-annotatable-file-upload') }}"
            x-data="annotatableFileUploadFormComponent({
                acceptedFileTypes: @js($getAcceptedFileTypes()),
                imageEditorEmptyFillColor: @js($getImageEditorEmptyFillColor()),
                imageEditorMode: @js($getImageEditorMode()),
                imageEditorViewportHeight: @js($getImageEditorViewportHeight()),
                imageEditorViewportWidth: @js($getImageEditorViewportWidth()),
                deleteUploadedFileUsing: async (fileKey) => {
                    return await $wire.callSchemaComponentMethod(
                        @js($key),
                        'deleteUploadedFile',
                        { fileKey },
                    )
                },
                getUploadedFilesUsing: async () => {
                    return await $wire.callSchemaComponentMethod(
                        @js($key),
                        'getUploadedFiles',
                    )
                },
                hasImageEditor: @js($hasImageEditor),
                hasCircleCropper: @js($hasCircleCropper),
                canEditSvgs: @js($canEditSvgs()),
                isSvgEditingConfirmed: @js($isSvgEditingConfirmed()),
                confirmSvgEditingMessage: @js(__('filament-forms::components.file_upload.editor.svg.messages.confirmation')),
                disabledSvgEditingMessage: @js(__('filament-forms::components.file_upload.editor.svg.messages.disabled')),
                imageCropAspectRatio: @js($imageCropAspectRatio),
                imagePreviewHeight: @js($getImagePreviewHeight()),
                imageResizeMode: @js($getImageResizeMode()),
                imageResizeTargetHeight: @js($imageResizeTargetHeight),
                imageResizeTargetWidth: @js($imageResizeTargetWidth),
                imageResizeUpscale: @js($getImageResizeUpscale()),
                isAvatar: @js($isAvatar),
                isDeletable: @js($isDeletable()),
                isDisabled: @js($isDisabled),
                isDownloadable: @js($isDownloadable()),
                isMultiple: @js($isMultiple),
                isOpenable: @js($isOpenable()),
                isPasteable: @js($isPasteable()),
                isPreviewable: @js($isPreviewable()),
                isReorderable: @js($isReorderable()),
                itemPanelAspectRatio: @js($getItemPanelAspectRatio()),
                loadingIndicatorPosition: @js($getLoadingIndicatorPosition()),
                locale: @js(app()->getLocale()),
                panelAspectRatio: @js($getPanelAspectRatio()),
                panelLayout: @js($getPanelLayout()),
                placeholder: @js($getPlaceholder()),
                maxFiles: @js($maxFiles = $getMaxFiles()),
                maxFilesValidationMessage: @js($maxFiles ? trans_choice('validation.max.array', $maxFiles, ['attribute' => $getValidationAttribute(), 'max' => $maxFiles]) : null),
                maxSize: @js(($size = $getMaxSize()) ? "{$size}KB" : null),
                minSize: @js(($size = $getMinSize()) ? "{$size}KB" : null),
                mimeTypeMap: @js($getMimeTypeMap()),
                maxParallelUploads: @js($getMaxParallelUploads()),
                removeUploadedFileUsing: async (fileKey) => {
                    return await $wire.callSchemaComponentMethod(
                        @js($key),
                        'removeUploadedFile',
                        { fileKey },
                    )
                },
                removeUploadedFileButtonPosition: @js($getRemoveUploadedFileButtonPosition()),
                reorderUploadedFilesUsing: async (fileKeys) => {
                    return await $wire.callSchemaComponentMethod(
                        @js($key),
                        'reorderUploadedFiles',
                        { fileKeys },
                    )
                },
                shouldAppendFiles: @js($shouldAppendFiles()),
                shouldOrientImageFromExif: @js($shouldOrientImagesFromExif()),
                shouldTransformImage: @js($imageCropAspectRatio || $imageResizeTargetHeight || $imageResizeTargetWidth),
                state: $wire.{{ $applyStateBindingModifiers("\$entangle('{$statePath}')") }},
                uploadButtonPosition: @js($getUploadButtonPosition()),
                uploadingMessage: @js($getUploadingMessage()),
                uploadProgressIndicatorPosition: @js($getUploadProgressIndicatorPosition()),
                uploadUsing: (fileKey, file, success, error, progress) => {
                    $wire.upload(
                        `{{ $statePath }}.${fileKey}`,
                        file,
                        () => {
                            success(fileKey)
                        },
                        error,
                        (progressEvent) => {
                            progress(true, progressEvent.detail.progress, 100)
                        },
                    )
                },
                hasAnnotation: @js($hasAnnotation),
                annotationTools: @js($annotationConfig['tools'] ?? []),
                annotationColors: @js($annotationConfig['colors'] ?? []),
                annotationStrokeWidth: @js($annotationConfig['strokeWidth'] ?? 3),
                annotationToolbarPosition: @js($annotationConfig['toolbarPosition'] ?? 'bottom'),
                annotationDefaultColor: @js($annotationConfig['defaultColor'] ?? '#EF4444'),
            })"
        @else
            x-load
            x-load-src="{{ \Filament\Support\Facades\FilamentAsset::getAlpineComponentSrc('file-upload', 'filament/forms') }}"
            x-data="fileUploadFormComponent({
                acceptedFileTypes: @js($getAcceptedFileTypes()),
                imageEditorEmptyFillColor: @js($getImageEditorEmptyFillColor()),
                imageEditorMode: @js($getImageEditorMode()),
                imageEditorViewportHeight: @js($getImageEditorViewportHeight()),
                imageEditorViewportWidth: @js($getImageEditorViewportWidth()),
                deleteUploadedFileUsing: async (fileKey) => {
                    return await $wire.callSchemaComponentMethod(
                        @js($key),
                        'deleteUploadedFile',
                        { fileKey },
                    )
                },
                getUploadedFilesUsing: async () => {
                    return await $wire.callSchemaComponentMethod(
                        @js($key),
                        'getUploadedFiles',
                    )
                },
                hasImageEditor: @js($hasImageEditor),
                hasCircleCropper: @js($hasCircleCropper),
                canEditSvgs: @js($canEditSvgs()),
                isSvgEditingConfirmed: @js($isSvgEditingConfirmed()),
                confirmSvgEditingMessage: @js(__('filament-forms::components.file_upload.editor.svg.messages.confirmation')),
                disabledSvgEditingMessage: @js(__('filament-forms::components.file_upload.editor.svg.messages.disabled')),
                imageCropAspectRatio: @js($imageCropAspectRatio),
                imagePreviewHeight: @js($getImagePreviewHeight()),
                imageResizeMode: @js($getImageResizeMode()),
                imageResizeTargetHeight: @js($imageResizeTargetHeight),
                imageResizeTargetWidth: @js($imageResizeTargetWidth),
                imageResizeUpscale: @js($getImageResizeUpscale()),
                isAvatar: @js($isAvatar),
                isDeletable: @js($isDeletable()),
                isDisabled: @js($isDisabled),
                isDownloadable: @js($isDownloadable()),
                isMultiple: @js($isMultiple),
                isOpenable: @js($isOpenable()),
                isPasteable: @js($isPasteable()),
                isPreviewable: @js($isPreviewable()),
                isReorderable: @js($isReorderable()),
                itemPanelAspectRatio: @js($getItemPanelAspectRatio()),
                loadingIndicatorPosition: @js($getLoadingIndicatorPosition()),
                locale: @js(app()->getLocale()),
                panelAspectRatio: @js($getPanelAspectRatio()),
                panelLayout: @js($getPanelLayout()),
                placeholder: @js($getPlaceholder()),
                maxFiles: @js($maxFiles = $getMaxFiles()),
                maxFilesValidationMessage: @js($maxFiles ? trans_choice('validation.max.array', $maxFiles, ['attribute' => $getValidationAttribute(), 'max' => $maxFiles]) : null),
                maxSize: @js(($size = $getMaxSize()) ? "{$size}KB" : null),
                minSize: @js(($size = $getMinSize()) ? "{$size}KB" : null),
                mimeTypeMap: @js($getMimeTypeMap()),
                maxParallelUploads: @js($getMaxParallelUploads()),
                removeUploadedFileUsing: async (fileKey) => {
                    return await $wire.callSchemaComponentMethod(
                        @js($key),
                        'removeUploadedFile',
                        { fileKey },
                    )
                },
                removeUploadedFileButtonPosition: @js($getRemoveUploadedFileButtonPosition()),
                reorderUploadedFilesUsing: async (fileKeys) => {
                    return await $wire.callSchemaComponentMethod(
                        @js($key),
                        'reorderUploadedFiles',
                        { fileKeys },
                    )
                },
                shouldAppendFiles: @js($shouldAppendFiles()),
                shouldOrientImageFromExif: @js($shouldOrientImagesFromExif()),
                shouldTransformImage: @js($imageCropAspectRatio || $imageResizeTargetHeight || $imageResizeTargetWidth),
                state: $wire.{{ $applyStateBindingModifiers("\$entangle('{$statePath}')") }},
                uploadButtonPosition: @js($getUploadButtonPosition()),
                uploadingMessage: @js($getUploadingMessage()),
                uploadProgressIndicatorPosition: @js($getUploadProgressIndicatorPosition()),
                uploadUsing: (fileKey, file, success, error, progress) => {
                    $wire.upload(
                        `{{ $statePath }}.${fileKey}`,
                        file,
                        () => {
                            success(fileKey)
                        },
                        error,
                        (progressEvent) => {
                            progress(true, progressEvent.detail.progress, 100)
                        },
                    )
                },
            })"
        @endif
        wire:ignore
        wire:key="{{ $livewireKey }}.{{
            substr(md5(serialize([
                $isDisabled,
                $hasAnnotation,
            ])), 0, 64)
        }}"
        {{
            $attributes
                ->merge([
                    'aria-labelledby' => "{$id}-label",
                    'id' => $id,
                    'role' => 'group',
                ], escape: false)
                ->merge($getExtraAttributes(), escape: false)
                ->merge($getExtraAlpineAttributes(), escape: false)
                ->class([
                    'fi-fo-file-upload',
                    'fi-fo-file-upload-avatar' => $isAvatar,
                    'fi-fo-annotatable-file-upload' => $hasAnnotation,
                    ($alignment instanceof Alignment) ? "fi-align-{$alignment->value}" : $alignment,
                ])
        }}
    >
        <div class="fi-fo-file-upload-input-ctn">
            <input
                x-ref="input"
                {{
                    $getExtraInputAttributeBag()
                        ->merge([
                            'aria-labelledby' => "{$id}-label",
                            'disabled' => $isDisabled,
                            'multiple' => $isMultiple,
                            'type' => 'file',
                        ], escape: false)
                }}
            />
        </div>

        <div
            x-show="error"
            x-text="error"
            x-cloak
            class="fi-fo-file-upload-error-message"
        ></div>

        @if ($hasImageEditor && (! $isDisabled))
            <div
                x-show="isEditorOpen"
                x-cloak
                x-on:click.stop=""
                x-trap.noscroll="isEditorOpen"
                x-on:keydown.escape.prevent.stop="closeEditor"
                @class([
                    'fi-fo-file-upload-editor',
                    'fi-fo-file-upload-editor-circle-cropper' => $hasCircleCropper,
                    'fi-fo-annotatable-editor' => $hasAnnotation,
                ])
            >
                <div
                    aria-hidden="true"
                    class="fi-fo-file-upload-editor-overlay"
                ></div>

                <div class="fi-fo-file-upload-editor-window">
                    <div class="fi-fo-file-upload-editor-image-ctn">
                        {{-- Cropper image - hidden when annotating --}}
                        <img
                            x-ref="editor"
                            x-show="!isAnnotating"
                            class="fi-fo-file-upload-editor-image"
                        />

                        @if ($hasAnnotation)
                            {{-- Annotation container - markerjs2 renders inline within this container --}}
                            <div
                                x-ref="annotationContainer"
                                x-show="isAnnotating"
                                x-cloak
                                class="fi-fo-annotation-container"
                            >
                                {{-- Annotation image - markerjs2 attaches to this --}}
                                <img
                                    x-ref="annotationImage"
                                    class="fi-fo-file-upload-editor-image fi-fo-annotation-image"
                                />
                            </div>
                        @endif
                    </div>

                    <div class="fi-fo-file-upload-editor-control-panel">
                        <div class="fi-fo-file-upload-editor-control-panel-main">

                            {{-- Crop Controls Section --}}
                            <div x-show="!isAnnotating">
                                <div class="fi-fo-file-upload-editor-control-panel-group">
                                    @foreach ([
                                        [
                                            'label' => __('filament-forms::components.file_upload.editor.fields.x_position.label'),
                                            'ref' => 'xPositionInput',
                                            'unit' => __('filament-forms::components.file_upload.editor.fields.x_position.unit'),
                                            'alpineSaveHandler' => 'editor.setData({...editor.getData(true), x: +$el.value})',
                                        ],
                                        [
                                            'label' => __('filament-forms::components.file_upload.editor.fields.y_position.label'),
                                            'ref' => 'yPositionInput',
                                            'unit' => __('filament-forms::components.file_upload.editor.fields.y_position.unit'),
                                            'alpineSaveHandler' => 'editor.setData({...editor.getData(true), y: +$el.value})',
                                        ],
                                        [
                                            'label' => __('filament-forms::components.file_upload.editor.fields.width.label'),
                                            'ref' => 'widthInput',
                                            'unit' => __('filament-forms::components.file_upload.editor.fields.width.unit'),
                                            'alpineSaveHandler' => 'editor.setData({...editor.getData(true), width: +$el.value})',
                                        ],
                                        [
                                            'label' => __('filament-forms::components.file_upload.editor.fields.height.label'),
                                            'ref' => 'heightInput',
                                            'unit' => __('filament-forms::components.file_upload.editor.fields.height.unit'),
                                            'alpineSaveHandler' => 'editor.setData({...editor.getData(true), height: +$el.value})',
                                        ],
                                        [
                                            'label' => __('filament-forms::components.file_upload.editor.fields.rotation.label'),
                                            'ref' => 'rotationInput',
                                            'unit' => __('filament-forms::components.file_upload.editor.fields.rotation.unit'),
                                            'alpineSaveHandler' => 'editor.rotateTo(+$el.value)',
                                        ],
                                    ] as $input)
                                        <label>
                                            <x-filament::input.wrapper>
                                                <x-slot name="prefix">
                                                    {{ $input['label'] }}
                                                </x-slot>

                                                <input
                                                    x-on:keyup.enter.prevent.stop="editor && {!! $input['alpineSaveHandler'] !!}"
                                                    x-on:blur="editor && {!! $input['alpineSaveHandler'] !!}"
                                                    x-ref="{{ $input['ref'] }}"
                                                    x-on:keydown.enter.prevent
                                                    type="text"
                                                    class="fi-input"
                                                />

                                                <x-slot name="suffix">
                                                    {{ $input['unit'] }}
                                                </x-slot>
                                            </x-filament::input.wrapper>
                                        </label>
                                    @endforeach
                                </div>

                                <div class="fi-fo-file-upload-editor-control-panel-group">
                                    @foreach ($getImageEditorActions() as $groupedActions)
                                        <div class="fi-btn-group">
                                            @foreach ($groupedActions as $action)
                                                <button
                                                    aria-label="{{ $action['label'] }}"
                                                    type="button"
                                                    x-on:click.prevent.stop="{{ $action['alpineClickHandler'] }}"
                                                    x-tooltip="{ content: @js($action['label']), theme: $store.theme }"
                                                    class="fi-btn"
                                                >
                                                    {{ $action['iconHtml'] }}
                                                </button>
                                            @endforeach
                                        </div>
                                    @endforeach
                                </div>

                                @if (count($aspectRatios = $getImageEditorAspectRatiosForJs()))
                                    <div class="fi-fo-file-upload-editor-control-panel-group">
                                        <div class="fi-fo-file-upload-editor-control-panel-group-title">
                                            {{ __('filament-forms::components.file_upload.editor.aspect_ratios.label') }}
                                        </div>

                                        @foreach (collect($aspectRatios)->chunk(5) as $ratiosChunk)
                                            <div class="fi-btn-group">
                                                @foreach ($ratiosChunk as $label => $ratio)
                                                    <button
                                                        type="button"
                                                        x-on:click.prevent.stop="
                                                            currentRatio = @js($label) {!! ';' !!}
                                                            editor.setAspectRatio(@js($ratio))
                                                        "
                                                        x-tooltip="{ content: @js(__('filament-forms::components.file_upload.editor.actions.set_aspect_ratio.label', ['ratio' => $label])), theme: $store.theme }"
                                                        x-bind:class="{ 'fi-active': currentRatio === @js($label) }"
                                                        class="fi-btn"
                                                    >
                                                        {{ $label }}
                                                    </button>
                                                @endforeach
                                            </div>
                                        @endforeach
                                    </div>
                                @endif
                            </div>

                            @if ($hasAnnotation)
                                {{-- Annotation Tools Section --}}
                                <div class="fi-fo-annotation-tools-section">
                                    <div class="fi-fo-file-upload-editor-control-panel-group">
                                        <div class="fi-fo-file-upload-editor-control-panel-group-title fi-annotation-title">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="fi-annotation-title-icon">
                                                <path d="M2.695 14.763l-1.262 3.154a.5.5 0 00.65.65l3.155-1.262a4 4 0 001.343-.885L17.5 5.5a2.121 2.121 0 00-3-3L3.58 13.42a4 4 0 00-.885 1.343z" />
                                            </svg>
                                            {{ __('Annotate') }}

                                            {{-- Annotation count badge --}}
                                            <span
                                                x-show="annotationCount > 0"
                                                x-text="annotationCount"
                                                class="fi-annotation-count"
                                            ></span>
                                        </div>

                                        {{-- Annotation tool buttons --}}
                                        <div class="fi-annotation-tools-grid">
                                            @php
                                                $toolIcons = [
                                                    'ArrowMarker' => '<path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />',
                                                    'FrameMarker' => '<path stroke-linecap="round" stroke-linejoin="round" d="M5.25 7.5A2.25 2.25 0 017.5 5.25h9a2.25 2.25 0 012.25 2.25v9a2.25 2.25 0 01-2.25 2.25h-9a2.25 2.25 0 01-2.25-2.25v-9z" />',
                                                    'TextMarker' => '<path stroke-linecap="round" stroke-linejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />',
                                                    'HighlightMarker' => '<path stroke-linecap="round" stroke-linejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />',
                                                    'CalloutMarker' => '<path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />',
                                                    'EllipseMarker' => '<circle cx="12" cy="12" r="9" stroke-width="1.5" fill="none" />',
                                                    'FreehandMarker' => '<path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />',
                                                    'LineMarker' => '<path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5l15-15" />',
                                                    'CoverMarker' => '<path stroke-linecap="round" stroke-linejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />',
                                                ];

                                                $toolLabels = [
                                                    'ArrowMarker' => __('Arrow'),
                                                    'FrameMarker' => __('Rectangle'),
                                                    'TextMarker' => __('Text'),
                                                    'HighlightMarker' => __('Highlight'),
                                                    'CalloutMarker' => __('Callout'),
                                                    'EllipseMarker' => __('Ellipse'),
                                                    'FreehandMarker' => __('Freehand'),
                                                    'LineMarker' => __('Line'),
                                                    'CoverMarker' => __('Cover'),
                                                ];

                                                $configuredTools = $annotationConfig['tools'] ?? array_keys($toolIcons);
                                            @endphp

                                            @foreach ($configuredTools as $tool)
                                                @if (isset($toolIcons[$tool]))
                                                    <button
                                                        type="button"
                                                        x-on:click.prevent.stop="activateAnnotationTool('{{ $tool }}')"
                                                        x-bind:class="{ 'fi-active': activeAnnotationTool === '{{ $tool }}' && isAnnotating }"
                                                        x-tooltip="{ content: '{{ $toolLabels[$tool] ?? $tool }}', theme: $store.theme }"
                                                        class="fi-annotation-tool-btn"
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="fi-annotation-tool-icon">
                                                            {!! $toolIcons[$tool] !!}
                                                        </svg>
                                                    </button>
                                                @endif
                                            @endforeach
                                        </div>

                                        {{-- Color picker --}}
                                        <div class="fi-annotation-colors" x-show="isAnnotating">
                                            <div class="fi-fo-file-upload-editor-control-panel-group-title">
                                                {{ __('Color') }}
                                            </div>
                                            <div class="fi-annotation-color-grid">
                                                @foreach ($annotationConfig['colors'] ?? ['#EF4444', '#F97316', '#10B981', '#3B82F6', '#000000', '#FFFFFF'] as $color)
                                                    <button
                                                        type="button"
                                                        x-on:click.prevent.stop="setAnnotationColor('{{ $color }}')"
                                                        x-bind:class="{ 'fi-active': annotationColor === '{{ $color }}' }"
                                                        class="fi-annotation-color-btn"
                                                        style="background-color: {{ $color }}; {{ $color === '#FFFFFF' ? 'border: 1px solid #d1d5db;' : '' }}"
                                                        x-tooltip="{ content: '{{ $color }}', theme: $store.theme }"
                                                    ></button>
                                                @endforeach
                                            </div>
                                        </div>

                                        {{-- Done annotating button --}}
                                        <div x-show="isAnnotating" class="fi-annotation-done-section">
                                            <button
                                                type="button"
                                                x-on:click.prevent.stop="finishAnnotating()"
                                                class="fi-annotation-done-btn"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="fi-annotation-done-icon">
                                                    <path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" />
                                                </svg>
                                                {{ __('Done Annotating') }}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            @endif

                        </div>

                        <div class="fi-fo-file-upload-editor-control-panel-footer">
                            <button
                                type="button"
                                x-on:click.prevent="closeEditor()"
                                class="fi-btn"
                            >
                                {{ __('filament-forms::components.file_upload.editor.actions.cancel.label') }}
                            </button>

                            <button
                                type="button"
                                x-on:click.prevent.stop="resetEditor()"
                                x-show="!isAnnotating"
                                {{
                                    (new \Illuminate\View\ComponentAttributeBag)
                                        ->color(\Filament\Support\View\Components\ButtonComponent::class, 'danger')
                                        ->class(['fi-btn fi-fo-file-upload-editor-control-panel-reset-action'])
                                }}
                            >
                                {{ __('filament-forms::components.file_upload.editor.actions.reset.label') }}
                            </button>

                            <button
                                type="button"
                                x-on:click.prevent="saveEditor"
                                {{
                                    (new \Illuminate\View\ComponentAttributeBag)
                                        ->color(\Filament\Support\View\Components\ButtonComponent::class, 'success')
                                        ->class(['fi-btn'])
                                }}
                            >
                                {{ __('filament-forms::components.file_upload.editor.actions.save.label') }}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        @endif
    </div>
</x-dynamic-component>
