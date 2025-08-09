const fs = require('fs');
const path = require('path');
const Jimp = require('jimp');
const GIFEncoder = require('gif-encoder-2');

// Function to get a random float between min and max
function getRandomFloat(min, max) {
    return Math.random() * (max - min) + min;
}

// Function to get a random file from a directory
function getRandomFile(dir) {
    const files = fs.readdirSync(dir).filter(file => file.endsWith('.jpg') || file.endsWith('.jpeg') || file.endsWith('.png'));
    if (files.length === 0) {
        throw new Error(`No image files found in directory: ${dir}`);
    }
    const randomIndex = Math.floor(Math.random() * files.length);
    return path.join(dir, files[randomIndex]);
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
    const brightness = getRandomFloat(-0.3, 0.3);
    const contrast = getRandomFloat(-0.3, 0.3);
    image.brightness(brightness);
    image.contrast(contrast);
    if (Math.random() > 0.5) {
        image.convolute([
            [0, -1, 0],
            [-1, 5, -1],
            [0, -1, 0]
        ]);
    }
    return image;
}

// Function to resize and crop an image
async function resizeAndCropImage(imagePath, canvasWidth, canvasHeight) {
    const image = await Jimp.read(imagePath);
    image.contain(canvasWidth, canvasHeight);
    adjustImage(image);
    const randomColor = getRandomColor();
    const canvas = new Jimp(canvasWidth, canvasHeight, randomColor);
    const x = (canvasWidth - image.bitmap.width) / 2;
    const y = (canvasHeight - image.bitmap.height) / 2;
    canvas.composite(image, x, y);
    return canvas;
}

// Function to create a GIF from three images
async function createGif(image1, image2, image3, outputFilePath) {
    const encoder = new GIFEncoder(image1.bitmap.width, image1.bitmap.height);
    encoder.setRepeat(0);
    encoder.setDelay(500);
    encoder.start();
    encoder.addFrame(image1.bitmap.data);
    encoder.addFrame(image2.bitmap.data);
    encoder.addFrame(image3.bitmap.data);
    encoder.finish();
    fs.writeFileSync(outputFilePath, encoder.out.getData());
}

// Main function
async function main(imagePath1, imagePath2, outputDir, outputFileName) {
    const canvasWidth = 800;
    const canvasHeight = 600;
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir);
    }
    const image1 = await resizeAndCropImage(imagePath1, canvasWidth, canvasHeight);
    const image2 = await Jimp.read(imagePath2);
    image2.resize(canvasWidth, canvasHeight);
    const image3Path = getRandomFile(path.dirname(imagePath2));
    const image3 = await Jimp.read(image3Path);
    image3.resize(canvasWidth, canvasHeight);
    const gifOutputFilePath = path.join(outputDir, outputFileName);
    await createGif(image1, image2, image3, gifOutputFilePath);
    console.log(`GIF saved to ${gifOutputFilePath}`);
}

module.exports = main;
