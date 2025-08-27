import { useState } from "react";

export default function Publicacion() {

  const [meGusta, setMeGusta] = useState(0);
  const [meDivierte, setMeDivierte] = useState(0);
  const [meSorprende, setMeSorprende] = useState(0);

  const [comentario, setComentario] = useState("");
  const [comentarios, setComentarios] = useState([]);
  const [error, setError] = useState("");

  const handleMeGusta = () => {
    setMeGusta(meGusta + 1);
  };

  const handleMeDivierte = () => {
    setMeDivierte(meDivierte + 1);
  };

  const handleMeSorprende = () => {
    setMeSorprende(meSorprende + 1);
  };

  const handleComentarioChange = (e) => {
    setComentario(e.target.value);
    setError("");
  };

  const handleComentar = () => {
    if (comentario.trim() === "") {
      setError("El comentario no puede estar vacío");
      return;
    }
    
    if (comentario.length > 40) {
      setError("El comentario no puede superar los 40 caracteres");
      return;
    }

    setComentarios([...comentarios, comentario]);
    setComentario("");
    setError("");
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '0 auto',
      backgroundColor: 'white',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      borderRadius: '8px',
      overflow: 'hidden',
      marginTop: '32px'
    }}>
      <div style={{
        background: 'linear-gradient(to right, #60a5fa, #a78bfa)',
        height: '200px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ color: 'white', fontSize: '60px' }}>Foto viral wow</div>
      </div>
      
      <div style={{ padding: '16px' }}>
        <p style={{ color: '#374151', fontWeight: '500', marginBottom: '16px' }}>
          ¡Mi primer post en React jiji!
        </p>
        
        <div style={{
          display: 'flex',
          gap: '16px',
          marginBottom: '16px',
          borderBottom: '1px solid #e5e7eb',
          paddingBottom: '16px'
        }}>
          <button
            onClick={handleMeGusta}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#fecaca',
              padding: '8px 12px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <span style={{ fontSize: '20px' }}>❤</span>
            <span style={{ fontSize: '14px', fontWeight: '500' }}>{meGusta}</span>
          </button>
          
          <button
            onClick={handleMeDivierte}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#fef3c7',
              padding: '8px 12px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <span style={{ fontSize: '20px' }}>😂</span>
            <span style={{ fontSize: '14px', fontWeight: '500' }}>{meDivierte}</span>
          </button>
          
          <button
            onClick={handleMeSorprende}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#dbeafe',
              padding: '8px 12px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <span style={{ fontSize: '20px' }}>😲</span>
            <span style={{ fontSize: '14px', fontWeight: '500' }}>{meSorprende}</span>
          </button>
        </div>
        
        <div style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
            <input
              type="text"
              value={comentario}
              onChange={handleComentarioChange}
              placeholder="Escribe un comentario... porfis"
              maxLength="40"
              style={{
                flex: '1',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                padding: '8px 12px',
                outline: 'none'
              }}
            />
            <button
              onClick={handleComentar}
              style={{
                backgroundColor: '#3b82f6',
                color: 'white',
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Comentar
            </button>
          </div>
          
          {error && (
            <p style={{ color: '#ef4444', fontSize: '14px' }}>{error}</p>
          )}
          
          <p style={{ fontSize: '12px', color: '#6b7280', textAlign: 'right' }}>
            {comentario.length}/40
          </p>
        </div>
        
        {comentarios.length > 0 && (
          <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '12px' }}>
            <h4 style={{ fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
              Comentarios:
            </h4>
            {comentarios.map((com, index) => (
              <div key={index} style={{
                backgroundColor: '#f9fafb',
                borderRadius: '8px',
                padding: '8px',
                marginBottom: '8px'
              }}>
                <p style={{ fontSize: '14px', color: '#374151' }}>{com}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}