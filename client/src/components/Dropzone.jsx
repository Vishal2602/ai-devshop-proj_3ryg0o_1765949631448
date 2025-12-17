import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { dropzoneVariants, pulse } from '../lib/animations';
import { isValidPdf, isValidFileSize, formatFileSize } from '../api/client';
import './Dropzone.css';

const MAX_SIZE = 10 * 1024 * 1024; // 10MB

export default function Dropzone({
  onFileAccepted,
  isUploading = false,
  uploadProgress = 0,
  error = null,
}) {
  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      const rejection = rejectedFiles[0];
      const errorCode = rejection.errors[0]?.code;

      if (errorCode === 'file-too-large') {
        return; // Let the dropzone handle this
      }
      if (errorCode === 'file-invalid-type') {
        return; // Let the dropzone handle this
      }
    }

    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];

      if (!isValidPdf(file)) {
        return;
      }

      if (!isValidFileSize(file)) {
        return;
      }

      onFileAccepted(file);
    }
  }, [onFileAccepted]);

  const {
    getRootProps,
    getInputProps,
    isDragActive,
    isDragReject,
    fileRejections,
  } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
    },
    maxFiles: 1,
    maxSize: MAX_SIZE,
    disabled: isUploading,
  });

  const getVariant = () => {
    if (isDragReject) return 'reject';
    if (isDragActive) return 'active';
    return 'idle';
  };

  const getErrorMessage = () => {
    if (error) return error;
    if (fileRejections.length > 0) {
      const errorCode = fileRejections[0].errors[0]?.code;
      if (errorCode === 'file-too-large') {
        return `File too large. Maximum size is ${formatFileSize(MAX_SIZE)}`;
      }
      if (errorCode === 'file-invalid-type') {
        return 'Only PDF files are accepted';
      }
    }
    return null;
  };

  const errorMessage = getErrorMessage();

  return (
    <motion.div
      {...getRootProps()}
      className={`dropzone ${isUploading ? 'dropzone--uploading' : ''} ${isDragReject ? 'dropzone--reject' : ''}`}
      variants={dropzoneVariants}
      initial="idle"
      animate={getVariant()}
      whileHover={!isUploading ? "hover" : undefined}
    >
      <input {...getInputProps()} />

      <AnimatePresence mode="wait">
        {isUploading ? (
          <motion.div
            key="uploading"
            className="dropzone-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="upload-spinner">
              <motion.svg
                viewBox="0 0 50 50"
                className="spinner-svg"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx="25"
                  cy="25"
                  r="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeDasharray="80, 200"
                  strokeLinecap="round"
                />
              </motion.svg>
            </div>
            <p className="dropzone-text">Consulting the spirits...</p>
            <div className="progress-bar">
              <motion.div
                className="progress-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: uploadProgress / 100 }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <span className="progress-text">{Math.round(uploadProgress)}%</span>
          </motion.div>
        ) : (
          <motion.div
            key="idle"
            className="dropzone-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="dropzone-icon"
              variants={pulse}
              animate="animate"
            >
              <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M32 42V22M32 22L24 30M32 22L40 30" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M52 42V50C52 52.2 50.2 54 48 54H16C13.8 54 12 52.2 12 50V42" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="20" y="10" width="24" height="32" rx="2" strokeLinecap="round" />
                <path d="M26 18H38M26 24H34" strokeLinecap="round" opacity="0.5" />
              </svg>
            </motion.div>

            <p className="dropzone-text">
              {isDragActive ? 'Release to divine your document' : 'Drop your PDF here'}
            </p>
            <p className="dropzone-subtext">or click to browse</p>
            <p className="dropzone-hint">Maximum file size: 10MB</p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {errorMessage && (
          <motion.div
            className="dropzone-error"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="error-icon">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
            </svg>
            {errorMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
