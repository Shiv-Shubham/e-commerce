// File upload validation middleware
export const validateFileUpload = (req, res, next) => {
  if (!req.files || req.files.length === 0) {
    return next(); // No files to validate
  }

  const allowedMimeTypes = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
    "image/gif",
  ];

  const maxFileSize = 5 * 1024 * 1024; // 5MB
  const maxFiles = 5;

  // Check number of files
  if (req.files.length > maxFiles) {
    return res.status(400).json({
      error: `Maximum ${maxFiles} files allowed`,
    });
  }

  // Validate each file
  for (const file of req.files) {
    // Check file size
    if (file.size > maxFileSize) {
      return res.status(400).json({
        error: `File ${file.originalname} exceeds maximum size of 5MB`,
      });
    }

    // Check MIME type
    if (!allowedMimeTypes.includes(file.mimetype)) {
      return res.status(400).json({
        error: `File ${file.originalname} has invalid type. Allowed types: JPEG, PNG, WebP, GIF`,
      });
    }

    // Check file extension
    const ext = file.originalname.split(".").pop().toLowerCase();
    const allowedExtensions = ["jpg", "jpeg", "png", "webp", "gif"];
    if (!allowedExtensions.includes(ext)) {
      return res.status(400).json({
        error: `File ${file.originalname} has invalid extension`,
      });
    }
  }

  next();
};

