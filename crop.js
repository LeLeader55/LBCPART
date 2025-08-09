const fs = require('fs');
const path = require('path');
const Jimp = require('jimp');

// Function to get a random float between min and max
function getRandomFloat(min, max) {
    return Math.random() * (max - min) + min;
}

// Function to get a random color
function getRandomColor() {
    const r = Math.floor(getRandomFloat(0, 256));
    const g = Math.floor(getRandomFloat(0, 256));
    const b = Math.floor(getRandomFloat(0, 256));
    return Jimp.rgbaToInt(r, g, b, 255); // Full opacity
}

// Function to adjust brightness and contrast randomly
function adjustImage(image) {
    const brightness = getRandomFloat(-0.3, 0.3); // Random brightness adjustment between -30% and +30%
    const contrast = getRandomFloat(-0.3, 0.3);   // Random contrast adjustment between -30% and +30%

    image.brightness(brightness);
    image.contrast(contrast);

    // Apply a sharpness filter randomly
    if (Math.random() > 0.5) {
        image.convolute([
            [ 0, -1,  0 ],
            [-1,  5, -1 ],
            [ 0, -1,  0 ]
        ]);
    }

    return image;
}

// Function to resize, crop, and randomly position the image on a fixed canvas
async function resizeAndCropImage(imagePath, outputDir, outputFileName, canvasWidth, canvasHeight) {
    const image = await Jimp.read(imagePath);
    const originalWidth = image.bitmap.width;
    const originalHeight = image.bitmap.height;

    // Calculate maximum crop values (20% of each dimension)
    const maxCropWidth = Math.floor(originalWidth * 0.2);
    const maxCropHeight = Math.floor(originalHeight * 0.2);

    // Random crop values
    const cropLeft = Math.floor(getRandomFloat(0, maxCropWidth));
    const cropTop = Math.floor(getRandomFloat(0, maxCropHeight));
    const cropRight = Math.floor(getRandomFloat(0, maxCropWidth));
    const cropBottom = Math.floor(getRandomFloat(0, maxCropHeight));

    // Calculate new dimensions after crop
    const cropWidth = originalWidth - cropLeft - cropRight;
    const cropHeight = originalHeight - cropTop - cropBottom;

    // Crop the image
    image.crop(cropLeft, cropTop, cropWidth, cropHeight);

    // Resize the image while maintaining aspect ratio to fit within the canvas
    image.contain(canvasWidth, canvasHeight);

    // Adjust brightness and contrast randomly
    adjustImage(image);

    // Create a blank canvas with a random background color
    const randomColor = getRandomColor();
    const canvas = new Jimp(canvasWidth, canvasHeight, randomColor);

    // Calculate position to center the image
    const x = (canvasWidth - image.bitmap.width) / 2;
    const y = (canvasHeight - image.bitmap.height) / 2;

    // Composite the image onto the canvasse
    canvas.composite(image, x, y);

    const outputFilePath = path.join(outputDir, outputFileName);
    await canvas.writeAsync(outputFilePath);
    console.log(`Image saved to ${outputFilePath}`);
}

// Main function
async function main(imagePath, outputDir, outputFileName) {
    const canvasWidth = 800;  // Set your desired canvas width
    const canvasHeight = 600; // Set your desired canvas height

    // Ensure the output directory exists
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir);
    }

    await resizeAndCropImage(imagePath, outputDir, outputFileName, canvasWidth, canvasHeight);
}

// Export the main function
module.exports = main;
