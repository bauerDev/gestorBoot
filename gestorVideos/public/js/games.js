document.addEventListener('DOMContentLoaded', function() {
  const addButtons = document.querySelectorAll('.add-to-collection');
  
  addButtons.forEach(button => {
    button.addEventListener('click', async function() {
      const gameId = this.dataset.gameId;
      
      try {
        const response = await fetch('/add-game', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ gameId })
        });
        
        const data = await response.json();
        
        if (data.success) {
          showAlert('successAlert');
          this.style.display = 'none'; // Ocultar botón
        } else {
          alert(data.message || 'Error al añadir juego');
        }
      } catch (error) {
        alert('Error de conexión');
      }
    });
  });
  
  function showAlert(alertId) {
    const alert = document.getElementById(alertId);
    alert.style.display = 'block';
    setTimeout(() => {
      alert.style.display = 'none';
    }, 3000);
  }
});
