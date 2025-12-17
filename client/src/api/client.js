// API client for PDF Tarot Reader
// Following ARCHITECTURE.md: Two endpoints, stateless, no axios bloat

const API_BASE = '/api';

/**
 * Analyze a PDF and get tarot reading
 * POST /api/analyze
 * @param {File} file - PDF file to analyze
 * @returns {Promise<{title: string, keywords: string[], aura: string, cards: Array<{position: string, name: string, meaning: string}>}>}
 */
export async function analyzePdf(file) {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE}/analyze`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Analysis failed' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }

  return response.json();
}

/**
 * Render PDF with tarot cover page
 * POST /api/render
 * @param {File} file - Original PDF file
 * @param {Object} analysis - Analysis result from analyzePdf
 * @returns {Promise<Blob>} - Merged PDF as blob
 */
export async function renderPdf(file, analysis) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('analysis', JSON.stringify(analysis));

  const response = await fetch(`${API_BASE}/render`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Render failed' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }

  return response.blob();
}

/**
 * Download a blob as a file
 * @param {Blob} blob - File blob to download
 * @param {string} filename - Suggested filename
 */
export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Validate file is a PDF
 * @param {File} file - File to validate
 * @returns {boolean}
 */
export function isValidPdf(file) {
  return file && file.type === 'application/pdf';
}

/**
 * Check file size (max 10MB per ARCHITECTURE.md)
 * @param {File} file - File to check
 * @returns {boolean}
 */
export function isValidFileSize(file) {
  const MAX_SIZE = 10 * 1024 * 1024; // 10MB
  return file && file.size <= MAX_SIZE;
}

/**
 * Format file size for display
 * @param {number} bytes - File size in bytes
 * @returns {string} - Formatted size string
 */
export function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}
