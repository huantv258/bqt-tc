<script setup>
import { vnd } from '../data/index.js'
// x: [nội dung, số tiền, ghi chú]; max: số lớn nhất để vẽ thanh; color: màu thanh
defineProps({ x: Array, max: Number, color: String })
</script>

<template>
  <div class="li">
    <span>{{ x[0] }}</span><b>{{ vnd(x[1]) }}</b>
    <small v-if="x[2]">{{ x[2] }}</small>
    <div class="bar"><i :style="{ width: (max ? Math.abs(x[1]) / max * 100 : 0).toFixed(1) + '%', background: x[1] < 0 ? 'var(--red)' : color }"></i></div>
  </div>
</template>
