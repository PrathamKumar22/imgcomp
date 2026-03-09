const upload = document.getElementById("upload");
const previewImg = document.getElementById("previewImg");
const compressBtn = document.getElementById("compressBtn");
const qualityInput = document.getElementById("quality");

let originalImage = null;

upload.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    previewImg.src = event.target.result;
    previewImg.style.display = "block";
    originalImage = new Image();
    originalImage.src = event.target.result;
  };
  reader.readAsDataURL(file);
});

compressBtn.addEventListener("click", () => {
  if (!originalImage) {
    alert("Please upload an image first!");
    return;
  }

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  // Keep original size (can resize if needed)
  canvas.width = originalImage.width;
  canvas.height = originalImage.height;

  ctx.drawImage(originalImage, 0, 0, canvas.width, canvas.height);

  // Compress with quality slider
  const quality = parseFloat(qualityInput.value);
  const compressedDataUrl = canvas.toDataURL("image/jpeg", quality);

  // Trigger download
  const link = document.createElement("a");
  link.href = compressedDataUrl;
  link.download = "compressed-image.jpg";
  link.click();
});
