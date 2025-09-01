# Cloudinary Integration Test Guide

## Prerequisites
1. Update your Cloudinary credentials in `server/.env`
2. Restart the server after updating credentials
3. Login to admin portal at `/admin/login`

## Test Scenarios

### 1. Image Upload Test
**Location:** `/admin/blog-posts` → Create/Edit Post → Featured Image

**Steps:**
1. Click "Upload Featured Image" button
2. Select an image file (JPG, PNG, GIF, WebP)
3. Verify upload progress indicator
4. Check preview appears after upload
5. Verify Cloudinary URL is populated in input field

**Expected Result:**
- Image uploads to Cloudinary `portfolio/images/` folder
- URL format: `https://res.cloudinary.com/[cloud-name]/image/upload/v[version]/portfolio/images/[filename]`
- Optimized and responsive URLs generated
- Preview shows uploaded image

### 2. Video Upload Test
**Location:** `/admin/home-content` → Background Media Upload

**Steps:**
1. Select video upload option
2. Choose video file (MP4, WebM, MOV)
3. Monitor upload progress (may take longer)
4. Verify video preview appears
5. Check video plays in preview

**Expected Result:**
- Video uploads to Cloudinary `portfolio/videos/` folder
- Auto-optimization applied
- Video metadata captured (duration, dimensions)

### 3. Document/PDF Upload Test
**Location:** `/admin/home-content` → CV Upload

**Steps:**
1. Click CV upload button
2. Select PDF file
3. Verify upload success message
4. Check document icon appears in preview

**Expected Result:**
- PDF uploads to Cloudinary `portfolio/documents/` folder
- Secure download URL generated
- File metadata captured

### 4. Multiple Image Upload Test
**Location:** Any admin section with gallery upload

**Steps:**
1. Select multiple images (up to 10)
2. Monitor batch upload progress
3. Verify all images upload successfully
4. Check responsive URLs generated for each

**Expected Result:**
- All images upload to separate Cloudinary URLs
- Batch processing completes successfully
- Individual optimization applied to each image

### 5. Background Media Integration Test
**Location:** `/admin/home-content` → Hero Section

**Steps:**
1. Upload background image or video
2. Save content changes
3. Visit homepage (`/`)
4. Verify background media displays correctly
5. Check responsive behavior on different screen sizes

**Expected Result:**
- Background media loads from Cloudinary CDN
- Optimized delivery based on device/browser
- Fast loading with proper caching

## Error Testing

### 1. File Size Limit Test
- Try uploading file larger than limits:
  - Images: >10MB
  - Videos: >100MB  
  - Documents: >50MB
- Verify appropriate error messages

### 2. File Type Validation Test
- Try uploading unsupported file types
- Verify rejection with clear error message

### 3. Network Error Test
- Simulate network interruption during upload
- Verify proper error handling and user feedback

## Performance Testing

### 1. Load Time Test
- Upload large files and monitor upload time
- Check CDN delivery speed for uploaded assets
- Verify optimization reduces file sizes

### 2. Concurrent Upload Test
- Test multiple simultaneous uploads
- Verify system handles concurrent requests properly

## Verification Checklist

### Backend Integration
- [ ] Cloudinary SDK properly configured
- [ ] Environment variables loaded correctly
- [ ] Upload routes handle all file types
- [ ] Error handling provides meaningful feedback
- [ ] File validation works on server side

### Frontend Integration
- [ ] CloudinaryUpload component renders correctly
- [ ] File selection and preview work properly
- [ ] Upload progress indicators function
- [ ] Success/error messages display appropriately
- [ ] Form integration updates values correctly

### Cloudinary Dashboard Verification
1. Login to your Cloudinary console
2. Navigate to Media Library
3. Verify uploaded files appear in correct folders:
   - `portfolio/images/`
   - `portfolio/videos/`
   - `portfolio/documents/`
4. Check file metadata and transformations

### Production Readiness
- [ ] All placeholder credentials replaced with real ones
- [ ] Security headers configured properly
- [ ] File size limits appropriate for production
- [ ] CDN caching configured optimally
- [ ] Backup strategy in place

## Troubleshooting

### Common Issues

**Upload fails with 401 Unauthorized:**
- Check Cloudinary credentials in `.env`
- Verify credentials are active and correct
- Restart server after credential changes

**Upload fails with file type error:**
- Check file extension matches MIME type
- Verify file is not corrupted
- Check allowed file types in configuration

**Slow upload speeds:**
- Check internet connection
- Verify file size is within limits
- Consider Cloudinary account limits

**Preview not showing:**
- Check browser console for errors
- Verify Cloudinary URL is accessible
- Check CORS configuration if needed

### Debug Steps
1. Check browser developer console for errors
2. Review server logs for detailed error messages
3. Verify Cloudinary dashboard shows upload attempts
4. Test with different file types and sizes
5. Check network tab for failed requests

## Success Criteria
✅ All file types upload successfully
✅ Previews display correctly
✅ Cloudinary URLs are properly formatted
✅ Error handling works as expected
✅ Performance is acceptable for production use
✅ Integration works across all admin components
