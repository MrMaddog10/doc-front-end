import React, { useState } from "react";
import api from "../services/api";
import "./Upload.css";

const Upload = () => {
  const [stagedFiles, setStagedFiles] = useState([]);
  const [currentFile, setCurrentFile] = useState(null);
  const [documentType, setDocumentType] = useState("");
  const [documentNumber, setDocumentNumber] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [isRequesting, setIsRequesting] = useState(false);

  const handleRequestCode = async () => {
    if (!userEmail) {
      setMessage("Please enter your registered email ❌");
      return;
    }
    setIsRequesting(true);
    try {
      const response = await api.post("/employees/request-code", { email: userEmail });
      setMessage(response.data.message);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to send code ❌");
    } finally {
      setIsRequesting(false);
    }
  };

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setCurrentFile(selected);
  };

  const addToBatch = () => {
    if (!currentFile || !documentType || !documentNumber) {
      setMessage("Please select a file, document type, and enter document number first ❌");
      return;
    }
    
    const isDuplicate = stagedFiles.some(f => f.file.name === currentFile.name && f.type === documentType);
    if (isDuplicate) {
      setMessage("This file with this type is already in the batch ❌");
      return;
    }

    setStagedFiles([...stagedFiles, { 
      file: currentFile, 
      type: documentType, 
      number: documentNumber 
    }]);

    // Reset current selection for next item
    setCurrentFile(null);
    setDocumentType("");
    setDocumentNumber("");
    setMessage("Added to batch! You can add more or upload now ✅");
  };

  const removeStagedFile = (index) => {
    setStagedFiles(stagedFiles.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (stagedFiles.length === 0 || !verificationCode) {
      setMessage("Please enter verification code and add at least one document to the batch ❌");
      return;
    }

    setIsUploading(true);
    setMessage("");
    setProgress(0);

    const formData = new FormData();
    formData.append("verificationCode", verificationCode);
    
    stagedFiles.forEach((item) => {
      formData.append("files", item.file);
      formData.append("documentType", item.type);
      formData.append("documentNumber", item.number);
    });

    try {
      const response = await api.post("/employees/upload-by-code", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (progressEvent) => {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setProgress(percent);
        },
      });

      if (response.data.success) {
        setMessage(`${stagedFiles.length} Document(s) Uploaded Successfully ✅`);
        setProgress(0);
        setStagedFiles([]);
        setVerificationCode("");
      }
    } catch (error) {
      console.error("Upload error:", error);
      const errorMsg = error.response?.data?.message || "Upload Failed ❌";
      setMessage(errorMsg);
      setProgress(0);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="main-container">
      <div className="auth-container">
        <div className="left-panel">
          <h1>Upload Documents</h1>
          <p>
            Securely upload your documents <br /> for verification process
          </p>
        </div>

        <div className="right-panel">
          <h2>Employee Document Upload</h2>

          <input
            type="text"
            placeholder="Enter Verification Code (e.g. EMP123)"
            value={verificationCode}
            onChange={(e) => setVerificationCode(e.target.value.toUpperCase())}
            className="input-field"
          />

          <select
            value={documentType}
            onChange={(e) => setDocumentType(e.target.value)}
            className="input-field"
          >
            <option value="">Select Document Type</option>
            <option value="AADHAR">Aadhar Card</option>
            <option value="PAN">PAN Card</option>
            <option value="OFFER">Offer Letter</option>
            <option value="EXPERIENCE">Experience Letter</option>
          </select>

          <input
            type="text"
            placeholder="Enter Document Number (e.g. Aadhaar/PAN #)"
            value={documentNumber}
            onChange={(e) => setDocumentNumber(e.target.value)}
            className="input-field"
          />

          <input
            type="file"
            onChange={handleFileChange}
            className="input-field"
            id="file-upload"
            style={{ display: 'none' }}
          />
          <label htmlFor="file-upload" className="file-label">
            {currentFile ? `Selected: ${currentFile.name}` : "Choose File"}
          </label>

          <button 
            className="add-batch-btn" 
            onClick={addToBatch} 
            disabled={!currentFile || !documentType || !documentNumber}
          >
            Add to Batch
          </button>

          {stagedFiles.length > 0 && (
            <div className="staged-section">
              <h3>Batch Documents ({stagedFiles.length})</h3>
              <div className="file-list">
                {stagedFiles.map((item, index) => (
                  <div key={index} className="file-item">
                    <div className="file-info">
                      <span className="file-type-badge">{item.type}</span>
                      <span className="file-name">{item.file.name}</span>
                    </div>
                    <button onClick={() => removeStagedFile(index)} className="remove-file-btn">×</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {progress > 0 && (
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          )}

          <button 
            className="verify-btn" 
            onClick={handleUpload} 
            disabled={isUploading || stagedFiles.length === 0}
          >
            {isUploading ? "Uploading Batch..." : "Upload All Documents"}
          </button>

          {message && <p className={`message ${message.includes("✅") ? "success" : "error"}`}>{message}</p>}

          <div className="divider"><span>OR</span></div>
          
          <div className="request-code-section">
            <p className="small-text">Didn't receive your verification code? Enter registered email:</p>
            <div className="input-group">
              <input 
                type="email" 
                placeholder="registered.email@example.com"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                className="input-field-small"
              />
              <button 
                className="send-code-btn" 
                onClick={handleRequestCode}
                disabled={isRequesting}
              >
                {isRequesting ? "..." : "Resend Code"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upload;
