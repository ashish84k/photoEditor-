const ColorGradingCard = `

<!-- Color Grader — Screenshot-like Picker -->
<div class="ColorGradingCard w-[420px] bg-[#0b0b0b] relative rounded-lg p-4 shadow-[0_10px_40px_rgba(0,0,0,0.8)] border border-gray-800 overflow-hidden dactiv">

  <!-- RGBA Top bar -->
  <div class="w-full flex items-center justify-center mb-3">
    <div class="inline-flex items-center gap-3 px-3 py-1 rounded-md bg-[#2a2a2a] border border-gray-700 text-sm text-gray-100 shadow-sm">
      <div class="w-3 h-3 rounded-full border border-white/20" style="background: rgba(199,32,32,0.12)"></div>
      <div class="text-[13px] font-medium">rgba(199, 32, 32, 0.12)</div>
    </div>
  </div>

  <!-- Main picker area (left) + sliders (right) -->
  <div class="flex gap-4">
    <!-- Main color area -->
    <div class="flex-1">
      <div class="relative rounded-sm border border-black/60 shadow-inner" style="height: 220px; background:
            /* main horizontal hue -> white -> color */
            linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(255,100,100,1) 50%, rgba(200,20,20,1) 100%),
            /* vertical darken to bottom */
            linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(0,0,0,0.7) 100%);">
        <!-- selection handle -->
        <div class="absolute w-5 h-5 rounded-full border-2 border-white/90 transform -translate-x-1/2 -translate-y-1/2 shadow-lg picker-handle"
             style="left: 90%; top: 12%; box-shadow: 0 2px 10px rgba(0,0,0,0.6); background: transparent;"></div>
        <!-- subtle inner top border like screenshot -->
        <div class="absolute inset-x-0 top-0 h-3" style="background: linear-gradient(to bottom, rgba(255,255,255,0.06), transparent); pointer-events:none;"></div>
      </div>
    </div>

    <!-- Right sliders column -->
    <div class=" sliders flex flex-row items-center gap-3">

      <!-- Hue slider (tall) -->
      <div class="relative w-6 rounded-sm border border-black/60 shadow-inner"          style="height: 190px;
                 background: linear-gradient(180deg,
                   #ff0000 0%,
                   #ff00ff 16%,
                   #0000ff 32%,
                   #00ffff 48%,
                   #00ff00 64%,
                   #ffff00 80%,
                   #ff0000 100%);">

        <div class="absolute left-1/2 -translate-x-1/2 w-6 h-3 rounded-sm slider-handle" style="top: 6%; background: rgba(255,255,255,0.95); border:1px solid #bdbdbd;"></div>

      </div>

      <!-- alpha (transparency) slider with checkboard background -->
      <div class="relative w-6 rounded-sm border border-black/60 shadow-inner" style="height: 190px;
                 background-image:
                   linear-gradient(45deg, #ccc 25%, transparent 25%, transparent 75%, #ccc 75%, #ccc),
                   linear-gradient(45deg, #ccc 25%, transparent 25%, transparent 75%, #ccc 75%, #ccc);
                 background-size: 12px 12px, 12px 12px;
                 background-position: 0 0, 6px 6px;">
        <!-- alpha ramp overlay -->
        <div class="absolute inset-0 rounded-sm" style="background: linear-gradient(to top, rgba(0,0,0,0.6), rgba(255,255,255,0)); mix-blend-mode:normal;"></div>
        <div class="absolute left-1/2 -translate-x-1/2 w-6 h-2 rounded slider-handle" style="top: 80%; background: rgba(255,255,255,0.95); border:1px solid #bdbdbd;"></div>
      </div>

      <!-- narrow hue preview strip (like tiny bar) -->
      <div class="w-6 h-8 rounded-sm border border-black/60" style="background: linear-gradient(90deg, #fff, #ff4d4d);"></div>

      <!-- Eyedropper button -->
      <button class="mt-2 p-2 rounded-md bg-gradient-to-tr from-indigo-600 to-purple-600 shadow-lg hover:scale-105 transition eyedropper-btn" title="Eyedropper">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path d="M19 11l-6-6 1.5-1.5a2.121 2.121 0 013 0l3 3a2.121 2.121 0 010 3L19 11z" />
          <path d="M13 5L4 14v6h6l9-9" />
        </svg>
      </button>
    </div>
  </div>

  <!-- HEX + RGB inputs row -->
  <div class="grid grid-cols-5 gap-2 mt-4 text-xs">
    <input type="text" value="#C72020" class="col-span-2 bg-[#111214] rounded-md py-2 px-2 text-center border border-gray-700 focus:ring-1 focus:ring-red-500 outline-none text-white shadow-inner hex-input">
    <input type="text" value="199" class="bg-[#111214] rounded-md py-2 text-center border border-gray-700 focus:ring-1 focus:ring-red-500 outline-none text-white shadow-inner rgb-input">
    <input type="text" value="32" class="bg-[#111214] rounded-md py-2 text-center border border-gray-700 focus:ring-1 focus:ring-red-500 outline-none text-white shadow-inner rgb-input">
    <input type="text" value="32" class="bg-[#111214] rounded-md py-2 text-center border border-gray-700 focus:ring-1 focus:ring-red-500 outline-none text-white shadow-inner rgb-input">
  </div>

</div>

`;

export default ColorGradingCard;
