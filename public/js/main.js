/**
 * Main JavaScript - Common Functionality
 */

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Add loading state to buttons
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn') && !e.target.disabled) {
    const icon = e.target.querySelector('i');
    if (icon && !icon.classList.contains('fa-spinner')) {
      // Store original icon
      icon.dataset.original = icon.className;
    }
  }
});

// Toast notifications
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  
  Object.assign(toast.style, {
    position: 'fixed',
    top: '20px',
    right: '20px',
    padding: '1rem 1.5rem',
    background: type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3',
    color: 'white',
    borderRadius: '6px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    zIndex: '10000',
    animation: 'slideIn 0.3s ease'
  });
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Confirm before leaving page if there are unsaved changes
let hasUnsavedChanges = false;

window.addEventListener('beforeunload', (e) => {
  if (hasUnsavedChanges) {
    e.preventDefault();
    e.returnValue = '';
  }
});

// Export functions
window.showToast = showToast;
window.hasUnsavedChanges = false;
