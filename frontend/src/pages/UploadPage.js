import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

function UploadPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '' });
  const [videoFile, setVideoFile]     = useState(null);
  const [thumbnail, setThumbnail]     = useState(null);
  const [loading, setLoading]         = useState(false);
  const [error, setError]             = useState('');
  const [progress, setProgress]       = useState(0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!videoFile) { setError('Lütfen bir video dosyası seçin!'); return; }

    setLoading(true);
    setError('');

    // FormData ile dosya gönderimi
    const formData = new FormData();
    formData.append('title',       form.title);
    formData.append('description', form.description);
    formData.append('video_file',  videoFile);
    if (thumbnail) formData.append('thumbnail', thumbnail);

    try {
      const res = await api.post('/videos/create/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (e) => {
          const percent = Math.round((e.loaded * 100) / e.total);
          setProgress(percent);
        },
      });
      navigate(`/video/${res.data.id}`);
    } catch (err) {
      setError('Video yüklenemedi. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>📤 Video Yükle</h2>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Video Başlığı *</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              style={styles.input}
              placeholder="Videonuzun başlığı"
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Açıklama</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              style={styles.textarea}
              placeholder="Videonuz hakkında kısa bir açıklama..."
              rows={4}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Video Dosyası *</label>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setVideoFile(e.target.files[0])}
              style={styles.fileInput}
            />
            {videoFile && (
              <p style={styles.fileName}>✅ {videoFile.name}</p>
            )}
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Kapak Resmi (opsiyonel)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setThumbnail(e.target.files[0])}
              style={styles.fileInput}
            />
            {thumbnail && (
              <p style={styles.fileName}>✅ {thumbnail.name}</p>
            )}
          </div>

          {/* Yükleme progress bar */}
          {loading && (
            <div style={styles.progressBox}>
              <div style={styles.progressBar}>
                <div style={{ ...styles.progressFill, width: `${progress}%` }} />
              </div>
              <p style={styles.progressText}>%{progress} yüklendi...</p>
            </div>
          )}

          <button
            type="submit"
            style={styles.button}
            disabled={loading}
          >
            {loading ? 'Yükleniyor...' : '📤 Videoyu Yükle'}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container:    { display: 'flex', justifyContent: 'center', padding: '40px 24px', backgroundColor: '#0f0f1a', minHeight: 'calc(100vh - 60px)' },
  card:         { backgroundColor: '#1a1a2e', padding: '40px', borderRadius: '12px', width: '100%', maxWidth: '600px' },
  title:        { color: '#fff', textAlign: 'center', marginBottom: '24px' },
  formGroup:    { marginBottom: '20px' },
  label:        { display: 'block', color: '#aaa', marginBottom: '6px', fontSize: '14px' },
  input:        { width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #333', backgroundColor: '#0f0f1a', color: '#fff', fontSize: '14px', boxSizing: 'border-box' },
  textarea:     { width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #333', backgroundColor: '#0f0f1a', color: '#fff', fontSize: '14px', boxSizing: 'border-box', resize: 'vertical' },
  fileInput:    { color: '#aaa', fontSize: '14px' },
  fileName:     { color: '#4caf50', fontSize: '13px', marginTop: '6px' },
  button:       { width: '100%', padding: '12px', backgroundColor: '#e94560', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', cursor: 'pointer', marginTop: '8px' },
  error:        { backgroundColor: '#ff000022', color: '#ff6b6b', padding: '10px', borderRadius: '6px', marginBottom: '16px', fontSize: '14px' },
  progressBox:  { marginBottom: '16px' },
  progressBar:  { backgroundColor: '#333', borderRadius: '4px', height: '8px', overflow: 'hidden' },
  progressFill: { backgroundColor: '#e94560', height: '100%', transition: 'width 0.3s' },
  progressText: { color: '#aaa', fontSize: '13px', marginTop: '6px' },
};

export default UploadPage;