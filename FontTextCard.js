// FontTextCard.js
const FontTextCard = `
<div class="FontTextCard dactiv bg-gray-900 text-white 
            w-[440px] rounded-2xl p-6 shadow-2xl  select-none">

  <!-- Header -->
  <div class="flex items-center justify-between mb-6">
    <div>
      <h2 class="text-lg font-semibold">Font & Text</h2>
      <p class="text-gray-400 text-xs">Customize typography in detail</p>
    </div>
    <!-- Toggle -->
    <label class="inline-flex items-center cursor-pointer">
      <input type="checkbox" class="sr-only peer">
      <div class="w-12 h-6 bg-gray-600 rounded-full peer-checked:bg-green-500 relative 
                  after:content-[''] after:absolute after:top-[2px] after:left-[2px]
                  after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all
                  peer-checked:after:translate-x-full"></div>
    </label>
  </div>

  <!-- Preview -->
  <section class="mb-6">
    <p class="text-xs text-gray-400 mb-1">Preview</p>
    <div class="rounded-lg p-4 bg-gray-800 border border-gray-700">
      <p class="preview-text text-xl font-semibold tracking-normal leading-snug">
        Aa — The quick brown fox jumps
      </p>
    </div>
  </section>

  <!-- Typography -->
  <section class="mb-5">
    <p class="text-xs text-gray-400 mb-2 font-medium uppercase tracking-wide">Typography</p>
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-xs text-gray-400 mb-1">Font Family</label>
        <select class="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm">
          <option>Inter</option>
          <option>Poppins</option>
          <option>Roboto</option>
          <option>Montserrat</option>
          <option>Serif</option>
          <option>Monospace</option>
        </select>
      </div>
      <div>
        <label class="block text-xs text-gray-400 mb-1">Weight</label>
        <select class="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm">
          <option value="300">Light</option>
          <option value="400" selected>Regular</option>
          <option value="500">Medium</option>
          <option value="600">Semibold</option>
          <option value="700">Bold</option>
          <option value="800">Extra Bold</option>
        </select>
      </div>
    </div>
  </section>

  <!-- Size & Spacing -->
  <section class="mb-5">
    <p class="text-xs text-gray-400 mb-2 font-medium uppercase tracking-wide">Size & Spacing</p>
    <div class="space-y-4">
      <div>
        <label class="block text-xs text-gray-400 mb-1">Font Size (px)</label>
        <div class="flex items-center gap-2">
          <input type="range" min="10" max="96" value="24" class="w-full accent-green-500">
          <input type="number" value="24" class="w-16 bg-gray-800 border border-gray-700 rounded-lg px-2 py-1 text-sm text-center">
        </div>
      </div>
      <div>
        <label class="block text-xs text-gray-400 mb-1">Line Height</label>
        <div class="flex items-center gap-2">
          <input type="range" min="0.8" max="2" step="0.05" value="1.4" class="w-full accent-green-500">
          <input type="number" step="0.05" value="1.4" class="w-16 bg-gray-800 border border-gray-700 rounded-lg px-2 py-1 text-sm text-center">
        </div>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-xs text-gray-400 mb-1">Letter Spacing</label>
          <div class="flex items-center gap-2">
            <input type="range" min="-2" max="10" step="0.5" value="0" class="w-full accent-green-500">
            <input type="number" step="0.5" value="0" class="w-16 bg-gray-800 border border-gray-700 rounded-lg px-2 py-1 text-sm text-center">
          </div>
        </div>
        <div>
          <label class="block text-xs text-gray-400 mb-1">Word Spacing</label>
          <div class="flex items-center gap-2">
            <input type="range" min="-2" max="20" step="1" value="0" class="w-full accent-green-500">
            <input type="number" step="1" value="0" class="w-16 bg-gray-800 border border-gray-700 rounded-lg px-2 py-1 text-sm text-center">
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Styles -->
  <section class="mb-5">
    <p class="text-xs text-gray-400 mb-2 font-medium uppercase tracking-wide">Text Style</p>
    <div class="flex gap-2 mb-3">
      <button class="flex-1 py-2 rounded-lg bg-gray-800 border border-gray-700 hover:bg-gray-700 text-sm">Italic</button>
      <button class="flex-1 py-2 rounded-lg bg-gray-800 border border-gray-700 hover:bg-gray-700 text-sm">Underline</button>
      <button class="flex-1 py-2 rounded-lg bg-gray-800 border border-gray-700 hover:bg-gray-700 text-sm">Strike</button>
    </div>
    <div class="grid grid-cols-4 gap-2">
      <button class="py-2 rounded-lg bg-gray-800 border border-gray-700 hover:bg-gray-700 text-sm">Left</button>
      <button class="py-2 rounded-lg bg-gray-800 border border-gray-700 hover:bg-gray-700 text-sm">Center</button>
      <button class="py-2 rounded-lg bg-gray-800 border border-gray-700 hover:bg-gray-700 text-sm">Right</button>
      <button class="py-2 rounded-lg bg-gray-800 border border-gray-700 hover:bg-gray-700 text-sm">Justify</button>
    </div>
  </section>

<!-- Colors -->
<section class="mb-6">
  <p class="text-xs text-gray-400 mb-3 font-medium uppercase tracking-wide">Colors</p>
  <div>
    <!-- Text Color -->
    <div>
      <label class="block text-xs text-gray-400 mb-2">Text Color</label>
      <div class="flex items-center gap-3">
        <label class="relative cursor-pointer">
          <input type="color" value="#ffffff" class="absolute inset-0 opacity-0 cursor-pointer">
          <div class="h-10 w-12 rounded-md border border-gray-600 shadow-inner"
               style="background-color: #ffffff;"></div>
        </label>
        <input type="text" value="#ffffff"
          class="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-2 py-1 text-sm text-gray-200 focus:ring-1 focus:ring-green-500">
      </div>
    </div>

    <!-- Background Color -->
    <div>
      <label class="block text-xs text-gray-400 mb-2">Background</label>
      <div class="flex items-center gap-3">
        <label class="relative cursor-pointer">
          <input type="color" value="#111827" class="absolute inset-0 opacity-0 cursor-pointer">
          <div class="h-10 w-12 rounded-md border border-gray-600 shadow-inner"
               style="background-color: #111827;"></div>
        </label>
        <input type="text" value="#111827"
          class="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-2 py-1 text-sm text-gray-200 focus:ring-1 focus:ring-green-500">
      </div>
    </div>

  </div>
</section>


  <!-- Effects -->
  <section class="mb-6">
    <p class="text-xs text-gray-400 mb-2 font-medium uppercase tracking-wide">Effects</p>
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-xs text-gray-400 mb-1">Transform</label>
        <select class="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm">
          <option>None</option>
          <option>UPPERCASE</option>
          <option>lowercase</option>
          <option>Capitalize</option>
        </select>
      </div>
      <div>
        <label class="block text-xs text-gray-400 mb-1">Text Shadow</label>
        <select class="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm">
          <option>None</option>
          <option>Soft</option>
          <option>Medium</option>
          <option>Heavy</option>
          <option>Glow</option>
        </select>
      </div>
    </div>
  </section>

  <!-- Actions -->
  <div class="flex items-center justify-between">
    <button class="px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 hover:bg-gray-700">Reset</button>
    <div class="flex gap-2">
      <button class="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-400">Cancel</button>
      <button class="px-4 py-2 rounded-lg bg-green-500 text-black font-medium hover:bg-green-400">Apply</button>
    </div>
  </div>
</div>
`;

export default FontTextCard;
