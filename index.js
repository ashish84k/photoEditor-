import FilterCard from "./FilterCard.js";
import Tigger from "./modul.js";
import ColorGradingCard from "./ColorGradingCard.js";
import RotateFilter from "./RotateFilter.js";
import PhotoCropCard from "./PhotoCropCard.js";
import FontTextCard from "./FontTextCard.js";
import MaskEffectCard from "./MaskEffectCard.js";
import BlendEffectCard from "./BlendEffectCard.js";
import Download from "./Download.js";
import FilterRange from "./FilterModule/Filter.js";
import Upload from "./FilterModule/fileUpload.js";
import RotateFilterJS from "./FilterModule/RotateFilterJS.js";


const right = document.querySelector(".right");
const CONTROLS = document.querySelector(".control");

// Insert all UI cards
CONTROLS.insertAdjacentHTML("beforeend", FilterCard);
CONTROLS.insertAdjacentHTML("beforeend", ColorGradingCard);
CONTROLS.insertAdjacentHTML("beforeend", RotateFilter);
CONTROLS.insertAdjacentHTML("beforeend", PhotoCropCard);
CONTROLS.insertAdjacentHTML("beforeend", FontTextCard);
CONTROLS.insertAdjacentHTML("beforeend", MaskEffectCard);
CONTROLS.insertAdjacentHTML("beforeend", BlendEffectCard);
right.insertAdjacentHTML("beforeend", Download);

// UI event listeners
const Filters = document.querySelector(".Filters");
const filterCard = document.querySelector(".filterCard");
// const colorGradingCard = document.querySelector(".ColorGradingCard");

Filters.addEventListener("click", () => {
  Tigger(filterCard, "active", "toggle");
});

const MoreColorGrading = document.querySelector(".MoreColorGrading");
MoreColorGrading.addEventListener("click", () => {
  // Tigger(colorGradingCard, "active", "toggle");

  alert("not Emplimented...");
});

const Rotation = document.querySelector(".Rotation");
const rotateFilter = document.querySelector(".RotateFilter");
Rotation.addEventListener("click", () => {
  Tigger(rotateFilter, "active", "toggle");
});

const CropTrigger = document.querySelector(".Crop");
const photoCropCard = document.querySelector(".PhotoCropCard");
CropTrigger.addEventListener("click", () => {
  Tigger(photoCropCard, "active", "toggle");
});

const Text = document.querySelector(".Text");
const fontTextCard = document.querySelector(".FontTextCard ");
Text.addEventListener("click", () => {
  Tigger(fontTextCard, "active", "toggle");
});

const Mask = document.querySelector(".Mask");
const maskEffectCard = document.querySelector(".MaskEffectCard ");
Mask.addEventListener("click", () => {
  Tigger(maskEffectCard, "active", "toggle");
});

const Blend = document.querySelector(".Blend");
const blendEffectCard = document.querySelector(".BlendEffectCard ");
Blend.addEventListener("click", () => {
  Tigger(blendEffectCard, "active", "toggle");
});

const Downloadbtn = document.querySelector(".Download");
const downloadbox = document.querySelector(".download ");
Downloadbtn.addEventListener("click", () => {
  Tigger(downloadbox, "active", "toggle");
});

// ------------------- Canvas Setup -------------------
const imageCanvas = document.querySelector(".imageCanvas");
const ctx = imageCanvas.getContext("2d");

const editorWidth = 2000;
const editorHeight = 2000;
imageCanvas.width = editorWidth;
imageCanvas.height = editorHeight;

Upload((success, url) => {
  if (success) {
    const img = new Image();
    img.src = url;

    img.onload = () => {
      let scale = Math.min(editorWidth / img.width, editorHeight / img.height);
      let newWidth = img.width * scale;
      let newHeight = img.height * scale;

      let offsetX = (editorWidth - newWidth) / 2;
      let offsetY = (editorHeight - newHeight) / 2;

      ctx.drawImage(img, offsetX, offsetY, newWidth, newHeight);
      
      FilterRange();
      RotateFilterJS();
    };
  }
});
