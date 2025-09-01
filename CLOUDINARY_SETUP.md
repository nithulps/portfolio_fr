# Cloudinary Setup Instructions

This application uses Cloudinary for cloud-based media management (images, videos, and PDFs). Follow these steps to configure Cloudinary for your portfolio website.

## 1. Create Cloudinary Account

1. Go to [Cloudinary.com](https://cloudinary.com)
2. Sign up for a free account
3. Verify your email address
4. Access your dashboard

## 2. Get Your Credentials

From your Cloudinary Dashboard:

1. Navigate to **Dashboard** → **API Keys**
2. Copy the following values:
   - **Cloud Name**
   - **API Key** 
   - **API Secret**

## 3. Configure Environment Variables

Update your server `.env` file with your Cloudinary credentials:

```env
# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your-actual-cloud-name
CLOUDINARY_API_KEY=your-actual-api-key
CLOUDINARY_API_SECRET=your-actual-api-secret
```

**Important:** Replace the placeholder values with your actual Cloudinary credentials.

## 4. Update Frontend Configuration

Update the `generateTransformationUrl` function in `client/src/utils/cloudinary.js`:

```javascript
const cloudName = 'your-actual-cloud-name' // Replace with your cloud name
```

## 5. Folder Structure

Cloudinary will automatically organize your uploads into folders:

- `portfolio/images/` - All image uploads
- `portfolio/videos/` - All video uploads  
- `portfolio/documents/` - All PDF and document uploads

## 6. Features Enabled

### Image Uploads
- **Formats:** JPG, PNG, GIF, WebP, SVG, BMP, TIFF, ICO
- **Max Size:** 10MB
- **Auto-optimization:** Quality and format optimization
- **Responsive URLs:** Multiple sizes generated automatically

### Video Uploads
- **Formats:** MP4, AVI, MOV, WMV, FLV, WebM, MKV
- **Max Size:** 100MB
- **Auto-optimization:** Quality and format optimization
- **Transformations:** Resize and crop support

### Document Uploads
- **Formats:** PDF, DOC, DOCX, TXT, RTF
- **Max Size:** 50MB
- **Secure URLs:** Direct download links

## 7. Usage in Admin Portal

### Background Media Upload
- Hero section backgrounds (image/video)
- Quality Assurance section backgrounds
- Knowledge Hub card backgrounds
- Blog post backgrounds

### File Uploads
- CV/Resume uploads
- Featured images for blog posts
- Project images
- Profile pictures

### Multiple Image Upload
- Project galleries
- Portfolio showcases

## 8. API Endpoints

### Upload Endpoints
- `POST /api/upload/image` - Upload images
- `POST /api/upload/video` - Upload videos
- `POST /api/upload/document` - Upload documents
- `POST /api/upload/cv` - Upload CV/Resume
- `POST /api/upload/multiple` - Upload multiple images

### Management Endpoints
- `DELETE /api/upload/:publicId` - Delete files
- `GET /api/upload/optimize/:publicId` - Get optimized URLs

## 9. Security Features

- **Authentication Required:** All uploads require admin authentication
- **File Type Validation:** Server-side validation of file types
- **Size Limits:** Configurable size limits per file type
- **Secure URLs:** All files served over HTTPS
- **Access Control:** Admin-only upload permissions

## 10. Optimization Features

### Automatic Optimizations
- **Quality:** Auto-quality based on content
- **Format:** Auto-format selection (WebP, AVIF when supported)
- **Compression:** Intelligent compression algorithms

### Responsive Images
- **Mobile:** 320px width
- **Tablet:** 768px width  
- **Desktop:** 1024px width
- **Large:** 1920px width

### Transformations
- **Resize:** Dynamic resizing on-demand
- **Crop:** Smart cropping and focus detection
- **Effects:** Filters and enhancement options

## 11. Troubleshooting

### Common Issues

**Upload Fails with 401 Error:**
- Check your API credentials in `.env`
- Ensure credentials are correctly formatted
- Verify account is active

**File Size Errors:**
- Check file size limits in configuration
- Verify Cloudinary account limits
- Consider upgrading plan if needed

**Invalid File Type:**
- Check allowed file types in configuration
- Verify file extension matches MIME type
- Ensure file is not corrupted

### Testing Upload

Use the admin portal to test uploads:
1. Login to `/admin/login`
2. Navigate to any content management page
3. Try uploading different file types
4. Check Cloudinary dashboard for uploaded files

## 12. Monitoring and Analytics

### Cloudinary Dashboard
- **Usage Statistics:** Monitor bandwidth and storage
- **Transformation Usage:** Track optimization requests
- **Error Logs:** Review failed uploads

### Application Logs
- Server logs show detailed upload information
- Frontend console shows upload progress
- Error handling provides user feedback

## 13. Backup and Migration

### Backup Strategy
- Cloudinary provides automatic backups
- Export media URLs for external backup
- Consider periodic local backups for critical files

### Migration
- Use Cloudinary's migration tools
- Bulk upload existing media
- Update database URLs after migration

## 14. Performance Optimization

### CDN Benefits
- **Global Distribution:** Fast delivery worldwide
- **Caching:** Automatic edge caching
- **Bandwidth Optimization:** Reduced server load

### Best Practices
- Use responsive images for different screen sizes
- Implement lazy loading for better performance
- Leverage auto-format and auto-quality features
- Monitor usage and optimize transformations

---

**Need Help?**
- [Cloudinary Documentation](https://cloudinary.com/documentation)
- [Cloudinary Support](https://support.cloudinary.com)
- Check server logs for detailed error messages
