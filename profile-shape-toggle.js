// JS to toggle profile image shapes and animation
// Assumes the shape/animation buttons and #profile-image-box exist

document.addEventListener('DOMContentLoaded', function() {
  const imageBox = document.getElementById('profile-image-box');
  const squircleBtn = document.getElementById('squircle-btn');
  const hexagonBtn = document.getElementById('hexagon-btn');
  const circleBtn = document.getElementById('circle-btn');
  const animateBtn = document.getElementById('animate-btn');
  
  // Helper to clear shape classes
  function clearShape() {
    imageBox.classList.remove('shape-squircle', 'shape-hexagon', 'shape-circle');
    squircleBtn.classList.remove('active');
    hexagonBtn.classList.remove('active');
    circleBtn.classList.remove('active');
  }

  squircleBtn.addEventListener('click', function() {
    clearShape();
    imageBox.classList.add('shape-squircle');
    squircleBtn.classList.add('active');
  });
  hexagonBtn.addEventListener('click', function() {
    clearShape();
    imageBox.classList.add('shape-hexagon');
    hexagonBtn.classList.add('active');
  });
  circleBtn.addEventListener('click', function() {
    clearShape();
    imageBox.classList.add('shape-circle');
    circleBtn.classList.add('active');
  });

  animateBtn.addEventListener('click', function() {
    imageBox.classList.toggle('animated-border');
    animateBtn.classList.toggle('active');
  });

  // Default: squircle
  clearShape();
  imageBox.classList.add('shape-squircle');
  squircleBtn.classList.add('active');
});
