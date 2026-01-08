/**
 * Filament Annotatable File Upload Component
 *
 * Extends Filament's file-upload with integrated image annotation using markerjs2.
 * Provides a unified editor with crop controls and annotation tools in one panel.
 */

import * as FilePond from 'filepond'
import Cropper from 'cropperjs'
import mime from 'mime'
import FilePondPluginFileValidateSize from 'filepond-plugin-file-validate-size'
import FilePondPluginFileValidateType from 'filepond-plugin-file-validate-type'
import FilePondPluginImageCrop from 'filepond-plugin-image-crop'
import FilePondPluginImageEdit from 'filepond-plugin-image-edit'
import FilePondPluginImageExifOrientation from 'filepond-plugin-image-exif-orientation'
import FilePondPluginImagePreview from 'filepond-plugin-image-preview'
import FilePondPluginImageResize from 'filepond-plugin-image-resize'
import FilePondPluginImageTransform from 'filepond-plugin-image-transform'
import FilePondPluginMediaPreview from 'filepond-plugin-media-preview'
import * as markerjs2 from 'markerjs2'
import '../css/annotatable-file-upload.css'

// Register FilePond plugins
FilePond.registerPlugin(FilePondPluginFileValidateSize)
FilePond.registerPlugin(FilePondPluginFileValidateType)
FilePond.registerPlugin(FilePondPluginImageCrop)
FilePond.registerPlugin(FilePondPluginImageEdit)
FilePond.registerPlugin(FilePondPluginImageExifOrientation)
FilePond.registerPlugin(FilePondPluginImagePreview)
FilePond.registerPlugin(FilePondPluginImageResize)
FilePond.registerPlugin(FilePondPluginImageTransform)
FilePond.registerPlugin(FilePondPluginMediaPreview)

window.FilePond = FilePond
window.markerjs2 = markerjs2

// Import locales
import am from 'filepond/locale/am-et'
import ar from 'filepond/locale/ar-ar'
import az from 'filepond/locale/az-az'
import ca from 'filepond/locale/ca-ca'
import ckb from 'filepond/locale/ku-ckb'
import cs from 'filepond/locale/cs-cz'
import da from 'filepond/locale/da-dk'
import de from 'filepond/locale/de-de'
import el from 'filepond/locale/el-el'
import en from 'filepond/locale/en-en'
import es from 'filepond/locale/es-es'
import fa from 'filepond/locale/fa_ir'
import fi from 'filepond/locale/fi-fi'
import fr from 'filepond/locale/fr-fr'
import he from 'filepond/locale/he-he'
import hr from 'filepond/locale/hr-hr'
import hu from 'filepond/locale/hu-hu'
import id from 'filepond/locale/id-id'
import it from 'filepond/locale/it-it'
import ja from 'filepond/locale/ja-ja'
import km from 'filepond/locale/km-km'
import ko from 'filepond/locale/ko-kr'
import lt from 'filepond/locale/lt-lt'
import lus from 'filepond/locale/lus-lus'
import lv from 'filepond/locale/lv-lv'
import nb from 'filepond/locale/no_nb'
import nl from 'filepond/locale/nl-nl'
import pl from 'filepond/locale/pl-pl'
import pt from 'filepond/locale/pt-pt'
import pt_BR from 'filepond/locale/pt-br'
import ro from 'filepond/locale/ro-ro'
import ru from 'filepond/locale/ru-ru'
import sk from 'filepond/locale/sk-sk'
import sv from 'filepond/locale/sv_se'
import tr from 'filepond/locale/tr-tr'
import uk from 'filepond/locale/uk-ua'
import vi from 'filepond/locale/vi-vi'
import zh_CN from 'filepond/locale/zh-cn'
import zh_HK from 'filepond/locale/zh-hk'
import zh_TW from 'filepond/locale/zh-tw'

const locales = {
    am, ar, az, ca, ckb, cs, da, de, el, en, es, fa, fi, fr, he, hr, hu, id, it, ja,
    km, ko, lt, lus, lv, nb, nl, pl, pt, pt_BR, ro, ru, sk, sv, tr, uk, vi, zh_CN, zh_HK, zh_TW,
}

