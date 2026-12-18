<script setup>
// Đầu màn chi tiết: nút quay lại trang sự kiện, tiêu đề, phần phụ (trạng thái…)
defineProps({ back: String, backLabel: String, title: String, sub: String })
</script>

<template>
  <div class="dh">
    <RouterLink :to="back" class="bk">‹ {{ backLabel }}</RouterLink>
    <h1>{{ title }}</h1>
    <div class="meta"><span v-if="sub">{{ sub }}</span><slot /></div>
  </div>
</template>

<style scoped>
.bk{display:inline-flex;align-items:center;min-height:40px;color:var(--ink2);text-decoration:none;font-size:15px}
.bk:hover{color:var(--ac)}
h1{font-size:clamp(26px,4vw,40px);margin-top:2px}
.meta{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin-top:8px;color:var(--ink2);font-size:14px;padding-bottom:14px;border-bottom:1px solid var(--line)}
</style>
