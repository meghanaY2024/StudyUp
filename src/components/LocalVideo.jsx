import React, { useState } from "react";

export default function LocalVideo({
  videoUrl,
  title,
  autoPlay = false,
  muted = false,
  loop = false,
  controls = true,
  objectFit = "contain"
}) {
  const [hasError, setHasError] = useState(false);

  const handleError = (e) => {
    console.warn(`StudyUp: Video file not found: ${videoUrl}`, e);
    setHasError(true);
  };

  if (hasError) {
    return (
      <div 
        className="local-video-error-fallback"
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0B0508",
          color: "#8E8588",
          borderRadius: "16px",
          border: "1px dashed #28121D",
          padding: "20px",
          textAlign: "center"
        }}
      >
        <span style={{ fontSize: "1.8rem", marginBottom: "8px" }}>🎬</span>
        <span style={{ fontSize: "0.95rem", fontWeight: "700", color: "#E2DBDD" }}>
          Video unavailable
        </span>
        <span style={{ fontSize: "0.78rem", color: "#736B6E", marginTop: "4px" }}>
          {title || "Local Video"}
        </span>
      </div>
    );
  }

  return (
    <video
      src={videoUrl}
      title={title}
      autoPlay={autoPlay}
      muted={muted}
      loop={loop}
      controls={controls}
      playsInline
      preload="metadata"
      onError={handleError}
      style={{
        width: "100%",
        height: "100%",
        objectFit: objectFit,
        display: "block",
        backgroundColor: "#000000"
      }}
    >
      Your browser does not support video playback.
    </video>
  );
}
