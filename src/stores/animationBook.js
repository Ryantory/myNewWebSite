// stores/animation.js
import { defineStore } from 'pinia'

export const useAnimationStore = defineStore('animationBook', {
  state: () => ({
    focused: false,
    isFlipping: false,
    speed: 1,
  })
})
