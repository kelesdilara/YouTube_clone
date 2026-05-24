import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

function VideoDetailPage() {
  const { id }          = useParams();
  const { user }        = useAuth();
  const navigate        = useNavigate();
  const [video, setVideo]         = useState(null);
  const [loading, setLoading]     = useState(true);
  const [comment, setComment]     = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]         = useState('');

  const fetchVideo = useCallback(() => {
    api.get(`/videos/${id}/`)
      .then((res) => setVideo(res.data))
      .catch(() => setError('Video bulunamadı!'))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => { fetchVideo(); }, [fetchVideo]);

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setSubmitting(true);
    try {
      await api.post(`/videos/${id}/comment/`, { text: comment });
      setComment('');
      fetchVideo();   // Yorumları yenile
    } catch {
      setError('Yorum gönderilemedi!');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await api.delete(`/videos/comments/${commentId}/delete/`);
      fetchVideo();
    } catch {
      setError('Yorum silinemedi!');
    }
  };

  const handleDeleteVideo = async () => {
    if (!window.confirm('Videoyu silmek istediğinize emin misiniz?')) return;
    try {
      await api.delete(`/videos/${id}/delete/`);
      navigate('/');
    } catch {
      setError('Video silinemedi!');
    }
  };

  if (loading) return <div style={styles.center}>Yükleniyor...</div>;
  if (error)   return <div style={styles.center}>{error}</div>;
  if (!video)  return null;

  const isOwner = user && user.id === video.owner.id;

  return (
    <div style={styles.container}>
      {/* Video Oynatıcı */}
      <div style={styles.playerBox}>
        <video
          controls
          style={styles.player}
          src={video.video_file}
        />
      </div>

      {/* Video Bilgileri */}
      <div style={styles.content}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>{video.title}</h1>
            <p style={styles.meta}>
              👤 {video.owner.username} &nbsp;|&nbsp;
              👁 {video.views} görüntülenme &nbsp;|&nbsp;
              🕒 {new Date(video.created_at).toLocaleDateString('tr-TR')}
            </p>
          </div>

          {/* Sadece sahibi görebilir */}
          {isOwner && (
            <div style={styles.actions}>
              <button
                onClick={() => navigate(`/video/${id}/edit`)}
                style={styles.editBtn}
              >
                ✏️ Düzenle
              </button>
              <button
                onClick={handleDeleteVideo}
                style={styles.deleteBtn}
              >
                🗑️ Sil
              </button>
            </div>
          )}
        </div>

        {/* Açıklama */}
        {video.description && (
          <div style={styles.description}>
            <p style={styles.descText}>{video.description}</p>
          </div>
        )}

        {/* Yorumlar */}
        <div style={styles.commentsSection}>
          <h3 style={styles.commentsTitle}>
            💬 Yorumlar ({video.comments.length})
          </h3>

          {/* Yorum Formu */}
          {user ? (
            <form onSubmit={handleComment} style={styles.commentForm}>
              <input
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Yorumunuzu yazın..."
                style={styles.commentInput}
              />
              <button
                type="submit"
                style={styles.commentBtn}
                disabled={submitting}
              >
                {submitting ? '...' : 'Gönder'}
              </button>
            </form>
          ) : (
            <p style={styles.loginWarn}>
              Yorum yapmak için{' '}
              <a href="/login" style={styles.link}>giriş yapın</a>.
            </p>
          )}

          {/* Yorum Listesi */}
          {video.comments.length === 0 ? (
            <p style={styles.noComment}>Henüz yorum yok. İlk yorumu siz yapın!</p>
          ) : (
            video.comments.map((c) => (
              <div key={c.id} style={styles.commentCard}>
                <div style={styles.commentHeader}>
                  <span style={styles.commentAuthor}>👤 {c.author.username}</span>
                  <span style={styles.commentDate}>
                    {new Date(c.created_at).toLocaleDateString('tr-TR')}
                  </span>
                </div>
                <p style={styles.commentText}>{c.text}</p>

                {/* Sadece kendi yorumunu silebilir */}
                {user && user.id === c.author.id && (
                  <button
                    onClick={() => handleDeleteComment(c.id)}
                    style={styles.deleteComment}
                  >
                    🗑️ Sil
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container:      { backgroundColor: '#0f0f1a', minHeight: 'calc(100vh - 60px)' },
  playerBox:      { backgroundColor: '#000', display: 'flex', justifyContent: 'center' },
  player:         { width: '100%', maxHeight: '500px' },
  content:        { maxWidth: '900px', margin: '0 auto', padding: '24px' },
  header:         { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' },
  title:          { color: '#fff', fontSize: '22px', margin: '0 0 8px 0' },
  meta:           { color: '#aaa', fontSize: '13px' },
  actions:        { display: 'flex', gap: '10px' },
  editBtn:        { backgroundColor: '#2a2a4a', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '6px', cursor: 'pointer' },
  deleteBtn:      { backgroundColor: '#e94560', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '6px', cursor: 'pointer' },
  description:    { backgroundColor: '#1a1a2e', padding: '16px', borderRadius: '8px', marginBottom: '24px' },
  descText:       { color: '#ccc', fontSize: '14px', lineHeight: '1.6', margin: 0 },
  commentsSection:{ marginTop: '24px' },
  commentsTitle:  { color: '#fff', marginBottom: '16px' },
  commentForm:    { display: 'flex', gap: '10px', marginBottom: '24px' },
  commentInput:   { flex: 1, padding: '10px 12px', borderRadius: '6px', border: '1px solid #333', backgroundColor: '#1a1a2e', color: '#fff', fontSize: '14px' },
  commentBtn:     { backgroundColor: '#e94560', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer' },
  commentCard:    { backgroundColor: '#1a1a2e', padding: '14px', borderRadius: '8px', marginBottom: '12px' },
  commentHeader:  { display: 'flex', justifyContent: 'space-between', marginBottom: '8px' },
  commentAuthor:  { color: '#e94560', fontSize: '13px', fontWeight: 'bold' },
  commentDate:    { color: '#666', fontSize: '12px' },
  commentText:    { color: '#ccc', fontSize: '14px', margin: '0 0 8px 0' },
  deleteComment:  { backgroundColor: 'transparent', color: '#e94560', border: 'none', cursor: 'pointer', fontSize: '12px', padding: 0 },
  loginWarn:      { color: '#aaa', fontSize: '14px' },
  noComment:      { color: '#666', fontSize: '14px' },
  link:           { color: '#e94560' },
  center:         { color: '#aaa', textAlign: 'center', marginTop: '60px', fontSize: '18px' },
};

export default VideoDetailPage;