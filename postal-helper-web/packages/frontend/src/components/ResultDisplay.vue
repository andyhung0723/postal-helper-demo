<script setup lang="ts">
import type { ZipcodeData } from '../types/postal';

defineProps<{
  result: ZipcodeData | null;
  error: string | null;
}>();
</script>

<template>
  <div class="result-display">
    <div v-if="error" class="error">
      {{ error }}
    </div>
    <div v-else-if="result" class="success">
      <div class="address">{{ result.address }}</div>
      <div class="zipcode">
        <span class="label">郵遞區號：</span>
        <span class="value">{{ result.zipcode6 }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.result-display {
  width: 100%;
  margin-top: 24px;
}

.error {
  padding: 16px;
  color: #d32f2f;
  background-color: #ffebee;
  border-radius: 4px;
  text-align: center;
}

.success {
  padding: 24px;
  background-color: #e8f5e9;
  border-radius: 4px;
  text-align: center;
}

.address {
  margin-bottom: 16px;
  font-size: 16px;
  color: #555;
}

.zipcode {
  font-size: 18px;
}

.label {
  color: #008000;
  font-weight: 600;
}

.value {
  font-size: 32px;
  font-weight: bold;
  color: #008000;
}
</style>
