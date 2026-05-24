import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

function HomePage() {
  const [videos, setVideos]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  useEffect(() => {
    api.get('/videos/')
      .then((res) => setVideos(res.data))
      .catch(() => setError('Videolar yüklenemedi!'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={styles.center}>Yükleniyor...</div>;
  if (error)   return <div style={styles.center}>{error}</div>;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🎬 Tüm Videolar</h2>

      {videos.length === 0 ? (
        <div style={styles.center}>Henüz hiç video yok.</div>
      ) : (
        <div style={styles.grid}>
          {videos.map((video) => (
            <Link to={`/video/${video.id}`} key={video.id} style={styles.card}>
              {/* Thumbnail */}
              <div style={styles.thumbnailBox}>
                {video.thumbnail ? (
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    style={styles.thumbnail}
                  />
                ) : (
                  <div style={styles.noThumbnail}>🎬</div>
                )}
              </div>

              {/* Video Bilgileri */}
              <div style={styles.info}>
                <h3 style={styles.videoTitle}>{video.title}</h3>
                <p style={styles.owner}>👤 {video.owner.username}</p>
                <div style={styles.meta}>
                  <span>👁 {video.views} görüntülenme</span>
                  <span>💬 {video.comment_count} yorum</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth:        '1200px',
    margin:          '0 auto',
    padding:         '24px',
    backgroundColor: '#0f0f1a',
    minHeight:       'calc(100vh - 60px)',
  },
  title: {
    color:        '#fff',
    marginBottom: '24px',
  },
  grid: {
    display:             'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap:                 '24px',
  },
  card: {
    backgroundColor: '#1a1a2e',
    borderRadius:    '10px',
    overflow:        'hidden',
    textDecoration:  'none',
    transition:      'transform 0.2s',
    cursor:          'pointer',
  },
  thumbnailBox: {
    width:           '100%',
    height:          '160px',
    backgroundColor: '#0f0f1a',
    display:         'flex',
    alignItems:      'center',
    justifyContent:  'center',
  },
  thumbnail: {
    width:      '100%',
    height:     '160px',
    objectFit:  'cover',
  },
  noThumbnail: {
    fontSize: '48px',
  },
  info: {
    padding: '12px',
  },
  videoTitle: {
    color:        '#fff',
    fontSize:     '15px',
    marginBottom: '6px',
    margin:       '0 0 6px 0',
  },
  owner: {
    color:        '#aaa',
    fontSize:     '13px',
    margin:       '0 0 8px 0',
  },
  meta: {
    display:  'flex',
    gap:      '12px',
    color:    '#888',
    fontSize: '12px',
  },
  center: {
    color:     '#aaa',
    textAlign: 'center',
    marginTop: '60px',
    fontSize:  '18px',
  },
};

export default HomePage;