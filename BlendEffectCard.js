// BlendEffectCard.js
const BlendEffectCard = `
<div class="BlendEffectCard relative w-full sm:w-[500px] bg-gray-900 backdrop-blur-3xl text-white
            rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.7)] border border-gray-800 select-none dactiv">

  <!-- Header -->
  <div class="flex items-center justify-between border-b border-gray-800 pb-4 mb-6">
    <div class="flex flex-col gap-1">
      <h2 class="text-2xl font-bold tracking-wider flex items-center gap-2 animate-pulse">🎨 Blend Effects</h2>
      <p class="text-gray-400 text-xs">All blend features in one card</p>
    </div>
    <!-- Toggle -->
    <label class="inline-flex items-center cursor-pointer">
      <input type="checkbox" class="sr-only peer">
      <div class="w-14 h-7 bg-gray-700 rounded-full peer-checked:bg-purple-500 relative
                  after:content-[''] after:absolute after:top-[1px] after:left-[1px]
                  after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all
                  peer-checked:after:translate-x-[100%] shadow-inner after:shadow-md"></div>
    </label>
  </div>

  <!-- Preview -->
  <section class="mb-6">
    <p class="text-xs text-gray-400 mb-3 font-medium uppercase tracking-wide flex items-center gap-1">👁️ Live Preview</p>
    <div class="rounded-3xl p-6 bg-gray-900/60 border border-gray-700 flex justify-center items-center h-48 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:scale-105 transition-transform duration-300">
      <div class="blend-preview w-32 h-32 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-2xl shadow-2xl mix-blend-multiply animate-pulse"></div>
    </div>
  </section>

  <!-- Blend Mode -->
  <section class="mb-5 space-y-3 bg-gray-900/40 backdrop-blur-md p-4 rounded-2xl border border-gray-700">
    <h3 class="text-sm font-semibold text-gray-300 flex items-center gap-1">🔀 Blend Mode</h3>
    <select class="w-full bg-gray-950/60 border border-gray-700 rounded-2xl px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 transition duration-300 hover:scale-[1.02]">
      <option value="normal">Normal</option>
      <option value="multiply">Multiply</option>
      <option value="screen">Screen</option>
      <option value="overlay">Overlay</option>
      <option value="darken">Darken</option>
      <option value="lighten">Lighten</option>
      <option value="color-dodge">Color Dodge</option>
      <option value="color-burn">Color Burn</option>
      <option value="hard-light">Hard Light</option>
      <option value="soft-light">Soft Light</option>
      <option value="difference">Difference</option>
      <option value="exclusion">Exclusion</option>
    </select>
  </section>

  <!-- Opacity -->
  <section class="mb-5 space-y-3 bg-gray-900/40 backdrop-blur-md p-4 rounded-2xl border border-gray-700">
    <h3 class="text-sm font-semibold text-gray-300 flex items-center gap-1">💧 Opacity</h3>
    <div class="flex items-center gap-3">
      <input type="range" min="0" max="1" step="0.05" value="1" class="w-full accent-purple-500 hover:accent-pink-500 transition duration-300">
      <input type="number" step="0.05" value="1" class="w-20 bg-gray-950/60 border border-gray-700 rounded-xl px-2 py-1 text-sm text-center focus:ring-1 focus:ring-purple-500">
    </div>
  </section>

  <!-- Gradient Overlay -->
  <section class="mb-5 space-y-3 bg-gray-900/40 backdrop-blur-md p-4 rounded-2xl border border-gray-700">
    <h3 class="text-sm font-semibold text-gray-300 flex items-center gap-1">🌈 Gradient Overlay</h3>
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-xs text-gray-400 mb-1">Start Color</label>
        <input type="color" value="#7f1dff" class="w-full h-12 rounded-xl border border-gray-700 cursor-pointer">
      </div>
      <div>
        <label class="block text-xs text-gray-400 mb-1">End Color</label>
        <input type="color" value="#3b82f6" class="w-full h-12 rounded-xl border border-gray-700 cursor-pointer">
      </div>
    </div>
  </section>

  <!-- Hue / Saturation / Brightness / Contrast -->
  <section class="mb-6 space-y-4 bg-gray-900/40 backdrop-blur-md p-4 rounded-2xl border border-gray-700">
    <h3 class="text-sm font-semibold text-gray-300 flex items-center gap-1">⚙️ Adjustments</h3>
    
    <div class="flex items-center gap-3">
      <label class="text-xs text-gray-400 w-24">Hue</label>
      <input type="range" min="0" max="360" value="0" class="w-full accent-pink-500">
    </div>
    <div class="flex items-center gap-3">
      <label class="text-xs text-gray-400 w-24">Saturation</label>
      <input type="range" min="0" max="200" value="100" class="w-full accent-purple-500">
    </div>
    <div class="flex items-center gap-3">
      <label class="text-xs text-gray-400 w-24">Brightness</label>
      <input type="range" min="0" max="200" value="100" class="w-full accent-green-500">
    </div>
    <div class="flex items-center gap-3">
      <label class="text-xs text-gray-400 w-24">Contrast</label>
      <input type="range" min="0" max="200" value="100" class="w-full accent-blue-500">
    </div>
  </section>

  <!-- Actions -->
  <div class="flex items-center justify-between pt-4 border-t border-gray-800">
    <button class="px-4 py-2 rounded-2xl bg-gray-800 border border-gray-700 hover:bg-gray-700 hover:scale-105 transition duration-300">Reset</button>
    <div class="flex gap-2">
      <button class="px-4 py-2 rounded-2xl bg-red-500 hover:bg-red-400 hover:scale-105 transition duration-300">Cancel</button>
      <button class="px-4 py-2 rounded-2xl bg-purple-500 text-black font-semibold hover:bg-purple-400 hover:scale-105 transition duration-300 shadow-lg">Apply</button>
    </div>
  </div>
</div>
`;

export default BlendEffectCard;
