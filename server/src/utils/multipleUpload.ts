import multer from "multer";

const storage = multer.memoryStorage();

const upload = multer({
  storage,
});

const multipleUpload = (fieldName: string, maxCount = 20) =>
  upload.array(fieldName, maxCount);

export default multipleUpload;
