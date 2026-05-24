import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function LoginPage() {
  const { login }       = useAuth();
  const navigate        = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.username, form.password);
      navigate('/');
    } catch (err) {
      setError('Kullanıcı adı veya şifre hatalı!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Giriş Yap</h2>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Kullanıcı Adı</label>
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              style={styles.input}
              placeholder="kullanıcı adınız"
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Şifre</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              style={styles.input}
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
          </button>
        </form>

        <p style={styles.footer}>
          Hesabın yok mu?{' '}
          <Link to="/register" style={styles.link}>Kayıt Ol</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display:        'flex',
    justifyContent: 'center',
    alignItems:     'center',
    minHeight:      'calc(100vh - 60px)',
    backgroundColor:'#0f0f1a',
  },
  card: {
    backgroundColor: '#1a1a2e',
    padding:         '40px',
    borderRadius:    '12px',
    width:           '100%',
    maxWidth:        '400px',
  },
  title: {
    color:        '#fff',
    textAlign:    'center',
    marginBottom: '24px',
  },
  formGroup: {
    marginBottom: '16px',
  },
  label: {
    display:      'block',
    color:        '#aaa',
    marginBottom: '6px',
    fontSize:     '14px',
  },
  input: {
    width:           '100%',
    padding:         '10px 12px',
    borderRadius:    '6px',
    border:          '1px solid #333',
    backgroundColor: '#0f0f1a',
    color:           '#fff',
    fontSize:        '14px',
    boxSizing:       'border-box',
  },
  button: {
    width:           '100%',
    padding:         '12px',
    backgroundColor: '#e94560',
    color:           '#fff',
    border:          'none',
    borderRadius:    '6px',
    fontSize:        '16px',
    cursor:          'pointer',
    marginTop:       '8px',
  },
  error: {
    backgroundColor: '#ff000022',
    color:           '#ff6b6b',
    padding:         '10px',
    borderRadius:    '6px',
    marginBottom:    '16px',
    fontSize:        '14px',
  },
  footer: {
    color:     '#aaa',
    textAlign: 'center',
    marginTop: '20px',
    fontSize:  '14px',
  },
  link: {
    color:          '#e94560',
    textDecoration: 'none',
  },
};

export default LoginPage;