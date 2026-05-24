import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function RegisterPage() {
  const { register }    = useAuth();
  const navigate        = useNavigate();
  const [form, setForm] = useState({
    username: '', email: '', password: '', password2: ''
  });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.password2) {
      setError('Şifreler eşleşmiyor!');
      return;
    }

    setLoading(true);
    try {
      await register(form.username, form.email, form.password, form.password2);
      navigate('/');
    } catch (err) {
      const data = err.response?.data;
      if (data) {
        // Django'dan gelen hata mesajlarını göster
        const messages = Object.values(data).flat().join(' ');
        setError(messages);
      } else {
        setError('Kayıt sırasında bir hata oluştu!');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Kayıt Ol</h2>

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
            <label style={styles.label}>E-posta</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              style={styles.input}
              placeholder="ornek@email.com"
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

          <div style={styles.formGroup}>
            <label style={styles.label}>Şifre Tekrar</label>
            <input
              name="password2"
              type="password"
              value={form.password2}
              onChange={handleChange}
              style={styles.input}
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? 'Kayıt yapılıyor...' : 'Kayıt Ol'}
          </button>
        </form>

        <p style={styles.footer}>
          Zaten hesabın var mı?{' '}
          <Link to="/login" style={styles.link}>Giriş Yap</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display:         'flex',
    justifyContent:  'center',
    alignItems:      'center',
    minHeight:       'calc(100vh - 60px)',
    backgroundColor: '#0f0f1a',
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

export default RegisterPage;