<script setup lang="ts">
import { ref, computed } from 'vue';

const emit = defineEmits<{
  search: [address: string];
}>();

const props = defineProps<{
  loading: boolean;
}>();

const address = ref('台北市杭州南路一段23號');

const isDisabled = computed(() => !address.value.trim() || props.loading);

function handleSubmit() {
  if (!isDisabled.value) {
    emit('search', address.value.trim());
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="address-input">
    <label class="input-label">地址</label>
    <div class="input-row">
      <input
        v-model="address"
        type="text"
        placeholder="請輸入地址，例如：台北市杭州南路一段23號"
        :disabled="loading"
      />
      <button type="submit" :disabled="isDisabled">
        {{ loading ? '查詢中...' : '查詢' }}
      </button>
    </div>
  </form>
</template>

<style scoped>
.address-input {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

.input-label {
  font-size: 14px;
  font-weight: 600;
  color: #008000;
}

.input-row {
  display: flex;
  gap: 8px;
}

input {
  flex: 1;
  padding: 12px 16px;
  font-size: 16px;
  border: 1px solid #cccccc;
  border-radius: 4px;
  background-color: #ffffff;
  transition: border-color 0.2s;
}

input:focus {
  outline: none;
  border-color: #008000;
}

input:disabled {
  background-color: #f5f5f5;
}

button {
  padding: 12px 24px;
  font-size: 16px;
  color: #333333;
  background-color: #e0e0e0;
  border: 1px solid #cccccc;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

button:hover:not(:disabled) {
  background-color: #d0d0d0;
}

button:disabled {
  background-color: #f0f0f0;
  color: #999999;
  cursor: not-allowed;
}
</style>
