<template>
  <el-form
    ref="formRef"
    class="form-builder"
    :model="model"
    :rules="rules"
    :size="size"
    :disabled="disabled"
    :label-width="labelWidth"
    :label-position="labelPosition"
    :status-icon="statusIcon"
    v-bind="attrs"
  >
    <el-row :gutter="gutter">
      <el-col v-for="field in visibleFields" :key="field.prop" :span="field.span ?? defaultSpan">
        <el-form-item :prop="field.prop" :label="field.label" :required="field.required" :rules="field.rules">
          <slot :name="`field-${field.prop}`" :field="field" :model="model">
            <el-input
              v-if="field.type === 'textarea' || field.type === 'password' || field.type === 'input' || !field.type"
              v-model="model[field.prop]"
              v-bind="field.componentProps"
              :type="field.type === 'password' ? 'password' : field.type === 'textarea' ? 'textarea' : 'text'"
              :placeholder="resolvePlaceholder(field)"
              :rows="field.rows ?? 4"
              :show-word-limit="field.showWordLimit ?? false"
              :disabled="field.disabled"
              :readonly="field.readonly"
              class="form-builder__control"
            />

            <el-input-number
              v-else-if="field.type === 'number'"
              v-model="model[field.prop]"
              v-bind="field.componentProps"
              :min="field.min"
              :max="field.max"
              :step="field.step"
              :disabled="field.disabled"
              class="form-builder__control"
            />

            <el-select
              v-else-if="field.type === 'select'"
              v-model="model[field.prop]"
              v-bind="field.componentProps"
              :placeholder="resolvePlaceholder(field)"
              :clearable="field.clearable ?? true"
              :filterable="field.filterable ?? true"
              :multiple="field.multiple ?? false"
              :disabled="field.disabled"
              class="form-builder__control"
            >
              <el-option
                v-for="option in field.options ?? []"
                :key="String(option.value)"
                :label="option.label"
                :value="option.value"
                :disabled="option.disabled ?? false"
              />
            </el-select>

            <el-radio-group
              v-else-if="field.type === 'radio'"
              v-model="model[field.prop]"
              v-bind="field.componentProps"
              :disabled="field.disabled"
              class="form-builder__control"
            >
              <el-radio v-for="option in field.options ?? []" :key="String(option.value)" :label="option.value">
                {{ option.label }}
              </el-radio>
            </el-radio-group>

            <el-checkbox-group
              v-else-if="field.type === 'checkbox-group'"
              v-model="model[field.prop]"
              v-bind="field.componentProps"
              :disabled="field.disabled"
              class="form-builder__control"
            >
              <el-checkbox v-for="option in field.options ?? []" :key="String(option.value)" :label="option.value">
                {{ option.label }}
              </el-checkbox>
            </el-checkbox-group>

            <el-switch
              v-else-if="field.type === 'switch'"
              v-model="model[field.prop]"
              v-bind="field.componentProps"
              :disabled="field.disabled"
            />

            <el-date-picker
              v-else-if="field.type === 'date' || field.type === 'datetime' || field.type === 'time'"
              v-model="model[field.prop]"
              v-bind="field.componentProps"
              :type="field.type"
              :placeholder="resolvePlaceholder(field)"
              :disabled="field.disabled"
              :value-format="field.valueFormat"
              :format="field.format"
              class="form-builder__control"
            />
          </slot>
        </el-form-item>
      </el-col>
    </el-row>

    <div v-if="$slots.actions" class="form-builder__actions">
      <slot name="actions" />
    </div>
  </el-form>
</template>

<script setup lang="ts">
import { computed, ref, useAttrs } from 'vue';
import type { FormInstance, FormItemRule, FormRules } from 'element-plus';

defineOptions({
  inheritAttrs: false,
});

type FieldType =
  | 'input'
  | 'textarea'
  | 'password'
  | 'number'
  | 'select'
  | 'radio'
  | 'checkbox-group'
  | 'switch'
  | 'date'
  | 'datetime'
  | 'time';

interface FieldOption {
  label: string;
  value: string | number | boolean;
  disabled?: boolean;
}

interface FieldSchema {
  prop: string;
  label: string;
  type?: FieldType;
  span?: number;
  hidden?: boolean;
  required?: boolean;
  rules?: FormItemRule | FormItemRule[];
  placeholder?: string;
  options?: FieldOption[];
  rows?: number;
  min?: number;
  max?: number;
  step?: number;
  clearable?: boolean;
  filterable?: boolean;
  multiple?: boolean;
  showWordLimit?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  componentProps?: Record<string, any>;
  valueFormat?: string;
  format?: string;
}

const props = withDefaults(
  defineProps<{
    model: Record<string, any>;
    fields: FieldSchema[];
    rules?: FormRules<Record<string, any>>;
    labelWidth?: string | number;
    labelPosition?: 'left' | 'right' | 'top';
    gutter?: number;
    size?: 'large' | 'default' | 'small';
    disabled?: boolean;
    statusIcon?: boolean;
  }>(),
  {
    labelWidth: '120px',
    labelPosition: 'right',
    gutter: 16,
    size: 'default',
    disabled: false,
    statusIcon: false,
  },
);

const formRef = ref<FormInstance>();
const attrs = useAttrs();
const defaultSpan = 12;

const visibleFields = computed(() => props.fields.filter((field) => field.hidden !== true));

function resolvePlaceholder(field: FieldSchema): string {
  if (field.placeholder) {
    return field.placeholder;
  }

  if (field.type === 'select' || field.type === 'radio' || field.type === 'checkbox-group' || field.type === 'switch') {
    return `请选择${field.label}`;
  }

  return `请输入${field.label}`;
}

function validate(): Promise<boolean> {
  return formRef.value?.validate().then(() => true).catch(() => false) ?? Promise.resolve(false);
}

function resetFields(): void {
  formRef.value?.resetFields();
}

function clearValidate(fields?: string | string[]): void {
  formRef.value?.clearValidate(fields);
}

defineExpose({
  validate,
  resetFields,
  clearValidate,
});
</script>

<style scoped>
.form-builder {
  width: 100%;
}

.form-builder__control {
  width: 100%;
}

.form-builder__actions {
  margin-top: 8px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>
