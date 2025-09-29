import { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

interface FormData {
  description: string;
  image: FileList;
}

interface UploadedData {
  url: string;
  description: string;
}

export default function UploadForm() {
  const { register, handleSubmit, reset } = useForm<FormData>();
  const [uploaded, setUploaded] = useState<UploadedData | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: FormData) => {
    if (!data.image || data.image.length === 0) return;
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", data.image[0]);
      formData.append("upload_preset", "up_load");
      formData.append("context", `alt=${data.description}`);

      const response = await axios.post(
        "https://api.cloudinary.com/v1_1/dminrg2kd/image/upload",
        formData
      );

      const imageUrl = response.data.secure_url;
      const desc =
        response.data.context?.custom?.alt || data.description;

      setUploaded({
        url: imageUrl,
        description: desc,
      });

      reset();
    } catch (error) {
      console.error("Upload failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto border rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Upload ảnh kèm mô tả</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          type="text"
          placeholder="Nhập mô tả ảnh..."
          {...register("description", { required: true })}
          className="w-full border p-2 rounded"
        />

        <input
          type="file"
          accept="image/*"
          {...register("image", { required: true })}
          className="w-full"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          {loading ? "Đang tải..." : "Upload"}
        </button>
      </form>

      {uploaded && (
        <div className="mt-6">
          <p className="mb-2 font-medium">Mô tả: {uploaded.description}</p>
          <img
            src={uploaded.url}
            alt={uploaded.description}
            className="rounded shadow w-full"
          />
        </div>
      )}
    </div>
  );
}
