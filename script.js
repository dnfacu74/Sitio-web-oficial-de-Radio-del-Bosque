// Distribuye destellos sobre las guirnaldas de la imagen de referencia.
(() => {
  const layer = document.querySelector('.twinkles');
  if (!layer) return;
  // Coordenadas porcentuales adaptadas al diseño original 1672 x 941.
  const points = [
    [5,1],[12,9],[18,12],[24,10],[31,12],[39,9],[47,7],[53,7],[61,9],[69,10],[77,8],[85,10],[93,7],[98,2],
    [2,15],[7,23],[12,18],[18,15],[26,12],[36,10],[44,12],[56,11],[65,12],[74,14],[83,12],[91,16],[97,19],
    [1,78],[5,84],[10,89],[15,94],[21,96],[28,97],[72,97],[79,94],[85,91],[91,86],[96,81],[99,75],
    [48,14],[51,12],[54,15],[57,18],[46,22],[59,23]
  ];
  points.forEach(([x,y], i) => {
    const bulb = document.createElement('i');
    bulb.className = 'bulb';
    bulb.style.left = x + '%';
    bulb.style.top = y + '%';
    bulb.style.setProperty('--delay', (-((i * 0.37) % 3.8)) + 's');
    bulb.style.setProperty('--duration', (1.25 + ((i * 17) % 19) / 10) + 's');
    layer.appendChild(bulb);
  });
})();
