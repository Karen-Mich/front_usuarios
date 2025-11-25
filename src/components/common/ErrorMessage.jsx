const ErrorMessage = ({ message, onClose }) => {
    if (!message) return null;
  
    return (
      <div style={styles.container}>
        <span style={styles.icon}>⚠️</span>
        <p style={styles.text}>{message}</p>
        {onClose && (
          <button style={styles.button} onClick={onClose}>×</button>
        )}
      </div>
    );
  };
  
  const styles = {
    container: {
      backgroundColor: '#fee2e2',
      borderLeft: '4px solid #ef4444',
      borderRadius: '8px',
      padding: '1rem',
      marginBottom: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
    },
    icon: {
      fontSize: '1.5rem',
    },
    text: {
      color: '#991b1b',
      fontWeight: '500',
      flex: 1,
      margin: 0,
    },
    button: {
      background: 'transparent',
      border: 'none',
      color: '#991b1b',
      fontSize: '1.5rem',
      cursor: 'pointer',
    },
  };
  
  export default ErrorMessage;