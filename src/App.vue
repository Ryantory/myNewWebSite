<template>
  <div class="App">
    <!-- <LoadingPage/> -->
    <header>
    <Navigation class="nav"/>
    </header>
    <Table2D class="Table"/>
    <!-- <button @click="animation.isFlipping = !animation.isFlipping">bookFlip</button> -->
    <!-- <button @click="animation.focused = true">bookFocus</button> -->

    <BookAnimation/>
  </div>
</template>

<script setup>
import LoadingPage from "./components/LoadingPage.vue";
import BookAnimation from "./components/BookAnimation.vue";
import Navigation from "./components/Navigation.vue";
import Table2D from "./components/Table2D.vue";
import { useAnimationStore } from './stores/animationBook'
const animation = useAnimationStore()
</script>

<style lang="scss" scoped>
.App {
  width: 100%;
  height: 100vh; /* full viewport height */
  display:flex;
  flex-direction: column;
  /* Background image */
  background-image: url('../src/assets/images/architectural-interior-sketch.svg');
  background-repeat: no-repeat;
  background-position: center center;
  background-size: cover; /* keeps aspect ratio and fills the div */

  /* Optional: if you want a fallback color */
  background-color: #f0f0f0;
}
header{
  width:100%;
  display:flex;
  justify-content: flex-end;
}
.Table{
  margin-top:auto;
  text-align: center;
}

</style>
