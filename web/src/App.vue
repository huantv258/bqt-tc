<script setup>
import { PAGES } from './data/index.js'
</script>

<template>
  <nav class="nav" aria-label="Các trang">
    <div class="wrap nav-in">
      <RouterLink to="/" class="brand">BQT TC3</RouterLink>
      <RouterLink to="/nam-2027">Kế hoạch năm</RouterLink>
      <RouterLink v-for="p in PAGES" :key="p.slug" :to="'/' + p.slug">{{ p.nav }}</RouterLink>
    </div>
  </nav>
  <main><RouterView /></main>
  <footer class="band foot"><div class="wrap">Ban Quản trị tòa TC3 · số liệu cập nhật theo sổ thu chi</div></footer>
</template>
