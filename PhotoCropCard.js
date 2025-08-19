const PhotoCropCard = `
<div class="PhotoCropCard relative bg-gray-900 text-white w-96 rounded-2xl p-6 shadow-xl absolute  dactiv">
  
  <!-- Header -->
  <div class="flex items-center justify-between mb-6">
    <div>
      <h2 class="text-lg font-semibold">Photo Crop</h2>
      <p class="text-gray-400 text-sm">Crop your image</p>
    </div>
    <label class="inline-flex items-center cursor-pointer">
      <input type="checkbox" class="sr-only peer">
      <div class="w-11 h-6 bg-gray-600 rounded-full peer peer-checked:bg-green-500 relative 
                  after:content-[''] after:absolute after:top-[2px] after:left-[2px] 
                  after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all 
                  peer-checked:after:translate-x-full"></div>
    </label>
  </div>

  <!-- Aspect Ratios -->
  <p class="mb-2 text-sm text-gray-400">Aspect Ratio</p>
  <div class="flex flex-wrap gap-2 mb-6">
    <button class="px-3 py-1 rounded-xl bg-white text-black">Free</button>
    <button class="px-3 py-1 rounded-xl bg-gray-700">1:1</button>
    <button class="px-3 py-1 rounded-xl bg-gray-700">16:9</button>
    <button class="px-3 py-1 rounded-xl bg-gray-700">4:3</button>
    <button class="px-3 py-1 rounded-xl bg-gray-700">Custom</button>
  </div>

  <!-- Crop Controls -->
  <p class="mb-2 text-sm text-gray-400">Crop Actions</p>
  <div class="flex justify-between">
    <button class="px-4 py-2 rounded-xl bg-gray-700 hover:bg-gray-600">Reset</button>
    <button class="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-400">Cancel</button>
    <button class="px-4 py-2 rounded-xl bg-green-500 text-black font-medium hover:bg-green-400">Apply</button>
  </div>
</div>
`;

export default PhotoCropCard;
