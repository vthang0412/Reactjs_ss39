import React, { useRef, useState } from "react";
import Cropper from "react-cropper";
// import "cropperjs/dist/cropper.css";
import axios from "axios";

export default function B3() {
  const cropperRef = useRef<HTMLImageElement>(null);
  const [image, setImage] = useState<string | null>(null);
  const [croppedImageUrl, setCroppedImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Khi chọn file ảnh
  const onSelectFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCropUpload = async () => {
    if (!cropperRef.current) return;

    const cropper = (cropperRef.current as any).cropper;
    const canvas = cropper.getCroppedCanvas({
      width: 500,
      height: 500,
    });

    if (!canvas) return;

    setLoading(true);

    canvas.toBlob(async (blob: Blob | null) => {
      if (!blob) return;

      try {
        const formData = new FormData();
        formData.append("file", blob);
        formData.append("upload_preset", "up_load");

        const res = await axios.post(
          "https://api.cloudinary.com/v1_1/dminrg2kd/image/upload",
          formData
        );

        setCroppedImageUrl(res.data.secure_url);
      } catch (err) {
        console.error("Upload error:", err);
      } finally {
        setLoading(false);
      }
    }, "image/jpeg");
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Crop & Upload Image</h2>

      <input type="file" accept="image/*" onChange={onSelectFile} />

      {image && (
        <div style={{ marginTop: "20px" }}>
          <Cropper
            src={image}
            style={{ height: 400, width: "100%" }}
            initialAspectRatio={1}
            aspectRatio={1}
            guides={true}
            ref={cropperRef}
            viewMode={1}
          />
          <button
            onClick={handleCropUpload}
            disabled={loading}
            style={{ marginTop: "10px" }}
          >
            {loading ? "Uploading..." : "Crop & Upload"}
          </button>
        </div>
      )}

      {croppedImageUrl && (
        <div style={{ marginTop: "20px" }}>
          <h3>Uploaded Image:</h3>
          <img
            src={croppedImageUrl}
            alt="cropped"
            style={{ maxWidth: "100%", borderRadius: "10px" }}
          />
        </div>
      )}
    </div>
  );
}
