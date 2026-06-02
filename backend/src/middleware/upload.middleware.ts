import multer from 'multer';
import path from 'path';

// Store files in memory so we can parse them directly using pdf-parse without writing to disk
const storage = multer.memoryStorage();

export const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // Limit resume uploads to 5MB
  },
  fileFilter: (req, file, cb) => {
    const filetypes = /pdf|txt|plain/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

    if (mimetype || extname) {
      return cb(null, true);
    }
    cb(new Error('Only PDF and TXT files are supported.'));
  }
});
