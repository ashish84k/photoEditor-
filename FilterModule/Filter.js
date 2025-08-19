

function FilterRange() {
  const filterRange = document.querySelector(".FilterRange");
  const valueDisplay = document.querySelector(".FilterRangeValue");
  const ColorChooser = document.querySelector(".ColorChooser");
  const imageCanvas = document.querySelector(".imageCanvas");
  const ctx = imageCanvas.getContext("2d", { willReadFrequently: true });

  if (!filterRange || !valueDisplay || !ColorChooser || !ctx) return;

  
  // Empty initially, user ke choose karne par banega
  const HistoryRange = {};

  let currentColor = null;
  let originalImageData = ctx.getImageData(0, 0, imageCanvas.width, imageCanvas.height);
  let pendingFrame = null;
  let temp = null;

  // Slider change
  filterRange.addEventListener("input", (e) => {
    valueDisplay.textContent = `${e.target.value}%`;

    if (currentColor) {
      HistoryRange[currentColor].rangeValue = parseInt(e.target.value, 10);
      scheduleUpdate();
    }
  });

  // Color button change
  ColorChooser.addEventListener("click", (e) => {
    const colorBtn = e.target.closest("button");
    if (!colorBtn || !colorBtn.id) return;

    if (temp) temp.classList.remove("ring-2");
    temp = colorBtn;
    currentColor = colorBtn.id;
    colorBtn.classList.add("ring-2");

    

    // Agar history me nahi hai to create karo
    if (!HistoryRange[currentColor]) {
      HistoryRange[currentColor] = { rangeValue: 0 };
    }

    filterRange.value = HistoryRange[currentColor].rangeValue;
    valueDisplay.textContent = `${filterRange.value}%`;

    scheduleUpdate();
  });

  // Debounced update
  function scheduleUpdate() {
    if (pendingFrame) cancelAnimationFrame(pendingFrame);
    pendingFrame = requestAnimationFrame(applyAllFilters);
  }

  function applyAllFilters() {
    // fresh copy from original data
    let imgData = new ImageData(
      new Uint8ClampedArray(originalImageData.data),
      originalImageData.width,
      originalImageData.height
    );
    let data = imgData.data;

    // pre-calc active factors
    const factors = {};
    for (const color in HistoryRange) {
      const value = HistoryRange[color].rangeValue;
      if (value) factors[color] = 1 + value / 100;
    }

    // single pass pixel loop
    for (let i = 0; i < data.length; i += 4) {
      let r = data[i], g = data[i + 1], b = data[i + 2];

      if (factors.green && g > r && g > b) {
        g = Math.min(255, g * factors.green);
      }
      if (factors.red && r > g && r > b) {
        r = Math.min(255, r * factors.red);
      }
      if (factors.blue && b > r && b > g) {
        b = Math.min(255, b * factors.blue);
      }

      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
    }

    ctx.putImageData(imgData, 0, 0);
    pendingFrame = null;
  }
}

export default FilterRange;
