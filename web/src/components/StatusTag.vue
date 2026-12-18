<script setup>
import { computed } from 'vue'
import { STATUS } from '../data/index.js'
const props = defineProps({ tt: String })
const s = computed(() => STATUS[props.tt] || { label: props.tt || 'Chưa rõ', color: 'var(--ink2)' })
</script>

<template>
  <span class="tag" :style="{ '--c': s.color }"><i aria-hidden="true"></i>{{ s.label }}</span>
</template>

<style scoped>
.tag{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--ink2);border:1px solid var(--line);border-radius:99px;padding:1px 10px;white-space:nowrap;line-height:1.6}
.tag i{width:7px;height:7px;border-radius:50%;background:var(--c)}
</style>
