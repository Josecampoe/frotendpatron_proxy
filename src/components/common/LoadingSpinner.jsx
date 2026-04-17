const LoadingSpinner = () => (
  <div style={{ display: 'flex', justifyContent: 'center', padding: '8px' }}>
    <div style={{
      width: 20, height: 20, border: '3px solid #e5e7eb',
      borderTop: '3px solid #7c3aed', borderRadius: '50%',
      animation: 'spin 0.8s linear infinite'
    }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

export default LoadingSpinner;
