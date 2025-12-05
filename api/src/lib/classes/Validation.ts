export default class Validation {
  private constructor() {}

  // Statics ------------------------------------------------------------------
  private static default_error_response: SimpleError = { err: false, msg: "" };

  public static isValidBucketName = (bucket_name: string): SimpleError => {
    const res: SimpleError = { ...this.default_error_response };
    const pattern = new RegExp(/^[a-zA-Z0-9][a-zA-Z0-9.-]{1,61}[a-zA-Z0-9]$/);
    if (!bucket_name || bucket_name.length < 3 || bucket_name.length > 63)
      res.msg = `Bucket name ${bucket_name} must have a length between 3 & 63 characters long`;
    if (bucket_name.includes("..")) res.msg = `Bucket name ${bucket_name} must not contain consecutive '.' characters`;
    if (!pattern.test(bucket_name)) {
      res.msg = `Bucket name ${bucket_name} is not valid. It must only contain only upper & lowercase letters, numbers, '.', '-' & must start & end with a letter or number`;
    }
    if (res.msg) res.err = true;
    return res;
  };

  public static isValidCompanyName = (company_name: string): SimpleError => {
    const res: SimpleError = { ...this.default_error_response };
    const pattern = new RegExp(/^[A-Za-z0-9][A-Za-z0-9.-]{1,61}[A-Za-z0-9]$/);
    if (!company_name || company_name.length < 3 || company_name.length > 63)
      res.msg = `Company name ${company_name} must have a length between 3 & 63 characters long`;
    if (!pattern.test(company_name)) {
      res.msg = `Company name ${company_name} is not valid. It must only contain only upper & lowercase letters, numbers, '.', '-' & must start & end with a letter or number`;
    }
    if (res.msg) res.err = true;
    return res;
  };

  public static isValidMimeType = (file: Express.Multer.File): SimpleError => {
    const mime_type = file.mimetype;
    const res: SimpleError = { ...this.default_error_response };
    if (!mime_type || !MimeTypes.includes(mime_type)) res.msg = `Mimetype for file ${file.filename} is invalid`;
    if (res.msg) res.err = true;
    return res;
  };

  public static isValidName = (name: string): SimpleError => {
    const res: SimpleError = { ...this.default_error_response };
    const pattern = new RegExp(/^[A-Za-z][A-Za-z\-]{1,61}[A-Aa-z]$/);
    if (!name || name.length < 3 || name.length > 63) res.msg = `Name ${name} must have a length between 3 & 63 characters long`;
    if (!pattern.test(name)) {
      res.msg = `Name ${name} is not valid. It must only contain only upper & lowercase letters, '-' & must start & end with a letter`;
    }
    if (res.msg) res.err = true;
    return res;
  };

  public static isValidObjectName = (object_name: string): SimpleError => {
    const res: SimpleError = { ...this.default_error_response };
    const byte_length = Buffer.byteLength(object_name, "utf8");
    const unsafe_chars_pattern = new RegExp(/[\x00-\x1F\x7F]/);
    if (!object_name || typeof object_name !== "string") res.msg = "Object name must be a non-empty string";
    if (byte_length < 1 || byte_length > 1024) res.msg = `Object name "${object_name}" must be between 1 & 1024 bytes`;
    if (unsafe_chars_pattern.test(object_name)) res.msg = `Object name "${object_name}" contains unsafe or non-printable characters`;
    if (res.msg) res.err = true;
    return res;
  };

  public static isValidUsername = (username: string): SimpleError => {
    const res: SimpleError = { ...this.default_error_response };
    const pattern = new RegExp(/^[A-Za-z0-9][A-Za-z0-9_-]{1,61}[A-Za-z0-9]$/);
    if (!username || username.length < 3 || username.length > 63) res.msg = `Username ${username} must have a length between 3 & 63 characters long`;
    if (!pattern.test(username)) {
      res.msg = `Username ${username} is not valid. It must only contain only upper & lowercase letters, '_', '-' & must start & end with a letter or number`;
    }
    if (res.msg) res.err = true;
    return res;
  };

  public static parseJSON = (value: any): string | null => {
    try {
      return JSON.parse(value);
    } catch (err: any) {
      return null;
    }
  };

  public static stringifyJSON = (value: any): string | null => {
    try {
      return JSON.stringify(value);
    } catch (err: any) {
      return null;
    }
  };
}

export const application_mime_types = [
  "application/pdf",
  "application/xml",
  "application/zip",
  "application/json",
  "application/x-tar",
  "application/msword",
  "application/graphql",
  "application/vnd.ms-excel",
  "application/octet-stream",
  "application/x-7z-compressed",
  "application/x-rar-compressed",
  "application/vnd.ms-powerpoint",
  "application/x-www-form-urlencoded",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
];

export const audio_mime_types = [
  "audio/wav",
  "audio/ogg",
  "audio/aac",
  "audio/mp4",
  "audio/webm",
  "audio/flac",
  "audio/mpeg", // MP3
];

export const font_mime_types = [
  "font/ttf",
  "font/otf",
  "font/woff",
  "font/woff2",
  "application/font-woff",
  "application/font-woff2",
  "application/x-font-ttf",
  "application/x-font-opentype",
  "application/vnd.ms-fontobject",
];

export const form_mime_types = ["multipart/form-data", "application/x-www-form-urlencoded"];

export const image_mime_types = [
  "image/png",
  "image/gif",
  "image/bmp",
  "image/webp",
  "image/jpeg",
  "image/tiff",
  "image/svg+xml",
  "image/vnd.microsoft.icon",
];

export const text_mime_types = ["text/css", "text/csv", "text/xml", "text/html", "text/plain", "text/markdown", "text/javascript"];

export const video_mime_types = [
  "video/mp4",
  "video/ogg",
  "video/webm",
  "video/3gpp",
  "video/3gpp2",
  "video/x-ms-wmv", // WMV
  "video/x-msvideo", // AVI
];

export const mime_types_record: Record<string, string> = {
  pdf: "application/pdf",
  xml: "application/xml",
  zip: "application/zip",
  json: "application/json",
  tar: "application/x-tar",
  doc: "application/msword",
  xls: "application/vnd.ms-excel",
  ppt: "application/vnd.ms-powerpoint",
  "7z": "application/x-7z-compressed",
  rar: "application/x-rar-compressed",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",

  wav: "audio/wav",
  ogg: "audio/ogg",
  aac: "audio/aac",
  mp4: "audio/mp4", // can be video/mp4 too, but keep for audio here
  webm: "audio/webm",
  flac: "audio/flac",
  mp3: "audio/mpeg",

  ttf: "font/ttf",
  otf: "font/otf",
  woff: "font/woff",
  woff2: "font/woff2",

  png: "image/png",
  gif: "image/gif",
  bmp: "image/bmp",
  webp: "image/webp",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  tiff: "image/tiff",
  svg: "image/svg+xml",
  ico: "image/vnd.microsoft.icon",

  css: "text/css",
  csv: "text/csv",
  html: "text/html",
  txt: "text/plain",
  md: "text/markdown",
  js: "text/javascript",

  "3gp": "video/3gpp",
  "3g2": "video/3gpp2",
  wmv: "video/x-ms-wmv",
  avi: "video/x-msvideo",
};

export const MimeTypes = [
  ...font_mime_types,
  ...form_mime_types,
  ...text_mime_types,
  ...audio_mime_types,
  ...image_mime_types,
  ...video_mime_types,
  ...application_mime_types,
];
