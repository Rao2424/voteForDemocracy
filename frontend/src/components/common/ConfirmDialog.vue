<template>
  <el-dialog
    v-model="visible"
    :title="title"
    :width="width"
    :align-center="alignCenter"
    :append-to-body="appendToBody"
    :close-on-click-modal="closeOnBackdrop"
    :close-on-press-escape="closeOnEscape"
    :destroy-on-close="destroyOnClose"
    @closed="emit('closed')"
  >
    <div class="confirm-dialog__body">
      <slot />
    </div>

    <template #footer>
      <slot name="footer">
        <div class="confirm-dialog__footer">
          <el-button :disabled="confirmLoading" @click="handleCancel">
            {{ cancelText }}
          </el-button>
          <el-button type="primary" :loading="confirmLoading" @click="handleConfirm">
            {{ confirmText }}
          </el-button>
        </div>
      </slot>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    title?: string;
    width?: string | number;
    confirmText?: string;
    cancelText?: string;
    confirmLoading?: boolean;
    closeOnBackdrop?: boolean;
    closeOnEscape?: boolean;
    destroyOnClose?: boolean;
    alignCenter?: boolean;
    appendToBody?: boolean;
    closeOnConfirm?: boolean;
  }>(),
  {
    title: '请确认',
    width: '520px',
    confirmText: '确定',
    cancelText: '取消',
    confirmLoading: false,
    closeOnBackdrop: false,
    closeOnEscape: true,
    destroyOnClose: true,
    alignCenter: true,
    appendToBody: true,
    closeOnConfirm: true,
  },
);

const emit = defineEmits<{
  (event: 'update:modelValue', value: boolean): void;
  (event: 'confirm'): void;
  (event: 'cancel'): void;
  (event: 'closed'): void;
}>();

const visible = computed({
  get: () => props.modelValue,
  set: (value: boolean) => emit('update:modelValue', value),
});

function handleConfirm(): void {
  if (props.confirmLoading) {
    return;
  }

  emit('confirm');

  if (props.closeOnConfirm) {
    visible.value = false;
  }
}

function handleCancel(): void {
  emit('cancel');
  visible.value = false;
}
</script>

<style scoped>
.confirm-dialog__body {
  min-height: 32px;
}

.confirm-dialog__footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>
