<template>
  <nav>
    <router-link to="/" active-class="active">Home</router-link>
    <router-link to="/about" active-class="active">About</router-link>
    <router-link to="/project" active-class="active">Project</router-link>
  </nav>

  <router-view />
</template>

<style>
.active {
  color: red;
  font-weight: bold;
}
</style>