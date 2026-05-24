import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

function MyVideosPage() {
  const [videos, setVideos]   = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate              = useNavigate();

  const fetchMyVideos = () => {
    api.get('/videos/my/')
      .then((res) => setVideos(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchMyVideos(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Videoyu silmek istediğinize emin misiniz?')) return;
    try {
      await api.delete(`/videos/${id}/delete/`);
      fetchMyVideos();  // Listeyi yenile
    } catch {
      alert('Video silinemedi!');
    }
  };

  if (loading) return <div style={styles.center}>Yükleniyor...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>🎬 Videolarım</h2>
        <Link to="/upload" style={styles.uploadBtn}>+ Video Yükle</Link>
      </div>

      {videos.length === 0 ? (
        <div style={styles.empty}>
          <p style={styles.emptyText}>Henüz hiç video yüklemediniz.</p>
          <Link to="/upload" style={styles.uploadBtn}>İlk Videoyu Yükle</Link>
        </div>
      ) : (
        <div style={styles.list}>
          {videos.map((video) => (
            <div key={video.id} style={styles.card}>
              {/* Thumbnail */}
              <div style={styles.thumbBox}>
                {video.thumbnail ? (
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    style={styles.thumb}
                  />
                ) : (
                  <div style={styles.noThumb}>🎬</div>
                )}
              </div>

              {/* Bilgiler */}
              <div style={styles.info}>
                <h3 style={styles.videoTitle}>{video.title}</h3>
                <p style={styles.meta}>
                  👁 {video.views} görüntülenme &nbsp;|&nbsp;
                  💬 {video.comment_count} yorum &nbsp;|&nbsp;
                  🕒 {new Date(video.created_at).toLocaleDateString('tr-TR')}
                </p>
                {video.description && (
                  <p style={styles.desc}>{video.description.slice(0, 100)}...</p>
                )}
              </div>

              {/* Butonlar */}
              <div style={styles.btnGroup}>
                <Link to={`/video/${video.id}`} style={styles.watchBtn}>▶ İzle</Link>
                <button
                  onClick={() => navigate(`/video/${video.id}/edit`)}
                  style={styles.editBtn}
                >
                  ✏️ Düzenle
                </button>
                <button
                  onClick={() => handleDelete(video.id)}
                  style={styles.deleteBtn}
                >
                  🗑️ Sil
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container:  { maxWidth: '900px', margin: '0 auto', padding: '24px', backgroundColor: '#0f0f1a', minHeight: 'calc(100vh - 60px)' },
  header:     { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  title:      { color: '#fff', margin: 0 },
  uploadBtn:  { backgroundColor: '#e94560', color: '#fff', padding: '8px 16px', borderRadius: '6px', textDecoration: 'none', fontSize: '14px' },
  list:       { display: 'flex', flexDirection: 'column', gap: '16px' },
  card:       { backgroundColor: '#1a1a2e', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '16px', padding: '16px' },
  thumbBox:   { width: '140px', height: '80px', backgroundColor: '#0f0f1a', borderRadius: '6px', overflow: 'hidden', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  thumb:      { width: '100%', height: '100%', objectFit: 'cover' },
  noThumb:    { fontSize: '32px' },
  info:       { flex: 1 },
  videoTitle: { color: '#fff', fontSize: '15px', margin: '0 0 6px 0' },
  meta:       { color: '#888', fontSize: '12px', margin: '0 0 6px 0' },
  desc:       { color: '#aaa', fontSize: '13px', margin: 0 },
  btnGroup:   { display: 'flex', flexDirection: 'column', gap: '8px' },
  watchBtn:   { backgroundColor: '#2a2a4a', color: '#fff', padding: '6px 12px', borderRadius: '6px', textDecoration: 'none', fontSize: '13px', textAlign: 'center' },
  editBtn:    { backgroundColor: '#2a2a4a', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' },
  deleteBtn:  { backgroundColor: '#e94560', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' },
  empty:      { textAlign: 'center', marginTop: '60px' },
  emptyText:  { color: '#aaa', fontSize: '18px', marginBottom: '20px' },
  center:     { color: '#aaa', textAlign: 'center', marginTop: '60px', fontSize: '18px' },
};

export default MyVideosPage;