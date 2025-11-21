import React, { useState } from 'react';

export default function App() {
  const [link, setLink] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleDownload = async () => {
    setError('');
    setMessage('');
    if (!link.trim()) {
      setError('Link tidak boleh kosong');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://192.168.0.107:3001/api/download?url=' + encodeURIComponent(link));
      const data = await response.json();

      if (data.videoUrl) {
        setMessage(<a href={data.videoUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#0077ff' }}>Klik sini untuk download video</a>);
      } else {
        setError('Video tidak bisa diunduh');
      }
    } catch (err) {
      setError('Gagal menghubungi server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      maxWidth: '400px', margin: '20px auto', padding: '20px', borderRadius: '10px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontFamily: 'Poppins, sans-serif',
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #ff355d, #00c3ff)', borderRadius: '10px', padding: '30px 20px',
        textAlign: 'center', color: 'white', marginBottom: '20px',
      }}>
        <div style={{ fontSize: '32px', marginBottom: '10px' }}>⬇️</div>
        <h1 style={{ fontWeight: '600', fontSize: '24px' }}>TikTok Downloader</h1>
        <p style={{ fontWeight: '300', fontSize: '14px', marginTop: '5px' }}>Unduh video TikTok tanpa watermark dengan mudah</p>
      </div>

      <input
        type="text"
        placeholder="Tempel link TikTok di sini..."
        value={link}
        onChange={(e) => setLink(e.target.value)}
        style={{
          width: '100%', padding: '10px 15px', fontSize: '14px', borderRadius: '6px',
          border: '1px solid #ddd', marginBottom: '10px', outline: 'none',
        }}
      />
      <button
        onClick={handleDownload}
        disabled={loading}
        style={{
          width: '100%', backgroundColor: '#ff355d', color: 'white', fontWeight: '600',
          padding: '10px 0', border: 'none', borderRadius: '6px', cursor: loading ? 'not-allowed' : 'pointer',
        }}
      >
        {loading ? 'Downloading...' : 'Download'}
      </button>

      {error && <p style={{ color: 'red', marginTop: '15px' }}>{error}</p>}
      {message && <p style={{ color: 'green', marginTop: '15px' }}>{message}</p>}

      <div style={{
        marginTop: '25px', backgroundColor: '#e9f5ff', padding: '15px', borderRadius: '8px',
        fontSize: '13px', lineHeight: '1.5',
      }}>
        <strong>Cara Menggunakan:</strong>
        <ol style={{ paddingLeft: '20px', marginTop: '10px' }}>
          <li>Buka aplikasi TikTok dan pilih video yang ingin diunduh</li>
          <li>Tekan tombol "Bagikan" dan salin tautan video</li>
          <li>Tempel tautan di kolom di atas dan tekan tombol "Download"</li>
          <li>Pilih opsi download sesuai keinginan Anda</li>
        </ol>
      </div>
    </div>
  );
}
