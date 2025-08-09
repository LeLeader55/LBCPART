const createGif  = require('./gifPro');


// Define the image path, output directory, and output file name
const imagePath = 'G:/Mon Drive/FB/FB MARKETPLACE/portable/poele/poele (1).jpg'; // Path to the specific image to modify
const imagePath2 = './cropped_images/image2/img.jpg'; // Path to the second image to include in the GIF

const outputDir = './cropped_images'; // Directory to save the positioned images
const outputFileNamegif = 'positioned_image2.jpg'; // Fixed output file name


// Call the main function from cropre.js with the specified paths
createGif(imagePath, imagePath2, outputDir, outputFileNamegif).catch(err => {
    console.error(err);
});