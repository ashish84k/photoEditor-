const RotateFilter = `

<div class="bg-gray-900 text-white w-96 relative rounded-2xl p-6 shadow-xl dactiv RotateFilter">
  
  <!-- Header -->
  <div class="flex items-center justify-between mb-6">
    <div>
      <h2 class="text-lg font-semibold">Image Editor</h2>
      <p class="text-gray-400 text-sm">Tools</p>
    </div>
    <label class="inline-flex items-center cursor-pointer">
      <input type="checkbox" class="sr-only peer">
      <div class="w-11 h-6 bg-gray-600 rounded-full peer peer-checked:bg-green-500 relative after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all peer-checked:after:translate-x-full"></div>
    </label>
  </div>

  <!-- Transform Options -->
  <p class="mb-2 text-sm text-gray-400">Transform</p>
  <div class="flex justify-between mb-6">
    <button class="px-4 py-2 rounded-xl bg-gray-700 hover:bg-gray-600">Rotate</button>
    <button class="px-4 py-2 rounded-xl bg-yellow-500 text-black font-medium">Flip</button>
    <button class="px-4 py-2 rounded-xl bg-gray-700 hover:bg-gray-600">Crop</button>
  </div>

  <!-- Filters -->
  <p class="mb-2 text-sm text-gray-400">Filters</p>
  <div class="flex flex-wrap gap-2 mb-6">
    <button class="px-3 py-1 rounded-xl bg-white text-black">None</button>
    <button class="px-3 py-1 rounded-xl bg-gray-700">Brightness</button>
    <button class="px-3 py-1 rounded-xl bg-gray-700">Contrast</button>
    <button class="px-3 py-1 rounded-xl bg-gray-700">Saturation</button>
    <button class="px-3 py-1 rounded-xl bg-gray-700">Vintage</button>
  </div>

  <!-- Timer / Apply -->
  <div class="flex items-center justify-between">
    <div class="flex items-center gap-2">
      <span class="text-lg">⏱</span>
      <p>00:30s</p>
    </div>
    <button class="px-4 py-2 bg-green-500 text-black rounded-xl hover:bg-green-400">Apply</button>
  </div>

</div>

`

export default RotateFilter;