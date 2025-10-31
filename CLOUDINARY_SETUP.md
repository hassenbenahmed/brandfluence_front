# Image Upload Setup Guide

## Cloudinary Configuration

This project uses Cloudinary for image uploads in the profile completion flow.

### 1. Create a Cloudinary Account

1. Go to [Cloudinary](https://cloudinary.com/) and sign up for a free account
2. Once logged in, you'll see your Dashboard

### 2. Get Your Credentials

From your Cloudinary Dashboard, you'll need:

- **Cloud Name**: Found in the dashboard header
- **Upload Preset**: You need to create this (see below)

### 3. Create an Upload Preset

1. Go to **Settings** → **Upload** → **Upload presets**
2. Click **Add upload preset**
3. Configure the preset:
   - **Preset name**: Choose a name (e.g., `influencer_profiles`)
   - **Signing Mode**: Select **Unsigned** (for client-side uploads)
   - **Folder**: Optional - specify a folder like `influencer_images`
   - **Upload control**: Configure as needed
4. Click **Save**
5. Copy the preset name

### 4. Configure Environment Variables

Add these to your `.env.local` file:

```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name_here
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_upload_preset_here
```

**Important**: These must start with `NEXT_PUBLIC_` to be accessible in the browser.

### 5. Security Considerations

For production:

- Consider using signed uploads for better security
- Set up upload restrictions (file size, format, etc.) in your upload preset
- Enable moderation if needed
- Set up folder-based access control

### 6. Testing

After configuration:

1. Go to Step 9 (Profile Images) in the profile completion flow
2. Try uploading an image
3. Check your Cloudinary Media Library to verify the upload

### 7. Pricing

- Free tier: 25 GB storage, 25 GB bandwidth/month
- Paid plans available for higher usage

## Image Features

### Implemented Features

- ✅ Multiple image upload (up to 10 images)
- ✅ Set one image as default avatar
- ✅ Toggle images as public/private
- ✅ Image preview with controls
- ✅ File size validation (max 5MB)
- ✅ Image type validation
- ✅ Visual indicators for default and public/private status

### GraphQL Integration

Images are submitted to the backend with the following structure:

```graphql
images: [
  {
    url: String!
    isDefault: Boolean!
    isPublic: Boolean!
  }
]
```

The `isDefault` image should be used as the user's profile avatar throughout the application.
