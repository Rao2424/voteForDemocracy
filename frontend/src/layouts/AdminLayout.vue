<template>
  <AppShellLayout scope="admin">
    <RouterView />
  </AppShellLayout>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';
import AppShellLayout from '@/layouts/AppShellLayout.vue';
</script>
