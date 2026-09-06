import multer from 'multer';
import path from 'path';
import AppError from '../utils/AppError';

const multerStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/img/users');
  },
  filename: (req: any, file, cb) => {
    const ext = file.mimetype.split('/')[1];
    cb(null, `user-${req.locals.user._id}-${Date.now()}.${ext}`);
  }
});

const multerFilter = (req: any, file: any, cb: any) => {
  if (file.mimetype.startsWith('image')) {
    cb(null, true);
  } else {
    cb(new AppError('Not an image! Please upload only images.', 400), false);
  }
};

const upload = multer({
  storage: multerStorage,
  fileFilter: multerFilter
});

export const uploadUserPhoto = upload.single('profilePicture');
