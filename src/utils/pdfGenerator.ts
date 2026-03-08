import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

/**
 * Converts an array of image data URLs into a single PDF document.
 * @param images Array of base64 image data URLs.
 * @param quality 'low', 'medium', or 'high' quality setting.
 * @param showPageNumbers Whether to embed page numbers.
 * @param customPageNumbers Optional array of custom page numbers to use.
 * @returns Blob of the generated PDF.
 */
export async function generatePDF(
  images: string[], 
  quality: 'low' | 'medium' | 'high' = 'high',
  showPageNumbers: boolean = false,
  customPageNumbers?: (string | undefined)[]
): Promise<Blob> {
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  for (let i = 0; i < images.length; i++) {
    const imageUrl = images[i];
    let finalImageUrl = imageUrl;

    // Apply quality-based downscaling
    if (quality === 'medium') {
      finalImageUrl = await downscaleImage(imageUrl, 0.7, 0.6); // 70% size, 60% quality
    } else if (quality === 'low') {
      finalImageUrl = await downscaleImage(imageUrl, 0.4, 0.4); // 40% size, 40% quality
    }

    // Extract base64 data
    const base64Data = finalImageUrl.split(',')[1];
    const imageBytes = Uint8Array.from(atob(base64Data), (c) => c.charCodeAt(0));

    let image;
    if (finalImageUrl.startsWith('data:image/jpeg') || finalImageUrl.startsWith('data:image/jpg')) {
      image = await pdfDoc.embedJpg(imageBytes);
    } else if (finalImageUrl.startsWith('data:image/png')) {
      image = await pdfDoc.embedPng(imageBytes);
    } else {
      image = await pdfDoc.embedJpg(imageBytes);
    }

    const { width, height } = image.scale(1);
    const page = pdfDoc.addPage([width, height]);
    page.drawImage(image, {
      x: 0,
      y: 0,
      width,
      height,
    });

    if (showPageNumbers) {
      const pageNum = customPageNumbers?.[i] || (i + 1).toString();
      const text = `Page ${pageNum} of ${images.length}`;
      const fontSize = Math.max(10, height * 0.02); // Responsive font size
      const textWidth = font.widthOfTextAtSize(text, fontSize);
      
      // Draw a small background for better readability
      page.drawRectangle({
        x: width / 2 - textWidth / 2 - 10,
        y: 10,
        width: textWidth + 20,
        height: fontSize + 10,
        color: rgb(0, 0, 0),
        opacity: 0.5,
      });

      page.drawText(text, {
        x: width / 2 - textWidth / 2,
        y: 15,
        size: fontSize,
        font: font,
        color: rgb(1, 1, 1),
      });
    }
  }

  const pdfBytes = await pdfDoc.save();
  return new Blob([pdfBytes], { type: 'application/pdf' });
}

/**
 * Downscales an image using a canvas.
 */
async function downscaleImage(dataUrl: string, scale: number, quality: number): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }

      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.src = dataUrl;
  });
}
