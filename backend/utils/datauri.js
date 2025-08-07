import DataUriParser from "datauri/parser.js";
import path from "path";

/**
 * Converts a file object to a Data URI format.
 * @param {Object} file - The file object, typically from req.file via multer.
 * @returns {Object} Data URI object with .content and .mimetype
 * @throws Error if file is missing or malformed
 */
const getDataUri = (file) => {
    if (!file || !file.originalname || !file.buffer) {
        throw new Error("Invalid or missing file input to getDataUri");
    }

    const parser = new DataUriParser();
    const extName = path.extname(file.originalname).toString();
    return parser.format(extName, file.buffer);  // returns { mimetype, content }
};

export default getDataUri;
