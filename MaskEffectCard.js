// MaskEffectCard.js
const MaskEffectCard = `
<div class="MaskEffectCard relative w-full sm:w-[460px] bg-gray-900 backdrop-blur-lg text-white 
            rounded-3xl p-6 shadow-2xl border border-gray-800 select-nonen dactiv">

  <!-- Header -->
  <div class="flex items-center justify-between border-b border-gray-800 pb-4 mb-6">
    <div class="flex flex-col gap-1">
      <h2 class="text-2xl font-bold tracking-wide flex items-center gap-2">
        🎭 Mask Effects
      </h2>
      <p class="text-gray-400 text-xs">Customize masking styles & shapes</p>
    </div>
    <!-- Toggle -->
    <label class="inline-flex items-center cursor-pointer">
      <input type="checkbox" class="sr-only peer">
      <div class="w-12 h-6 bg-gray-600 rounded-full peer-checked:bg-green-500 relative 
                  after:content-[''] after:absolute after:top-[2px] after:left-[2px]
                  after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all
                  peer-checked:after:translate-x-full shadow-inner"></div>
    </label>
  </div>

  <!-- Preview -->
  <section class="mb-6">
    <p class="text-xs text-gray-400 mb-3 font-medium uppercase tracking-wide flex items-center gap-1">
      👁️ Live Preview
    </p>
    <div class="rounded-3xl p-6 bg-gray-900/60 border border-gray-700 flex justify-center items-center h-44 shadow-inner transition-transform duration-300 hover:scale-105">
      <div class="mask-preview w-28 h-28 bg-gradient-to-r from-green-400 to-blue-500 rounded-xl shadow-2xl transition-all duration-300"></div>
    </div>
  </section>

  <!-- Mask Shape -->
  <section class="mb-5 space-y-3 bg-gray-900/50 backdrop-blur-md p-4 rounded-2xl border border-gray-700">
    <h3 class="text-sm font-semibold text-gray-300 flex items-center gap-1">🔷 Mask Shape</h3>
    <select class="w-full bg-gray-950 border border-gray-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 transition">
      <option value="rounded-lg">Rectangle</option>
      <option value="rounded-full">Circle</option>
      <option value="clip-polygon">Polygon</option>
      <option value="ellipse">Ellipse</option>
      <option value="custom">Custom Path</option>
    </select>
  </section>

  <!-- Intensity & Blur -->
  <section class="mb-5 space-y-5 bg-gray-900/50 backdrop-blur-md p-4 rounded-2xl border border-gray-700">
    <h3 class="text-sm font-semibold text-gray-300 flex items-center gap-1">⚙️ Mask Controls</h3>
    <div class="grid gap-4">
      <!-- Opacity -->
      <div>
        <label class="block text-xs text-gray-400 mb-1 flex items-center gap-1">💧 Opacity</label>
        <div class="flex items-center gap-3">
          <input type="range" min="0" max="1" step="0.05" value="1" class="w-full accent-green-500">
          <input type="number" step="0.05" value="1" class="w-20 bg-gray-950 border border-gray-700 rounded-xl px-2 py-1 text-sm text-center focus:ring-1 focus:ring-green-500">
        </div>
      </div>
      <!-- Blur -->
      <div>
        <label class="block text-xs text-gray-400 mb-1 flex items-center gap-1">🌫 Blur (px)</label>
        <div class="flex items-center gap-3">
          <input type="range" min="0" max="50" step="1" value="0" class="w-full accent-green-500">
          <input type="number" step="1" value="0" class="w-20 bg-gray-950 border border-gray-700 rounded-xl px-2 py-1 text-sm text-center focus:ring-1 focus:ring-green-500">
        </div>
      </div>
    </div>
  </section>

  <!-- Gradient Mask -->
  <section class="mb-6 space-y-3 bg-gray-900/50 backdrop-blur-md p-4 rounded-2xl border border-gray-700">
    <h3 class="text-sm font-semibold text-gray-300 flex items-center gap-1">🎨 Gradient Mask</h3>
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-xs text-gray-400 mb-1 flex items-center gap-1">🟢 Start Color</label>
        <input type="color" value="#22c55e" class="w-full h-12 rounded-xl border border-gray-700 cursor-pointer">
      </div>
      <div>
        <label class="block text-xs text-gray-400 mb-1 flex items-center gap-1">🔵 End Color</label>
        <input type="color" value="#3b82f6" class="w-full h-12 rounded-xl border border-gray-700 cursor-pointer">
      </div>
    </div>
  </section>

  <!-- Actions -->
  <div class="flex items-center justify-between pt-4 border-t border-gray-800">
    <button class="px-4 py-2 rounded-2xl bg-gray-800 border border-gray-700 hover:bg-gray-700 transition hover:scale-105">Reset</button>
    <div class="flex gap-2">
      <button class="px-4 py-2 rounded-2xl bg-red-500 hover:bg-red-400 transition hover:scale-105">Cancel</button>
      <button class="px-4 py-2 rounded-2xl bg-green-500 text-black font-semibold hover:bg-green-400 transition hover:scale-105 shadow-lg">Apply</button>
    </div>
  </div>
</div>
`;

export default MaskEffectCard;
