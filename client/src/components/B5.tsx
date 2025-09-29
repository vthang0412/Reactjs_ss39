import React, { useState } from "react";
import axios from "axios";

export default function ImageUploadWithThumbnail() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [showOriginal, setShowOriginal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "up_load");

      const res = await axios.post(
        `https://api.cloudinary.com/v1_1/dminrg2kd/image/upload`,
        formData
      );

      const url = res.data.secure_url;
      setImageUrl(url);

      const thumb = url.replace("/upload/", "/upload/w_150,h_150,c_fill/");
      setThumbnailUrl(thumb);
    } catch (err) {
      console.error("Upload error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Upload Image with Thumbnail</h2>
      <input type="file" accept="image/*" onChange={handleUpload} />

      {loading && <p>Uploading...</p>}

      {thumbnailUrl && (
        <div style={{ marginTop: "20px" }}>
          <h3>Thumbnail:</h3>
          <img
            src={showOriginal ? imageUrl! : thumbnailUrl}
            alt="thumbnail"
            style={{
              maxWidth: showOriginal ? "100%" : "150px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
            onClick={() => setShowOriginal(!showOriginal)}
          />
          <p>{showOriginal ? "Ảnh gốc" : "Thumbnail (click để xem gốc)"}</p>
        </div>
      )}
    </div>
  );
}
