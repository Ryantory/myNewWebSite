<template>
  <nav class="navigation">
    <ul>
      <li
        v-for="item in navItems"
        :key="item"
        :class="{ active: activeItem === item }"
        @click="setActive(item)"
      >
        {{ item }}
      </li>
    </ul>
  </nav>
</template>

<script>
export default {
  name: "Navigation",
  data() {
    return {
      navItems: ["Home", "About", "Work", "Contact"],
      activeItem: "About", // default active item
    };
  },
  methods: {
    setActive(item) {
      this.activeItem = item;
    },
  },
};
</script>

<style scoped>
.navigation {
  background-color: #fff;
  padding: 10px 20px;
  border-radius: 40px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: center;
}

.navigation ul {
  display: flex;
  gap: 40px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.navigation li {
  padding: 10px 25px;
  cursor: pointer;
  border-radius: 30px;
  transition: all 0.3s ease;
}

.navigation li.active {
  background-color: black;
  color: white;
}
</style>