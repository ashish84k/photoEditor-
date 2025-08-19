




let FilterCard = `

<div class="w-[320px] bg-[#1c1c1e] text-white rounded-2xl shadow-2xl p-5 space-y-5 relative filterCard dactiv">
  
  <!-- Top section -->
  <div class="flex items-center justify-between">
    <div>
      <h2 class="text-base font-semibold">Lamp</h2>
      <p class="text-xs text-gray-400">Living Room</p>
    </div>
    <div class="flex items-center gap-4">
      <span class="text-xs text-gray-400">ON</span>
      <!-- Toggle -->
      <label class="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" checked class="sr-only peer">
        <div class="w-11 h-6 bg-gray-600 rounded-full peer peer-checked:bg-yellow-400 transition"></div>
        <div class="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition peer-checked:translate-x-5"></div>
      </label>
    </div>
  </div>

  <!-- Dimming slider -->
  <div>
    <div class="flex items-center justify-between text-xs mb-1">
      <span>Dim</span>
      <span class='FilterRangeValue'>0%</span>
      <span class="text-gray-400">Auto</span>
    </div>
    <div class="relative">
      <input type="range"  value="0" class="w-full FilterRange accent-yellow-400">
    </div>
  </div>

  <!-- Color selection -->
  <div>
    <p class="text-xs text-gray-400 mb-2">Color selection</p>
    <div class="flex items-center gap-3 ColorChooser">
      <button id='orange' class="w-6 h-6 rounded-full bg-orange-400 ring-white"></button>
      <button id='red' class="w-6 h-6 rounded-full bg-red-500  ring-white"></button>
      <button id='blue' class="w-6 h-6 rounded-full bg-blue-500  ring-white"></button>
      <button id='pink' class="w-6 h-6 rounded-full bg-pink-500  ring-white"></button>
      <button id='purple' class="w-6 h-6 rounded-full bg-purple-500  ring-white"></button>
      <button id='green' class="w-6 h-6 rounded-full bg-green-500  ring-white"></button>
      <button  id='gray'class="w-7 h-7 rounded-full bg-gray-700 flex items-center justify-center text-white text-lg MoreColorGrading">+</button>
    </div>
  </div>

  <!-- Scene selection -->
  <div>
    <p class="text-xs text-gray-400 mb-2">Scene selection</p>
    <div class="flex items-center gap-2 flex-wrap">
      <button class="px-3 py-1.5 rounded-full bg-white/10 text-xs">None</button>
      <button class="px-3 py-1.5 rounded-full bg-white/10 text-xs">Sleeping</button>
      <button class="px-3 py-1.5 rounded-full bg-white/10 text-xs">Reading</button>
      <button class="px-3 py-1.5 rounded-full bg-white/10 text-xs">Working</button>
    </div>
  </div>
</div>

`


export default FilterCard;