import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>📺 VideoTube</Link>

      <div style={styles.menu}>
        {user ? (
          <>
            <span style={styles.username}>👤 {user.username}</span>
            <Link to="/upload"    style={styles.link}>Video Yükle</Link>
            <Link to="/my-videos" style={styles.link}>Videolarım</Link>
            <button onClick={logout} style={styles.button}>Çıkış</button>
          </>
        ) : (
          <>
            <Link to="/login"    style={styles.link}>Giriş Yap</Link>
            <Link to="/register" style={styles.link}>Kayıt Ol</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display:         'flex',
    justifyContent:  'space-between',
    alignItems:      'center',
    padding:         '12px 24px',
    backgroundColor: '#1a1a2e',
    color:           '#fff',
  },
  logo: {
    color:          '#e94560',
    fontSize:       '22px',
    fontWeight:     'bold',
    textDecoration: 'none',
  },
  menu: {
    display:    'flex',
    alignItems: 'center',
    gap:        '16px',
  },
  link: {
    color:          '#fff',
    textDecoration: 'none',
    fontSize:       '14px',
  },
  username: {
    color:    '#e94560',
    fontSize: '14px',
  },
  button: {
    backgroundColor: '#e94560',
    color:           '#fff',
    border:          'none',
    padding:         '6px 14px',
    borderRadius:    '4px',
    cursor:          'pointer',
    fontSize:        '14px',
  },
};

export default Navbar;