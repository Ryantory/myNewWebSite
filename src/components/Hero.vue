<template>
  <div class="max-w-7xl mx-auto px-8 py-16">
    <div class="grid lg:grid-cols-2 gap-16 items-center">
      
      <!-- Text Content -->
      <div class="space-y-6 z-10">
        <h1 class="text-neutral-900">
          Create. Design. Inspire.
        </h1>
        <p class="text-neutral-600 max-w-lg">
          A minimal workspace for creative minds. Where ideas come to life through elegant design and thoughtful execution.
        </p>
        <button
          class="bg-black text-white px-8 py-4 rounded-full hover:bg-neutral-800 transition-colors"
        >
          Get Started
        </button>
      </div>

      <!-- Illustrated Desk Scene -->
      <div class="relative h-[600px] w-full flex items-center justify-center">
        
        <!-- Wooden Table -->
        <div class="absolute bottom-32 w-[500px]">
          <!-- Table Top -->
          <div
            class="relative w-full h-[200px] bg-gradient-to-br from-amber-700 via-amber-800 to-amber-900 rounded-lg shadow-2xl"
          >
            <!-- Wood grain effect -->
            <div class="absolute inset-0 opacity-20">
              <div class="h-1 bg-amber-950 mt-8 ml-4 w-3/4"></div>
              <div class="h-1 bg-amber-950 mt-12 ml-12 w-2/3"></div>
              <div class="h-1 bg-amber-950 mt-16 ml-8 w-4/5"></div>
              <div class="h-1 bg-amber-950 mt-20 ml-16 w-1/2"></div>
            </div>

            <!-- Table highlight -->
            <div
              class="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent rounded-lg"
            ></div>
          </div>

          <!-- Table Legs -->
          <div
            class="absolute -bottom-32 left-12 w-6 h-32 bg-gradient-to-r from-amber-800 to-amber-900 rounded-sm shadow-lg"
          ></div>
          <div
            class="absolute -bottom-32 right-12 w-6 h-32 bg-gradient-to-r from-amber-800 to-amber-900 rounded-sm shadow-lg"
          ></div>
        </div>

        <!-- Laptop -->
        <div
          class="absolute bottom-44 left-20 z-20"
          :style="{ transform: 'perspective(600px) rotateX(15deg) rotateY(-10deg)' }"
        >
          <div
            class="w-64 h-40 bg-gradient-to-br from-neutral-800 to-neutral-900 rounded-t-lg border-4 border-neutral-700 relative overflow-hidden shadow-xl"
          >
            <div
              class="absolute inset-2 bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 rounded-sm flex items-center justify-center"
            >
              <div class="w-20 h-20 bg-white/20 rounded-full blur-xl"></div>
            </div>
            <div class="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
          </div>

          <div class="w-64 h-4 bg-gradient-to-b from-neutral-600 to-neutral-700 rounded-b-sm shadow-2xl"></div>
        </div>

        <!-- Magazine -->
        <div
          class="absolute bottom-40 right-24 z-10"
          :style="{ transform: 'perspective(400px) rotateX(5deg) rotateZ(-8deg)' }"
        >
          <div
            class="w-48 h-64 bg-white rounded-sm shadow-2xl overflow-hidden border border-neutral-200"
          >
            <div
              class="w-full h-full bg-gradient-to-br from-rose-400 via-orange-300 to-amber-200 p-6 relative"
            >
              <!-- Title area -->
              <div class="absolute top-8 left-6 right-6">
                <div class="h-3 bg-white/80 w-3/4 mb-2 rounded"></div>
                <div class="h-3 bg-white/80 w-1/2 rounded"></div>
              </div>

              <!-- Image placeholder -->
              <div class="absolute top-24 left-6 right-6 bottom-16 bg-white/30 rounded"></div>

              <!-- Bottom text -->
              <div class="absolute bottom-8 left-6 right-6">
                <div class="h-2 bg-white/60 w-full mb-1 rounded"></div>
                <div class="h-2 bg-white/60 w-4/5 rounded"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Decorative Elements -->
        <div class="absolute top-10 right-12 w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full opacity-40 blur-xl"></div>
        <div class="absolute bottom-20 right-32 w-24 h-24 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full opacity-30 blur-xl"></div>
        <div class="absolute top-32 left-4 w-16 h-16 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full opacity-40 blur-xl"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
// No script logic needed for this component
</script>

<style lang="scss" scoped>
/* Add optional SCSS overrides here */
</style>
