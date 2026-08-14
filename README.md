# File Upload System

A full-stack file upload system built with React, Node.js, and Express. This application allows users to upload files with validation, progress tracking, and preview capabilities.

## Features

- **File Upload:** Drag-and-drop or click to upload files
- **File Validation:** Validates file types and sizes before upload
- **Progress Tracking:** Real-time upload progress bar
- **File Preview:** Preview uploaded files (images, documents, etc.)
- **Error Handling:** Comprehensive error handling and user feedback
- **Responsive Design:** Mobile-friendly interface using Tailwind CSS

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- Multer (for handling multipart/form-data)

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm

### Setup

1. Clone the repository:
```bash
git clone https://github.com/yasirali7212/file-Upload-System.git
cd file-Upload-System
```

2. Install frontend dependencies:
```bash
npm install
```

3. Install backend dependencies:
```bash
cd server
npm install
cd ..
```

4. Create a `.env` file in the root directory (optional):
```bash
cp .env.example .env
```

### Running the Application

1. Start the backend server:
```bash
cd server
npm run dev
```

2. Start the frontend development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
├── server/
│   ├── middleware/
│   │   └── uploadMiddleware.js
│   ├── routes/
│   │   └── uploadRoutes.js
│   ├── uploads/
│   └── server.js
├── src/
│   ├── components/
│   │   ├── FileDropzone.tsx
│   │   ├── FilePreview.tsx
│   │   ├── FileUpload.tsx
│   │   ├── Toast.tsx
│   │   ├── UploadProgress.tsx
│   │   └── UploadSuccess.tsx
│   ├── hooks/
│   │   └── useToast.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── services/
│   │   └── uploadService.ts
│   ├── types/
│   │   └── upload.ts
│   ├── utils/
│   │   └── fileValidation.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── index.html
└── vite.config.ts
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
VITE_API_BASE_URL=http://localhost:5000/api
```

## Usage

1. Open the application in your browser
2. Drag and drop files into the upload area or click to browse
3. Select files to upload
4. View upload progress
5. Preview uploaded files
6. See success confirmation

## License

This project is licensed under the MIT License.

## Author

[yasirali7212](https://github.com/yasirali7212)
