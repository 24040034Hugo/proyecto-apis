// Hover en tiles de landing
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.tile').forEach(tile => {
    tile.addEventListener('mouseenter', () => { tile.style.transform = 'translateY(-4px)'; });
    tile.addEventListener('mouseleave', () => { tile.style.transform = ''; });
  });
});
