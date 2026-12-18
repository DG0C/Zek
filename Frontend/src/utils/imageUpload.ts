export const MAX_PROPERTY_IMAGES = 6
export const MAX_RAW_IMAGE_BYTES = 15 * 1024 * 1024

const MAX_OUTPUT_WIDTH = 1280
const MAX_OUTPUT_HEIGHT = 960
const JPEG_QUALITY = 0.78

const ACCEPTED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/heic",
  "image/heif",
])

export interface ProcessedImageResult {
  dataUrl: string
  fileName: string
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result)
      } else {
        reject(new Error(`Unable to read "${file.name}".`))
      }
    }
    reader.onerror = () => {
      reject(new Error(`Failed to read "${file.name}".`))
    }
    reader.readAsDataURL(file)
  })
}

function loadImageElement(
  src: string,
  fileName: string,
): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => {
      reject(
        new Error(
          `Could not decode "${fileName}". Try JPG, PNG, or WebP from your device.`,
        ),
      )
    }
    img.src = src
  })
}

/**
 * Validates, resizes (max 1280x960), and compresses a device-selected photo into
 * a compact JPEG data URL suitable for persistent storage and Vercel API payloads.
 */
export async function processDeviceImageFile(
  file: File,
): Promise<ProcessedImageResult> {
  const isImageType =
    ACCEPTED_IMAGE_TYPES.has(file.type.toLowerCase()) ||
    file.type.toLowerCase().startsWith("image/")

  if (!isImageType) {
    throw new Error(
      `"${file.name}" is not a supported image file. Choose JPG, PNG, or WebP.`,
    )
  }

  if (file.size > MAX_RAW_IMAGE_BYTES) {
    throw new Error(
      `"${file.name}" exceeds the 15 MB file size limit. Please choose a smaller photo.`,
    )
  }

  const rawDataUrl = await readFileAsDataUrl(file)

  try {
    const img = await loadImageElement(rawDataUrl, file.name)
    const width = img.naturalWidth || img.width
    const height = img.naturalHeight || img.height

    if (!width || !height) {
      return { dataUrl: rawDataUrl, fileName: file.name }
    }

    const scale = Math.min(
      1,
      MAX_OUTPUT_WIDTH / width,
      MAX_OUTPUT_HEIGHT / height,
    )
    const targetWidth = Math.max(1, Math.round(width * scale))
    const targetHeight = Math.max(1, Math.round(height * scale))

    const canvas = document.createElement("canvas")
    canvas.width = targetWidth
    canvas.height = targetHeight

    const ctx = canvas.getContext("2d")
    if (!ctx) {
      return { dataUrl: rawDataUrl, fileName: file.name }
    }

    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, targetWidth, targetHeight)
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight)

    const compressed = canvas.toDataURL("image/jpeg", JPEG_QUALITY)
    if (compressed.startsWith("data:image/")) {
      return { dataUrl: compressed, fileName: file.name }
    }
    return { dataUrl: rawDataUrl, fileName: file.name }
  } catch (err) {
    if (err instanceof Error && err.message.includes("Could not decode")) {
      throw err
    }
    return { dataUrl: rawDataUrl, fileName: file.name }
  }
}
