# File Upload Application (MERN Stack)

A simple backend application that demonstrates file upload functionality using MERN stack with Cloudinary cloud storage and email notifications.

## Features

✅ **Local File Upload** - Upload files to server `/files` folder  
✅ **Cloudinary Integration** - Store files in cloud storage  
✅ **Email Notifications** - Send emails after file upload using Nodemailer  
✅ **Database Storage** - Save file metadata in MongoDB  
✅ **File Validation** - Validate file types (jpg, jpeg, png)  
✅ **REST APIs** - Express.js backend APIs

## Tech Stack

- **Frontend**: React.js
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Cloud Storage**: Cloudinary
- **Email Service**: Nodemailer
- **Authentication**: Firebase (in VastraVilla project)

## Installation

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Fill in your credentials in .env

# Start server
npm start
```

## Environment Variables

Create `.env` file with:

```
CLOUD_NAME=your_cloudinary_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
MONGODB_URL=your_mongodb_connection_url
PORT=4000
MAIL_HOST=smtp.gmail.com
MAIL_USER=your_email@gmail.com
MAIL_PASS=your_app_password
```

## API Endpoints

### 1. Local File Upload

```
POST /api/v1/upload/localFileUpload

Body: form-data
- file: [your file]

Response:
{
  "success": true,
  "message": "Local File Uploaded Successfully"
}
```

### 2. Image Upload to Cloudinary

```
POST /api/v1/upload/imageUpload

Body: form-data
- name: "file name"
- tags: "tag1,tag2"
- email: "user@example.com"
- imageFile: [image file]

Response:
{
  "success": true,
  "imageUrl": "https://res.cloudinary.com/...",
  "message": "image successfully uploaded"
}

Email sent to: user@example.com
```

### 3. Image Upload with Size Reduction

```
POST /api/v1/upload/imageSizeReducer

Body: form-data
- name: "file name"
- tags: "tag1,tag2"
- email: "user@example.com"
- imageFile: [image file]

Response: Same as imageUpload
```

## How It Works

1. **File Upload** - User sends file via form-data
2. **Validation** - Check file type (jpg, jpeg, png)
3. **Cloudinary Upload** - Store file in cloud
4. **Database Save** - Save metadata in MongoDB
5. **Email Notification** - Send confirmation email
6. **Response** - Return file URL to client

## Project Structure

```
fileUpload/
├── config/
│   ├── cloudinary.js
│   ├── database.js
│   └── nodemailer.js
├── controllers/
│   └── fileUpload.js
├── models/
│   └── File.js
├── routes/
│   └── FileUpload.js
├── .env
├── .gitignore
├── index.js
├── package.json
└── README.md
```

## File Upload Flow

```
Client (Postman/Frontend)
    ↓
Express Server (validates file)
    ↓
Cloudinary Cloud (stores file)
    ↓
MongoDB (saves metadata)
    ↓
Nodemailer (sends email)
    ↓
Response to Client
```

## Testing with Postman

1. Create POST request to `http://localhost:4000/api/v1/upload/imageUpload`
2. Go to Body → form-data
3. Add fields:
   - `name`: text value
   - `tags`: text value
   - `email`: your email address
   - `imageFile`: select image file
4. Send request

## Key Learnings

- ✅ Express middleware for file handling
- ✅ Cloudinary API integration
- ✅ Nodemailer email configuration
- ✅ MongoDB schema and models
- ✅ POST middleware in Mongoose
- ✅ REST API design
- ✅ Environment variables management

## Author

Ayush Nautiyal

---

**Simple & Focused on File Upload Fundamentals!**
