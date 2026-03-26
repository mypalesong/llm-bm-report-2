<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import WidthController from './WidthController.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #nav-bar-content-after>
      <WidthController />
    </template>
  </Layout>
</template>
