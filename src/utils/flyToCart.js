export function createFlyImage(src, fromRect, toRect) {
  const img = document.createElement("img");
  img.src = src;
  img.style.position = "fixed";
  img.style.left = `${fromRect.left}px`;
  img.style.top = `${fromRect.top}px`;
  img.style.width = `${fromRect.width}px`;
  img.style.height = `${fromRect.height}px`;
  img.style.transition = "transform 0.7s ease, opacity 0.7s ease, left 0.7s ease, top 0.7s ease";
  img.style.zIndex = 9999;
  img.style.borderRadius = "8px";
  document.body.appendChild(img);

  requestAnimationFrame(() => {
    img.style.left = `${toRect.left}px`;
    img.style.top = `${toRect.top}px`;
    const scaleX = toRect.width / fromRect.width;
    const scaleY = toRect.height / fromRect.height;
    img.style.transform = `scale(${scaleX}, ${scaleY})`;
    img.style.opacity = "0.6";
  });

  setTimeout(() => { img.remove(); }, 800);
}