export default function annotatableFileUploadFormComponent({
    // Annotation-specific config
    hasAnnotation = false,
    annotationTools = [],
    annotationColors = [],
    annotationStrokeWidth = 3,
    annotationToolbarPosition = 'bottom',
    annotationDefaultColor = '#EF4444',

    // All parent FileUpload config
    acceptedFileTypes,
    imageEditorEmptyFillColor,
    imageEditorMode,
    imageEditorViewportHeight,
    imageEditorViewportWidth,
    deleteUploadedFileUsing,
    isDeletable,
    isDisabled,
    getUploadedFilesUsing,
    imageCropAspectRatio,
    imagePreviewHeight,
    imageResizeMode,
    imageResizeTargetHeight,
    imageResizeTargetWidth,
    imageResizeUpscale,
    isAvatar,
    hasImageEditor,
    hasCircleCropper,
    canEditSvgs,
    isSvgEditingConfirmed,
    confirmSvgEditingMessage,
    disabledSvgEditingMessage,
    isDownloadable,
    isMultiple,
    isOpenable,
    isPasteable,
    isPreviewable,
    isReorderable,
    itemPanelAspectRatio,
    loadingIndicatorPosition,
    locale,
    maxFiles,
    maxFilesValidationMessage,
    maxSize,
    minSize,
    maxParallelUploads,
    mimeTypeMap,
    panelAspectRatio,
    panelLayout,
    placeholder,
    removeUploadedFileButtonPosition,
    removeUploadedFileUsing,
    reorderUploadedFilesUsing,
    shouldAppendFiles,
    shouldOrientImageFromExif,
    shouldTransformImage,
    state,
    uploadButtonPosition,
    uploadingMessage,
    uploadProgressIndicatorPosition,
    uploadUsing,
}) {
    return {
        // ==========================================
        // Annotation state
        // ==========================================
        isAnnotating: false,
        markerArea: null,
        annotationState: null,
        activeAnnotationTool: null,
        annotationColor: annotationDefaultColor,
        annotationCount: 0,
        originalImageDataUrl: null, // Store original image for annotation

        // ==========================================
        // Parent FileUpload state
        // ==========================================
        fileKeyIndex: {},
        pond: null,
        shouldUpdateState: true,
        state,
        lastState: null,
        error: null,
        uploadedFileIndex: {},
        isEditorOpen: false,
        editingFile: {},
        currentRatio: '',
        editor: null,

        // ==========================================
        // Initialization
        // ==========================================

        async init() {
            FilePond.setOptions(locales[locale] ?? locales['en'])

            this.pond = FilePond.create(this.$refs.input, {
                acceptedFileTypes,
                allowImageExifOrientation: shouldOrientImageFromExif,
                allowPaste: isPasteable,
                allowRemove: isDeletable,
                allowReorder: isReorderable,
                allowImagePreview: isPreviewable,
                allowVideoPreview: isPreviewable,
                allowAudioPreview: isPreviewable,
                allowImageTransform: shouldTransformImage,
                credits: false,
                files: await this.getFiles(),
                imageCropAspectRatio,
                imagePreviewHeight,
                imageResizeTargetHeight,
                imageResizeTargetWidth,
                imageResizeMode,
                imageResizeUpscale,
                imageTransformOutputStripImageHead: false,
                itemInsertLocation: shouldAppendFiles ? 'after' : 'before',
                ...(placeholder && { labelIdle: placeholder }),
                maxFiles,
                fileAttachmentsMaxFileSize: maxSize,
                minFileSize: minSize,
                ...(maxParallelUploads && { maxParallelUploads }),
                styleButtonProcessItemPosition: uploadButtonPosition,
                styleButtonRemoveItemPosition: removeUploadedFileButtonPosition,
                styleItemPanelAspectRatio: itemPanelAspectRatio,
                styleLoadIndicatorPosition: loadingIndicatorPosition,
                stylePanelAspectRatio: panelAspectRatio,
                stylePanelLayout: panelLayout,
                styleProgressIndicatorPosition: uploadProgressIndicatorPosition,
                server: {
                    load: async (source, load) => {
                        let response = await fetch(source, { cache: 'no-store' })
                        let blob = await response.blob()
                        load(blob)
                    },
                    process: (fieldName, file, metadata, load, error, progress) => {
                        this.shouldUpdateState = false
                        let fileKey = ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, (c) =>
                            (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16)
                        )
                        uploadUsing(fileKey, file, (fileKey) => {
                            this.shouldUpdateState = true
                            load(fileKey)
                        }, error, progress)
                    },
                    remove: async (source, load) => {
                        let fileKey = this.uploadedFileIndex[source] ?? null
                        if (!fileKey) return
                        await deleteUploadedFileUsing(fileKey)
                        load()
                    },
                    revert: async (uniqueFileId, load) => {
                        await removeUploadedFileUsing(uniqueFileId)
                        load()
                    },
                },
                allowImageEdit: hasImageEditor,
                imageEditEditor: {
                    open: (file) => this.loadEditor(file),
                    onconfirm: () => {},
                    oncancel: () => this.closeEditor(),
                    onclose: () => this.closeEditor(),
                },
                fileValidateTypeDetectType: (source, detectedType) => {
                    return new Promise((resolve, reject) => {
                        const extension = source.name.split('.').pop().toLowerCase()
                        const mimeType = mimeTypeMap[extension] || detectedType || mime.getType(extension)
                        mimeType ? resolve(mimeType) : reject()
                    })
                },
            })

            this.$watch('state', async () => {
                if (!this.pond || !this.shouldUpdateState || this.state === undefined) return
                if (this.state !== null && Object.values(this.state).filter((file) => file.startsWith('livewire-file:')).length) {
                    this.lastState = null
                    return
                }
                if (JSON.stringify(this.state) === this.lastState) return
                this.lastState = JSON.stringify(this.state)
                this.pond.files = await this.getFiles()
            })

            this.pond.on('reorderfiles', async (files) => {
                const orderedFileKeys = files
                    .map((file) => file.source instanceof File ? file.serverId : (this.uploadedFileIndex[file.source] ?? null))
                    .filter((fileKey) => fileKey)
                await reorderUploadedFilesUsing(shouldAppendFiles ? orderedFileKeys : orderedFileKeys.reverse())
            })

            this.pond.on('initfile', async (fileItem) => {
                if (!isDownloadable || isAvatar) return
                this.insertDownloadLink(fileItem)
            })

            this.pond.on('initfile', async (fileItem) => {
                if (!isOpenable || isAvatar) return
                this.insertOpenLink(fileItem)
            })

            this.pond.on('addfilestart', async (file) => {
                this.error = null
                if (file.status !== FilePond.FileStatus.PROCESSING_QUEUED) return
                this.dispatchFormEvent('form-processing-started', { message: uploadingMessage })
            })

            const handleFileProcessing = async () => {
                if (this.pond.getFiles().filter((file) =>
                    file.status === FilePond.FileStatus.PROCESSING || file.status === FilePond.FileStatus.PROCESSING_QUEUED
                ).length) return
                this.dispatchFormEvent('form-processing-finished')
            }

            this.pond.on('processfile', handleFileProcessing)
            this.pond.on('processfileabort', handleFileProcessing)
            this.pond.on('processfilerevert', handleFileProcessing)

            this.pond.on('warning', (warning) => {
                if (warning.body === 'Max files') this.error = maxFilesValidationMessage
            })

            if (panelLayout === 'compact circle') {
                this.pond.on('error', (error) => {
                    this.error = `${error.main}: ${error.sub}`.replace('Expects  or', 'Expects')
                })
            }

            this.pond.on('removefile', () => (this.error = null))
        },

        destroy() {
            this.destroyMarkerArea()
            this.destroyEditor()
            FilePond.destroy(this.$refs.input)
            this.pond = null
        },

        dispatchFormEvent(name, detail = {}) {
            this.$el.closest('form')?.dispatchEvent(
                new CustomEvent(name, { composed: true, cancelable: true, detail })
            )
        },

        // ==========================================
        // File Management
        // ==========================================

        async getUploadedFiles() {
            const uploadedFiles = await getUploadedFilesUsing()
            this.fileKeyIndex = uploadedFiles ?? {}
            this.uploadedFileIndex = Object.entries(this.fileKeyIndex)
                .filter(([key, value]) => value?.url)
                .reduce((obj, [key, value]) => { obj[value.url] = key; return obj }, {})
        },

        async getFiles() {
            await this.getUploadedFiles()
            let files = []
            for (const uploadedFile of Object.values(this.fileKeyIndex)) {
                if (!uploadedFile) continue
                files.push({
                    source: uploadedFile.url,
                    options: {
                        type: 'local',
                        ...(!uploadedFile.type || (isPreviewable && (/^audio/.test(uploadedFile.type) || /^image/.test(uploadedFile.type) || /^video/.test(uploadedFile.type)))
                            ? {}
                            : { file: { name: uploadedFile.name, size: uploadedFile.size, type: uploadedFile.type } }),
                    },
                })
            }
            return shouldAppendFiles ? files : files.reverse()
        },

        insertDownloadLink(file) {
            if (file.origin !== FilePond.FileOrigin.LOCAL) return
            const anchor = this.getDownloadLink(file)
            if (!anchor) return
            document.getElementById(`filepond--item-${file.id}`)?.querySelector('.filepond--file-info-main')?.prepend(anchor)
        },

        insertOpenLink(file) {
            if (file.origin !== FilePond.FileOrigin.LOCAL) return
            const anchor = this.getOpenLink(file)
            if (!anchor) return
            document.getElementById(`filepond--item-${file.id}`)?.querySelector('.filepond--file-info-main')?.prepend(anchor)
        },

        getDownloadLink(file) {
            if (!file.source) return
            const anchor = document.createElement('a')
            anchor.className = 'filepond--download-icon'
            anchor.href = file.source
            anchor.download = file.file.name
            return anchor
        },

        getOpenLink(file) {
            if (!file.source) return
            const anchor = document.createElement('a')
            anchor.className = 'filepond--open-icon'
            anchor.href = file.source
            anchor.target = '_blank'
            return anchor
        },

        // ==========================================
        // Editor Management (Cropper)
        // ==========================================

        initEditor() {
            if (isDisabled || !hasImageEditor) return

            this.editor = new Cropper(this.$refs.editor, {
                aspectRatio: imageEditorViewportWidth / imageEditorViewportHeight,
                autoCropArea: 1,
                center: true,
                crop: (event) => {
                    this.$refs.xPositionInput.value = Math.round(event.detail.x)
                    this.$refs.yPositionInput.value = Math.round(event.detail.y)
                    this.$refs.heightInput.value = Math.round(event.detail.height)
                    this.$refs.widthInput.value = Math.round(event.detail.width)
                    this.$refs.rotationInput.value = event.detail.rotate
                },
                cropBoxResizable: true,
                guides: true,
                highlight: true,
                responsive: true,
                toggleDragModeOnDblclick: true,
                viewMode: imageEditorMode,
                wheelZoomRatio: 0.02,
            })
        },

        closeEditor() {
            this.editingFile = {}
            this.isEditorOpen = false
            this.isAnnotating = false
            this.activeAnnotationTool = null
            this.annotationState = null
            this.annotationCount = 0
            this.originalImageDataUrl = null
            this.destroyMarkerArea()
            this.destroyEditor()
        },

        resetEditor() {
            if (this.editor) {
                this.editor.reset()
            }
        },

        fixImageDimensions(file, callback) {
            if (file.type !== 'image/svg+xml') return callback(file)

            const svgReader = new FileReader()
            svgReader.onload = (event) => {
                const svgElement = new DOMParser()
                    .parseFromString(event.target.result, 'image/svg+xml')
                    ?.querySelector('svg')

                if (!svgElement) return callback(file)

                const viewBoxAttribute = ['viewBox', 'ViewBox', 'viewbox'].find((attr) => svgElement.hasAttribute(attr))
                if (!viewBoxAttribute) return callback(file)

                const viewBox = svgElement.getAttribute(viewBoxAttribute).split(' ')
                if (!viewBox || viewBox.length !== 4) return callback(file)

                svgElement.setAttribute('width', parseFloat(viewBox[2]) + 'pt')
                svgElement.setAttribute('height', parseFloat(viewBox[3]) + 'pt')

                return callback(new File(
                    [new Blob([new XMLSerializer().serializeToString(svgElement)], { type: 'image/svg+xml' })],
                    file.name,
                    { type: 'image/svg+xml', _relativePath: '' }
                ))
            }
            svgReader.readAsText(file)
        },

        loadEditor(file) {
            if (isDisabled || !hasImageEditor || !file) return

            const isFileSvg = file.type === 'image/svg+xml'
            if (!canEditSvgs && isFileSvg) {
                alert(disabledSvgEditingMessage)
                return
            }
            if (isSvgEditingConfirmed && isFileSvg && !confirm(confirmSvgEditingMessage)) return

            this.fixImageDimensions(file, (editingFile) => {
                this.editingFile = editingFile
                this.initEditor()

                const reader = new FileReader()
                reader.onload = (event) => {
                    this.isEditorOpen = true
                    this.originalImageDataUrl = event.target.result // Store for annotation
                    setTimeout(() => this.editor.replace(event.target.result), 200)
                }
                reader.readAsDataURL(file)
            })
        },

        getRoundedCanvas(sourceCanvas) {
            let width = sourceCanvas.width
            let height = sourceCanvas.height
            let canvas = document.createElement('canvas')
            canvas.width = width
            canvas.height = height
            let context = canvas.getContext('2d')
            context.imageSmoothingEnabled = true
            context.drawImage(sourceCanvas, 0, 0, width, height)
            context.globalCompositeOperation = 'destination-in'
            context.beginPath()
            context.ellipse(width / 2, height / 2, width / 2, height / 2, 0, 0, 2 * Math.PI)
            context.fill()
            return canvas
        },

        destroyEditor() {
            if (this.editor && typeof this.editor.destroy === 'function') {
                this.editor.destroy()
            }
            this.editor = null
        },

        // ==========================================
        // Annotation Methods
        // ==========================================

        activateAnnotationTool(toolName) {
            if (!hasAnnotation) return

            this.activeAnnotationTool = toolName

            // If not already annotating, start annotation mode
            if (!this.isAnnotating) {
                this.startAnnotating(toolName)
            } else if (this.markerArea) {
                // Already annotating, just create a new marker of the selected type
                const MarkerType = this.getMarkerType(toolName)
                if (MarkerType) {
                    this.markerArea.createNewMarker(MarkerType)
                }
            }
        },

        startAnnotating(initialTool = null) {
            if (!hasAnnotation) return

            // Get the annotation image element
            const annotationImage = this.$refs.annotationImage
            if (!annotationImage) {
                console.error('Annotation image element not found')
                return
            }

            // Get current cropped canvas and set as annotation image source
            if (this.editor) {
                const croppedCanvas = this.editor.getCroppedCanvas()
                if (croppedCanvas) {
                    annotationImage.src = croppedCanvas.toDataURL('image/png')
                } else {
                    // Fallback to original image
                    annotationImage.src = this.originalImageDataUrl || this.$refs.editor.src
                }
            } else {
                annotationImage.src = this.originalImageDataUrl || this.$refs.editor.src
            }

            this.isAnnotating = true

            // Wait for image to load, then initialize MarkerArea
            annotationImage.onload = () => {
                this.initMarkerArea(initialTool)
            }

            // If image is already loaded (cached), trigger manually
            if (annotationImage.complete) {
                this.$nextTick(() => {
                    this.initMarkerArea(initialTool)
                })
            }
        },

        finishAnnotating() {
            if (!this.isAnnotating) return

            // Save annotation state before closing
            if (this.markerArea) {
                this.annotationState = this.markerArea.getState()
                this.annotationCount = this.annotationState?.markers?.length || 0

                // Close markerArea properly
                this.markerArea.close()
            }

            this.markerArea = null
            this.isAnnotating = false
            this.activeAnnotationTool = null
        },

        setAnnotationColor(color) {
            this.annotationColor = color

            if (this.markerArea) {
                this.markerArea.settings.defaultColor = color
                // Update color for currently selected marker if any
                if (this.markerArea.currentMarker) {
                    this.markerArea.currentMarker.strokeColor = color
                    this.markerArea.currentMarker.fillColor = color
                }
            }
        },

        getMarkerType(toolName) {
            const typeMap = {
                'ArrowMarker': markerjs2.ArrowMarker,
                'FrameMarker': markerjs2.FrameMarker,
                'FreehandMarker': markerjs2.FreehandMarker,
                'EllipseMarker': markerjs2.EllipseMarker,
                'HighlightMarker': markerjs2.HighlightMarker,
                'TextMarker': markerjs2.TextMarker,
                'CalloutMarker': markerjs2.CalloutMarker,
                'LineMarker': markerjs2.LineMarker,
                'CoverMarker': markerjs2.CoverMarker,
                'EllipseFrameMarker': markerjs2.EllipseFrameMarker,
                'MeasurementMarker': markerjs2.MeasurementMarker,
                'CurveMarker': markerjs2.CurveMarker,
            }
            return typeMap[toolName]
        },

        getAvailableMarkerTypes() {
            const typeMap = {
                'ArrowMarker': markerjs2.ArrowMarker,
                'FrameMarker': markerjs2.FrameMarker,
                'FreehandMarker': markerjs2.FreehandMarker,
                'EllipseMarker': markerjs2.EllipseMarker,
                'HighlightMarker': markerjs2.HighlightMarker,
                'TextMarker': markerjs2.TextMarker,
                'CalloutMarker': markerjs2.CalloutMarker,
                'LineMarker': markerjs2.LineMarker,
                'CoverMarker': markerjs2.CoverMarker,
                'EllipseFrameMarker': markerjs2.EllipseFrameMarker,
                'MeasurementMarker': markerjs2.MeasurementMarker,
                'CurveMarker': markerjs2.CurveMarker,
            }

            if (!annotationTools || annotationTools.length === 0) {
                return Object.values(typeMap)
            }

            return annotationTools.map(name => typeMap[name]).filter(Boolean)
        },

        initMarkerArea(initialTool = null) {
            if (!hasAnnotation) return

            const annotationImage = this.$refs.annotationImage
            if (!annotationImage) {
                console.error('Annotation image element not found')
                return
            }

            // Destroy any existing marker area
            this.destroyMarkerArea()

            // Create MarkerArea attached to the annotation image
            this.markerArea = new markerjs2.MarkerArea(annotationImage)

            // Set the target root to the annotation container so markerjs renders within our UI
            const annotationContainer = this.$refs.annotationContainer
            if (annotationContainer) {
                this.markerArea.targetRoot = annotationContainer
            }

            // Configure available marker types
            this.markerArea.availableMarkerTypes = this.getAvailableMarkerTypes()

            // Configure rendering
            this.markerArea.renderAtNaturalSize = true
            this.markerArea.renderImageType = 'image/png'
            this.markerArea.renderImageQuality = 1

            // UI Styling to match Filament
            this.markerArea.uiStyleSettings.toolboxColor = '#1f2937'
            this.markerArea.uiStyleSettings.toolboxAccentColor = '#3b82f6'
            this.markerArea.uiStyleSettings.toolbarBackgroundColor = '#1f2937'
            this.markerArea.uiStyleSettings.toolbarBackgroundHoverColor = '#374151'
            this.markerArea.uiStyleSettings.toolbarColor = '#ffffff'
            this.markerArea.uiStyleSettings.toolbarHeight = 40

            // Default marker settings
            this.markerArea.settings.defaultColor = this.annotationColor
            this.markerArea.settings.defaultStrokeWidth = annotationStrokeWidth
            this.markerArea.settings.defaultFontFamily = 'Inter, system-ui, sans-serif'

            // Color palette
            if (annotationColors.length > 0) {
                this.markerArea.settings.defaultColorSet = annotationColors
            }

            // Event handlers
            this.markerArea.addEventListener('markercreate', (event) => {
                this.annotationCount = (this.markerArea.getState()?.markers?.length || 0)
            })

            this.markerArea.addEventListener('markerdelete', (event) => {
                this.$nextTick(() => {
                    this.annotationCount = (this.markerArea.getState()?.markers?.length || 0)
                })
            })

            // Show the marker area
            this.markerArea.show()

            // Restore previous annotation state if exists
            if (this.annotationState && this.annotationState.markers?.length > 0) {
                setTimeout(() => {
                    if (this.markerArea) {
                        this.markerArea.restoreState(this.annotationState)
                        this.annotationCount = this.annotationState.markers.length
                    }
                }, 100)
            }

            // Create initial marker if tool was specified
            if (initialTool) {
                const MarkerType = this.getMarkerType(initialTool)
                if (MarkerType) {
                    setTimeout(() => {
                        if (this.markerArea) {
                            this.markerArea.createNewMarker(MarkerType)
                        }
                    }, 200)
                }
            }
        },

        destroyMarkerArea() {
            if (this.markerArea) {
                try {
                    this.markerArea.close()
                } catch (e) {
                    // Ignore close errors
                }
                this.markerArea = null
            }
        },

        // ==========================================
        // Save Logic (Crop + Annotation)
        // ==========================================

        async saveEditor() {
            if (isDisabled || !hasImageEditor) return

            // If currently annotating, finish first and get annotated image
            if (this.isAnnotating && this.markerArea) {
                // Render the annotated image
                return new Promise((resolve) => {
                    const handleRender = (event) => {
                        // Remove listener to prevent multiple calls
                        this.markerArea.removeEventListener('render', handleRender)
                        // event.dataUrl contains the annotated image
                        this.processAndSaveImage(event.dataUrl).then(resolve)
                    }
                    this.markerArea.addEventListener('render', handleRender)
                    // Small delay to ensure listener is attached
                    setTimeout(() => {
                        if (this.markerArea) {
                            this.markerArea.render()
                        }
                    }, 50)
                })
            } else if (hasAnnotation && this.annotationState?.markers?.length > 0) {
                // Not currently annotating but have saved annotations
                // Need to apply them to the cropped image
                let resultCanvas = this.editor.getCroppedCanvas({
                    fillColor: imageEditorEmptyFillColor ?? 'transparent',
                    imageSmoothingEnabled: true,
                    imageSmoothingQuality: 'high',
                })

                if (hasCircleCropper) {
                    resultCanvas = this.getRoundedCanvas(resultCanvas)
                }

                try {
                    resultCanvas = await this.applyAnnotationsToCanvas(resultCanvas)
                } catch (error) {
                    console.error('Error applying annotations:', error)
                }

                this.processAndSaveCanvas(resultCanvas)
            } else {
                // No annotations, just save cropped image
                let resultCanvas = this.editor.getCroppedCanvas({
                    fillColor: imageEditorEmptyFillColor ?? 'transparent',
                    height: imageResizeTargetHeight,
                    imageSmoothingEnabled: true,
                    imageSmoothingQuality: 'high',
                    width: imageResizeTargetWidth,
                })

                if (hasCircleCropper) {
                    resultCanvas = this.getRoundedCanvas(resultCanvas)
                }

                this.processAndSaveCanvas(resultCanvas)
            }
        },

        async processAndSaveImage(dataUrl) {
            // Convert data URL to canvas
            return new Promise((resolve) => {
                const img = new Image()
                img.onload = () => {
                    const canvas = document.createElement('canvas')
                    canvas.width = img.width
                    canvas.height = img.height
                    const ctx = canvas.getContext('2d')
                    ctx.drawImage(img, 0, 0)
                    this.processAndSaveCanvas(canvas)
                    resolve()
                }
                img.src = dataUrl
            })
        },

        processAndSaveCanvas(resultCanvas) {
            resultCanvas.toBlob(
                (croppedImage) => {
                    if (isMultiple) {
                        this.pond.removeFile(
                            this.pond.getFiles().find((uploadedFile) => uploadedFile.filename === this.editingFile.name)?.id,
                            { revert: true }
                        )
                    }

                    this.$nextTick(() => {
                        this.shouldUpdateState = false

                        let editingFileName = this.editingFile.name.slice(0, this.editingFile.name.lastIndexOf('.'))
                        let editingFileExtension = this.editingFile.name.split('.').pop()

                        if (editingFileExtension === 'svg') {
                            editingFileExtension = 'png'
                        }

                        const fileNameVersionRegex = /-v(\d+)/
                        if (fileNameVersionRegex.test(editingFileName)) {
                            editingFileName = editingFileName.replace(fileNameVersionRegex, (match, number) => `-v${Number(number) + 1}`)
                        } else {
                            editingFileName += '-v1'
                        }

                        this.pond.addFile(
                            new File([croppedImage], `${editingFileName}.${editingFileExtension}`, {
                                type: this.editingFile.type === 'image/svg+xml' || hasCircleCropper ? 'image/png' : this.editingFile.type,
                                lastModified: new Date().getTime(),
                            })
                        )
                        .then(() => this.closeEditor())
                        .catch(() => this.closeEditor())
                    })
                },
                hasCircleCropper ? 'image/png' : this.editingFile.type
            )
        },

        async applyAnnotationsToCanvas(sourceCanvas) {
            return new Promise((resolve, reject) => {
                const tempImage = new Image()
                tempImage.onload = async () => {
                    // Create a truly hidden container - use visibility:hidden and pointer-events:none
                    // to prevent any visible UI from markerjs2
                    const tempContainer = document.createElement('div')
                    tempContainer.style.cssText = 'position:fixed;left:-9999px;top:-9999px;visibility:hidden;pointer-events:none;z-index:-9999;opacity:0;'
                    tempContainer.className = 'markerjs-hidden-render'
                    document.body.appendChild(tempContainer)

                    const imgElement = document.createElement('img')
                    imgElement.src = sourceCanvas.toDataURL('image/png')
                    tempContainer.appendChild(imgElement)

                    imgElement.onload = () => {
                        try {
                            const scaledState = this.scaleAnnotationState(
                                this.annotationState,
                                this.annotationState.width,
                                this.annotationState.height,
                                tempImage.width,
                                tempImage.height
                            )

                            const tempMarkerArea = new markerjs2.MarkerArea(imgElement)

                            // Target the hidden container
                            tempMarkerArea.targetRoot = tempContainer

                            tempMarkerArea.renderAtNaturalSize = true
                            tempMarkerArea.renderImageType = 'image/png'
                            tempMarkerArea.renderImageQuality = 1

                            tempMarkerArea.addEventListener('render', (event) => {
                                const finalImage = new Image()
                                finalImage.onload = () => {
                                    const finalCanvas = document.createElement('canvas')
                                    finalCanvas.width = finalImage.width
                                    finalCanvas.height = finalImage.height
                                    const finalCtx = finalCanvas.getContext('2d')
                                    finalCtx.drawImage(finalImage, 0, 0)
                                    document.body.removeChild(tempContainer)
                                    resolve(finalCanvas)
                                }
                                finalImage.onerror = () => {
                                    document.body.removeChild(tempContainer)
                                    reject(new Error('Failed to load annotated image'))
                                }
                                finalImage.src = event.dataUrl
                            })

                            tempMarkerArea.show()
                            if (scaledState.markers?.length > 0) {
                                tempMarkerArea.restoreState(scaledState)
                            }
                            // Small delay to ensure state is restored before render
                            setTimeout(() => {
                                tempMarkerArea.render()
                            }, 50)

                        } catch (error) {
                            document.body.removeChild(tempContainer)
                            reject(error)
                        }
                    }

                    imgElement.onerror = () => {
                        document.body.removeChild(tempContainer)
                        reject(new Error('Failed to create temp image'))
                    }
                }

                tempImage.onerror = () => reject(new Error('Failed to load cropped image'))
                tempImage.src = sourceCanvas.toDataURL('image/png')
            })
        },

        scaleAnnotationState(state, originalWidth, originalHeight, newWidth, newHeight) {
            if (!state || !state.markers) return state

            const scaleX = newWidth / originalWidth
            const scaleY = newHeight / originalHeight

            return {
                ...state,
                width: newWidth,
                height: newHeight,
                markers: state.markers.map(marker => {
                    const scaledMarker = { ...marker }

                    const positionProps = ['left', 'top', 'width', 'height', 'x1', 'y1', 'x2', 'y2']
                    positionProps.forEach(prop => {
                        if (scaledMarker[prop] !== undefined) {
                            const scale = (prop.includes('x') || prop === 'left' || prop === 'width') ? scaleX : scaleY
                            scaledMarker[prop] = scaledMarker[prop] * scale
                        }
                    })

                    if (scaledMarker.visualTransformMatrix) {
                        const m = scaledMarker.visualTransformMatrix
                        if (m.e !== undefined) m.e *= scaleX
                        if (m.f !== undefined) m.f *= scaleY
                    }

                    if (scaledMarker.points && Array.isArray(scaledMarker.points)) {
                        scaledMarker.points = scaledMarker.points.map(point => ({
                            x: point.x * scaleX,
                            y: point.y * scaleY,
                        }))
                    }

                    return scaledMarker
                }),
            }
        },
    }
}
