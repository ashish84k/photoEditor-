const Download = `

<!-- ADVANCED DOWNLOAD CARD -->
<div class="max-w-sm mx-auto mt-10 p-6 bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 dactiv download" style='width:400px'>
  
  <!-- Card Header -->
  <div class="flex items-center gap-4 mb-4">
    <div class="w-12 h-12 rounded-2xl bg-gradient-to-r from-indigo-400 to-pink-400 flex items-center justify-center text-white text-xl font-bold shadow-md">
      D
    </div>
    <div>
      <h2 class="text-lg font-semibold text-gray-800">Download Project</h2>
      <p class="text-xs text-gray-500">Your project file is ready to download</p>
    </div>
  </div>

  <!-- File Preview -->
  <div class="flex items-center gap-4 mb-4">
    <div class="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center shadow">
      <img src="https://cdn-icons-png.flaticon.com/512/109/109612.png" alt="file-icon" class="w-8 h-8"/>
    </div>
    <div>
      <p class="text-sm font-medium text-gray-700">project-name.zip</p>
      <p class="text-xs text-gray-500">Size: 24 MB • Format: ZIP</p>
    </div>
  </div>

  <!-- Format Options -->
  <div class="flex items-center gap-2 mb-6 flex-wrap">
    <button class="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full hover:bg-blue-200 transition">ZIP</button>
    <button class="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full hover:bg-green-200 transition">PDF</button>
    <button class="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full hover:bg-purple-200 transition">IMG</button>
  </div>

  <!-- Buttons -->
  <div class="flex gap-3">
    <a href="#" class="flex-1 text-center px-4 py-3 bg-gradient-to-r from-green-400 to-blue-500 text-white font-semibold rounded-xl shadow-md hover:scale-105 hover:brightness-110 transition-all duration-300">
      Download Now
    </a>
    <button class="flex-1 text-center px-4 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl shadow-md hover:bg-gray-200 transition-all duration-300">
      Copy Link
    </button>
  </div>
</div>

`;

export default Download;
