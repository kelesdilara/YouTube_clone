import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

function EditVideoPage() {
  const { id }     = useParams();
  const { user }   = useAuth();
  const navigate   = useNavigate();

  const [form, setForm]           = useState({ title: '', description: '' });
  const [thumbnail, setThumbnail] = useState(null);
  const [loading, setLoading]     = useState(true);
  const [saving, setSaving]       = useState(false);
  const [error, setError]         = useState('');

  useEffect(() => {
    api.get(`/videos/${id}/`)
      .then((res) => {
        const video = res.data;
        if (!user || user.id !== video.owner.id) {
          navigate('/');
          return;
        }
        setForm({ title: video.title, description: video.description || '' });
      })
      .catch(() => setError('Video yüklenemedi!'))
      .finally(() => setLoading(false));
  }, [id, user, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('description', form.description);
    if (thumbnail) formData.append('thumbnail', thumbnail);

    try {
      await api.patch(`/videos/${id}/update/`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      navigate(`/video/${id}`);
    } catch (err) {
      const data = err.response?.data;
      if (data) {
        setError(Object.values(data).flat().join(' '));
      } else {
        setError('Video güncellenemedi. Lütfen tekrar deneyin.');
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div style={styles.center}>Yükleniyor...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>✏️ Videoyu Düzenle</h2>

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
            <label style={styles.label}>Kapak Resmi Değiştir (opsiyonel)</label>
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

          <div style={styles.btnRow}>
            <button
              type="button"
              onClick={() => navigate(`/video/${id}`)}
              style={styles.cancelBtn}
            >
              İptal
            </button>
            <button type="submit" style={styles.saveBtn} disabled={saving}>
              {saving ? 'Kaydediliyor...' : '💾 Kaydet'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container:  { display: 'flex', justifyContent: 'center', padding: '40px 24px', backgroundColor: '#0f0f1a', minHeight: 'calc(100vh - 60px)' },
  card:       { backgroundColor: '#1a1a2e', padding: '40px', borderRadius: '12px', width: '100%', maxWidth: '600px' },
  title:      { color: '#fff', textAlign: 'center', marginBottom: '24px' },
  formGroup:  { marginBottom: '20px' },
  label:      { display: 'block', color: '#aaa', marginBottom: '6px', fontSize: '14px' },
  input:      { width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #333', backgroundColor: '#0f0f1a', color: '#fff', fontSize: '14px', boxSizing: 'border-box' },
  textarea:   { width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #333', backgroundColor: '#0f0f1a', color: '#fff', fontSize: '14px', boxSizing: 'border-box', resize: 'vertical' },
  fileInput:  { color: '#aaa', fontSize: '14px' },
  fileName:   { color: '#4caf50', fontSize: '13px', marginTop: '6px' },
  btnRow:     { display: 'flex', gap: '12px', marginTop: '8px' },
  cancelBtn:  { flex: 1, padding: '12px', backgroundColor: '#2a2a4a', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', cursor: 'pointer' },
  saveBtn:    { flex: 1, padding: '12px', backgroundColor: '#e94560', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', cursor: 'pointer' },
  error:      { backgroundColor: '#ff000022', color: '#ff6b6b', padding: '10px', borderRadius: '6px', marginBottom: '16px', fontSize: '14px' },
  center:     { color: '#aaa', textAlign: 'center', marginTop: '60px', fontSize: '18px' },
};

export default EditVideoPage;
