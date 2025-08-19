// RotateFilterUploadConfirm.js
const RotateFilterJS = (uploadedImg) => {
  const rotateCard = document.querySelector(".RotateFilter");
  const imageCanvas = document.querySelector(".imageCanvas");
  const ctx = imageCanvas.getContext("2d");
  if (!rotateCard || !imageCanvas || !ctx) return;

  let img = new Image();
  img.src = uploadedImg ? uploadedImg : imageCanvas.toDataURL();

  img.onload = () => {
    // Set canvas size to image
    imageCanvas.width = img.width;
    imageCanvas.height = img.height;
    redraw();
  };

  let currentRotation = 0;
  let flipH = false;
  let flipV = false;
  let isSelecting = false;
  let selection = null;
  let startPoint = null;
  let timerInterval = null;
  let timerSeconds = 30;
  let pendingCrop = false;

  const rotateBtn = rotateCard.querySelector("button:nth-child(1)");
  const flipBtn = rotateCard.querySelector("button:nth-child(2)");
  const cropBtn = rotateCard.querySelector("button:nth-child(3)");
  const filterBtns = rotateCard.querySelectorAll(".flex.flex-wrap button");
  const applyBtn = rotateCard.querySelector("button.bg-green-500");
  const timerDisplay = rotateCard.querySelector(".flex.items-center p");

  function startTimer(seconds = 30) {
    timerSeconds = seconds;
    if (timerInterval) clearInterval(timerInterval);
    timerDisplay.textContent = formatTime(timerSeconds);
    timerInterval = setInterval(() => {
      timerSeconds--;
      timerDisplay.textContent = formatTime(timerSeconds);
      if (timerSeconds <= 0) clearInterval(timerInterval);
    }, 1000);
  }

  function formatTime(sec) {
    return `00:${sec.toString().padStart(2, "0")}s`;
  }

  function redraw() {
    ctx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
    ctx.save();
    ctx.translate(imageCanvas.width / 2, imageCanvas.height / 2);
    ctx.rotate((currentRotation * Math.PI) / 180);
    ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);
    ctx.restore();

    if (isSelecting && selection) {
      ctx.strokeStyle = "red";
      ctx.lineWidth = 2;
      ctx.strokeRect(selection.x, selection.y, selection.w, selection.h);
    }
  }

  // Rotate
  rotateBtn.addEventListener("click", () => {
    currentRotation = (currentRotation + 90) % 360;
    redraw();
  });

  // Flip
  flipBtn.addEventListener("click", () => {
    flipH = !flipH;
    redraw();
  });

  // Crop toggle
  cropBtn.addEventListener("click", () => {
    isSelecting = !isSelecting;
    if (!isSelecting) selection = null;
    redraw();
  });

  // Mouse events
  imageCanvas.addEventListener("mousedown", (e) => {
    if (!isSelecting) return;
    const rect = imageCanvas.getBoundingClientRect();
    const scaleX = imageCanvas.width / rect.width;
    const scaleY = imageCanvas.height / rect.height;

    startPoint = { 
      x: (e.clientX - rect.left) * scaleX, 
      y: (e.clientY - rect.top) * scaleY 
    };
    selection = { x: startPoint.x, y: startPoint.y, w: 0, h: 0 };

    const moveHandler = (ev) => {
      const mx = (ev.clientX - rect.left) * scaleX;
      const my = (ev.clientY - rect.top) * scaleY;
      selection.w = mx - startPoint.x;
      selection.h = my - startPoint.y;
      redraw();
    };

    const upHandler = () => {
      imageCanvas.removeEventListener("mousemove", moveHandler);
      imageCanvas.removeEventListener("mouseup", upHandler);
      if (selection && Math.abs(selection.w) > 10 && Math.abs(selection.h) > 10) {
        pendingCrop = true;
        const confirmCrop = confirm("Do you want to crop the selected area?");
        if (confirmCrop) {
          performCrop();
        } else {
          selection = null;
          pendingCrop = false;
          redraw();
        }
      }
    };

    imageCanvas.addEventListener("mousemove", moveHandler);
    imageCanvas.addEventListener("mouseup", upHandler);
  });

  function performCrop() {
    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = Math.abs(selection.w);
    tempCanvas.height = Math.abs(selection.h);
    const tCtx = tempCanvas.getContext("2d");
    tCtx.drawImage(
      imageCanvas,
      selection.x,
      selection.y,
      selection.w,
      selection.h,
      0,
      0,
      selection.w,
      selection.h
    );
    img.src = tempCanvas.toDataURL();
    imageCanvas.width = tempCanvas.width;
    imageCanvas.height = tempCanvas.height;
    selection = null;
    pendingCrop = false;
    redraw();
  }

  // Filters
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.textContent.toLowerCase();
      switch (filter) {
        case "none": ctx.filter = "none"; break;
        case "brightness": ctx.filter = "brightness(1.3)"; break;
        case "contrast": ctx.filter = "contrast(1.5)"; break;
        case "saturation": ctx.filter = "saturate(1.5)"; break;
        case "vintage": ctx.filter = "sepia(0.6) contrast(1.2)"; break;
      }
      redraw();
    });
  });

  // Apply
  applyBtn.addEventListener("click", () => {
    if (pendingCrop && selection) {
      performCrop();
    } else {
      img.src = imageCanvas.toDataURL();
    }

    currentRotation = 0;
    flipH = false;
    flipV = false;
    ctx.filter = "none";
    startTimer(30);
    redraw();
  });

  redraw();
  startTimer(30);
};

export default RotateFilterJS;
