import axios from "axios";
import FormData from "form-data";

const FACE_API_KEY = process.env.FACEPP_API_KEY || "";
const FACE_API_SECRET = process.env.FACEPP_API_SECRET || "";
const FACEPP_HOST =
  process.env.FACEPP_API_HOST || "https://api-us.faceplusplus.com";

if (!FACE_API_KEY || !FACE_API_SECRET) {
  // Do not throw here to allow local editing; runtime will fail if missing.
  console.warn("FACEPP_API_KEY or FACEPP_API_SECRET is not set in env");
}

export async function compareFaces(imageUrl: string, imageBase64: string) {
  const url = `${FACEPP_HOST}/facepp/v3/compare`;

  const form = new FormData();
  form.append("api_key", FACE_API_KEY);
  form.append("api_secret", FACE_API_SECRET);
  form.append("image_url1", imageUrl);

  // append image_file2 as binary from base64
  const buffer = Buffer.from(imageBase64, "base64");
  form.append("image_file2", buffer, {
    filename: "capture.jpg",
    contentType: "image/jpeg",
  });

  const headers = Object.assign({}, form.getHeaders());

  const resp = await axios.post(url, form, { headers });
  return resp.data;
}
