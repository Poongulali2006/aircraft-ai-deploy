import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  UploadCloud,
  FileText,
  Loader2,
  CheckCircle,
} from "lucide-react";
import "./Upload.css";

export default function Upload() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const loadingSteps = [
    "Reading Dataset...",
    "Cleaning Dataset...",
    "Analyzing Engine Sensors...",
    "Predicting Remaining Useful Life...",
    "Generating Prediction..."
  ];

  // -----------------------
  // Drag Events
  // -----------------------

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();

    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateFile(e.target.files[0]);
    }
  };

  // -----------------------
  // Validate File
  // -----------------------

  const validateFile = (uploadedFile) => {
    const extension = uploadedFile.name
      .split(".")
      .pop()
      .toLowerCase();

    if (extension !== "txt" && extension !== "csv") {
      alert("Please upload only .txt or .csv files");
      return;
    }

    setFile(uploadedFile);
  };

  // -----------------------
  // Analyze Dataset
  // -----------------------

  const handleAnalyze = async () => {
    if (!file) {
      alert("Please select a dataset first.");
      return;
    }

    try {
      setIsAnalyzing(true);

      const interval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= loadingSteps.length - 1) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 1000);

      const formData = new FormData();
      formData.append("file", file);

      const response = await axios.post(
  "https://aircraft-ai-backend.onrender.com/predict",
  formData
);
      console.log("Prediction:", response.data);

      clearInterval(interval);

      navigate("/result", {
        state: {
          ...response.data,
          filename: file.name,
        },
      });

    } catch (err) {
  console.log(err);
  console.log(err.response);
  console.log(err.response?.data);
  alert(JSON.stringify(err.response?.data || err.message));
}
  };
    // -----------------------
  // UI
  // -----------------------

  return (
    <div className="upload-page">
      <div className="bg-grid"></div>

      {isAnalyzing ? (
        <div className="analyzer-loading-screen animate-fade-up">

          <div className="loading-logo-box">
            <Loader2
              className="animate-spin loading-icon-blue"
              size={60}
            />
          </div>

          <h2>Processing Engine Dataset</h2>

          <p className="loading-sub">
            AI is analyzing engine sensor values...
          </p>

          <div className="loading-steps-list">

            {loadingSteps.map((step, index) => {

              let status = "pending";
              let icon = <div className="step-dot"></div>;

              if (index < currentStep) {
                status = "completed";
                icon = (
                  <CheckCircle
                    size={18}
                    className="step-check"
                  />
                );
              }

              if (index === currentStep) {
                status = "active";
                icon = (
                  <Loader2
                    size={18}
                    className="animate-spin"
                  />
                );
              }

              return (
                <div
                  key={index}
                  className={`loading-step-item ${status}`}
                >
                  {icon}
                  <span>{step}</span>
                </div>
              );

            })}

          </div>

          <div className="loading-progress-bar-container">
            <div
              className="loading-progress-bar"
              style={{
                width: `${
                  ((currentStep + 1) /
                    loadingSteps.length) *
                  100
                }%`,
              }}
            ></div>
          </div>

        </div>
      ) : (

        <div className="container upload-container animate-fade-up">

          <div className="upload-header">

            <h2 className="h2">
              Upload Engine Dataset
            </h2>

            <p className="text-lg">
              Upload NASA CMAPSS engine dataset for
              Remaining Useful Life prediction.
            </p>

          </div>

          <div
            className={`upload-drop-zone ${
              isDragActive ? "drag-active" : ""
            } ${file ? "file-ready" : ""}`}

            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >            {file ? (

              <div className="file-info-view">

                <FileText
                  size={60}
                  className="file-ready-icon"
                />

                <h3 className="file-name">
                  {file.name}
                </h3>

                <p className="file-size">
                  {(file.size / 1024).toFixed(2)} KB
                </p>

                <button
                  className="btn btn-secondary"
                  onClick={() => setFile(null)}
                >
                  Remove File
                </button>

              </div>

            ) : (

              <div className="upload-prompt">

                <UploadCloud
                  size={70}
                  className="upload-cloud-icon"
                />

                <h3>
                  Drag & Drop Dataset Here
                </h3>

                <p>
                  Supports .TXT and .CSV files
                </p>

                <div className="file-input-wrapper">

                  <label
                    htmlFor="dataset-upload"
                    className="btn btn-secondary"
                  >
                    Browse Dataset
                  </label>

                  <input
                    id="dataset-upload"
                    type="file"
                    accept=".txt,.csv"
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                  />

                </div>

              </div>

            )}

          </div>

          <div className="upload-actions">

            <button
              className="btn btn-primary btn-glow analyze-btn"
              disabled={!file}
              onClick={handleAnalyze}
            >
              Analyze Dataset
            </button>

          </div>

        </div>

      )}

    </div>
  );
}
          