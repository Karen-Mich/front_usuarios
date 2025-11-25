const Loading = ({ message = 'Cargando...' }) => {
    return (
      <div style={styles.container}>
        <div style={styles.spinner}></div>
        <p>{message}</p>
      </div>
    );
  };
  
  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '3rem',
      gap: '1rem',
    },
    spinner: {
      width: '50px',
      height: '50px',
      border: '4px solid #e2e8f0',
      borderTopColor: '#4f46e5',
      borderRadius: '50%',
      animation: 'spin 0.8s linear infinite',
    },
  };
  
  export default Loading;