const cloudinary = require('cloudinary').v2;
const dotenv = require('dotenv');

// Load environment variables
dotenv.config({ path: './server/.env' });

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

console.log('Testing Cloudinary Configuration...');
console.log('Cloud Name:', process.env.CLOUDINARY_CLOUD_NAME);
console.log('API Key:', process.env.CLOUDINARY_API_KEY ? 'Set' : 'Not Set');
console.log('API Secret:', process.env.CLOUDINARY_API_SECRET ? 'Set' : 'Not Set');

// Test Cloudinary connection
async function testCloudinaryConnection() {
  try {
    console.log('\nTesting Cloudinary API connection...');
    
    // Test API connectivity
    const result = await cloudinary.api.ping();
    console.log('✅ Cloudinary API connection successful:', result);
    
    // Test upload with a simple base64 image
    console.log('\nTesting image upload...');
    const testImage = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
    
    const uploadResult = await cloudinary.uploader.upload(testImage, {
      folder: 'portfolio/test',
      public_id: 'test-upload-' + Date.now()
    });
    
    console.log('✅ Test upload successful:');
    console.log('- URL:', uploadResult.secure_url);
    console.log('- Public ID:', uploadResult.public_id);
    console.log('- Format:', uploadResult.format);
    
    // Clean up test image
    await cloudinary.uploader.destroy(uploadResult.public_id);
    console.log('✅ Test image cleaned up');
    
  } catch (error) {
    console.error('❌ Cloudinary test failed:');
    console.error('Error:', error.message);
    console.error('Status:', error.http_code);
    
    if (error.http_code === 401) {
      console.error('🔑 Authentication failed - check your API credentials');
    } else if (error.http_code === 403) {
      console.error('🚫 Access forbidden - check your account permissions');
    }
  }
}

testCloudinaryConnection();
