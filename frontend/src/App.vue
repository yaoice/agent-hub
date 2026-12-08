<template>
  <a-config-provider :theme="antTheme">
    <router-view />
  </a-config-provider>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, watchEffect } from 'vue'
import { theme as antdTheme } from 'ant-design-vue'
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

// 通道 A：AntD 组件随模式切换算法（浅色默认 / 深色 darkAlgorithm）
const antTheme = computed(() => ({
  algorithm: themeStore.isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
}))

// 通道 B：根节点主题标记 + 原生控件配色，setup 阶段即写入以避免首屏闪烁
watchEffect(() => {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.setAttribute('data-theme', themeStore.isDark ? 'dark' : 'light')
  root.style.colorScheme = themeStore.isDark ? 'dark' : 'light'
})

onMounted(() => themeStore.init())
onUnmounted(() => themeStore.dispose())
</script>
