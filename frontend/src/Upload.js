import React, { useState } from "react";
import axios from "axios";
import { getUploadUrl } from "./api";

const Upload = () => {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");

  const handleUpload = async () => {
    if (!file) return;

    try {
      setStatus("Getting presigned URL...");
      setProgress(0);

      const url = await getUploadUrl();

      setStatus("Uploading to storage...");

      await axios.put(url, file, {
        headers: {
          "Content-Type": file.type || "audio/mpeg",
        },
        onUploadProgress: (e) => {
          if (e.total) {
            const percent = Math.round((e.loaded * 100) / e.total);
            setProgress(percent);
          }
        },
      });

      setStatus("✅ Upload successful! will notify you after processing.");

    } catch (err) {
      console.error(err);
      setStatus("❌ Upload failed");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
        background: "#f5f5f5",
      }}
    >
      <div
        style={{
          padding: "30px",
          background: "white",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          textAlign: "center",
          width: "350px",
        }}
      >
        <h2>Audio Transcription System 🎧</h2>

        <input
          type="file"
          accept="audio/*"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <br /><br />

        <button onClick={handleUpload} disabled={!file}>
          Upload
        </button>

        <br /><br />

        {/* Progress Bar */}
        <div style={{ width: "100%", background: "#eee", height: "10px", borderRadius: "5px" }}>
          <div
            style={{
              width: progress + "%",
              height: "10px",
              background: "green",
              borderRadius: "5px",
            }}
          ></div>
        </div>

        <p>{progress}%</p>

        <p>{status}</p>
      </div>
    </div>
  );
};

export default Upload;