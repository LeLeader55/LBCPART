const resizeAndCropImage = require('./crop');

// Define the image path, output directory, and output file name
const imagePath = 'G:/Mon Drive/FB/FB MARKETPLACE/portable/poele/poele (1).jpg'; // Path to the specific image to modify
const outputDir = './cropped_images'; // Directory to save the positioned images
const outputFileName = 'positioned_image.jpg'; // Fixed output file name

// Call the main function from cropre.js with the specified paths
resizeAndCropImage(imagePath, outputDir, outputFileName).catch(err => {
    console.error(err);
});
