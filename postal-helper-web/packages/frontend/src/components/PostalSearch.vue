<script setup lang="ts">
import { ref } from 'vue';
import type { ZipcodeData } from '../types/postal';
import { queryZipcode } from '../services/postalApi';
import AddressInput from './AddressInput.vue';
import ResultDisplay from './ResultDisplay.vue';

const loading = ref(false);
const result = ref<ZipcodeData | null>(null);
const error = ref<string | null>(null);

async function handleSearch(address: string) {
  loading.value = true;
  result.value = null;
  error.value = null;

  try {
    const response = await queryZipcode(address);
    if (response.success && response.data) {
      result.value = response.data;
    } else {
      error.value = '查詢失敗，請稍後再試';
    }
  } catch (e) {
    error.value = e instanceof Error ? e.message : '查詢失敗，請稍後再試';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="postal-search">
    <div class="card">
      <AddressInput :loading="loading" @search="handleSearch" />
      <ResultDisplay :result="result" :error="error" />
    </div>
  </div>
</template>

<style scoped>
.postal-search {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
}

.card {
  width: 100%;
  max-width: 640px;
  padding: 32px;
  background-color: #ffffff;
  border: 1px solid #cccccc;
  border-radius: 8px;
}
</style>
