import React, { useState } from "react";
import axios from "axios";
import Resizer from "react-image-file-resizer";

export default function B4() {
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const resizeFile = (file: File) =>
        new Promise((resolve) => {
            Resizer.imageFileResizer(
                file,
                800, // max width
                800, // max height
                "JPEG", // định dạng
                10, // chất lượng (0-100)
                0, // rotation
                (uri) => {
                    resolve(uri);
                },
                "blob"
            );
        });

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;
        const file = e.target.files[0];

        try {
            setLoading(true);
            const compressedBlob = (await resizeFile(file)) as Blob;

            const formData = new FormData();
            formData.append("file", compressedBlob);
            formData.append("upload_preset", "up_load");

            const res = await axios.post(
                "https://api.cloudinary.com/v1_1/dminrg2kd/image/upload",
                formData
            );

            setImageUrl(res.data.secure_url);
        } catch (err) {
            console.error("Upload error:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ textAlign: "center", padding: "20px" }}>
            <h2>Upload Image with Compression</h2>
            <input type="file" accept="image/*" onChange={handleUpload} />

            {loading && <p>Uploading...</p>}

            {imageUrl && (
                <div style={{ marginTop: "20px" }}>
                    <h3>Uploaded Image:</h3>
                    <img
                        src={imageUrl}
                        alt="uploaded"
                        style={{ maxWidth: "100%", borderRadius: "8px" }}
                    />
                </div>
            )}
        </div>
    );
}
