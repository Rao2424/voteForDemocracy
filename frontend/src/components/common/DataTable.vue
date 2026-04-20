<template>
  <section class="data-table card-surface">
    <header v-if="title || description || eyebrow || $slots.toolbar" class="data-table__header">
      <div class="data-table__titles">
        <p v-if="eyebrow" class="data-table__eyebrow">{{ eyebrow }}</p>
        <h3 v-if="title" class="data-table__title">{{ title }}</h3>
        <p v-if="description" class="data-table__description">{{ description }}</p>
      </div>

      <div v-if="$slots.toolbar" class="data-table__toolbar">
        <slot name="toolbar" />
      </div>
    </header>

    <div class="data-table__body">
      <el-table
        v-bind="attrs"
        :data="data"
        :loading="loading"
        :row-key="rowKey"
        :stripe="stripe"
        :border="border"
        :height="height"
        class="data-table__table"
        @current-change="handleCurrentChange"
        @selection-change="handleSelectionChange"
        @sort-change="handleSortChange"
      >
        <template #empty>
          <slot name="empty">
            <AppEmptyState :description="emptyText" />
          </slot>
        </template>

        <slot />
      </el-table>
    </div>

    <footer v-if="pagination" class="data-table__footer">
      <div class="data-table__footer-left">
        <slot name="footer-left" />
      </div>

      <el-pagination
        :current-page="pagination.page"
        :page-size="pagination.pageSize"
        :page-sizes="pagination.pageSizes ?? defaultPageSizes"
        :total="pagination.total"
        :layout="pagination.layout ?? defaultLayout"
        :background="pagination.background ?? true"
        :disabled="pagination.disabled ?? false"
        :hide-on-single-page="pagination.hideOnSinglePage ?? false"
        @current-change="handlePageChange"
        @size-change="handlePageSizeChange"
      />
    </footer>
  </section>
</template>

<script setup lang="ts">
import { useAttrs } from 'vue';
import AppEmptyState from '@/components/common/AppEmptyState.vue';

defineOptions({
  inheritAttrs: false,
});

interface PaginationConfig {
  page: number;
  pageSize: number;
  total: number;
  pageSizes?: number[];
  layout?: string;
  background?: boolean;
  disabled?: boolean;
  hideOnSinglePage?: boolean;
}

const props = withDefaults(
  defineProps<{
    data: Record<string, unknown>[];
    loading?: boolean;
    rowKey?: string | ((row: Record<string, unknown>) => string | number);
    stripe?: boolean;
    border?: boolean;
    height?: string | number;
    title?: string;
    description?: string;
    eyebrow?: string;
    emptyText?: string;
    pagination?: PaginationConfig | null;
  }>(),
  {
    loading: false,
    stripe: true,
    border: false,
    emptyText: '暂无数据',
    pagination: null,
  },
);

const emit = defineEmits<{
  (event: 'current-change', currentRow: Record<string, unknown> | undefined, previousRow: Record<string, unknown> | undefined): void;
  (event: 'selection-change', selection: Record<string, unknown>[]): void;
  (event: 'sort-change', payload: unknown): void;
  (event: 'page-change', page: number): void;
  (event: 'page-size-change', pageSize: number): void;
}>();

const attrs = useAttrs();

const defaultLayout = 'total, sizes, prev, pager, next, jumper';
const defaultPageSizes = [10, 20, 50, 100];

function handleCurrentChange(
  currentRow: Record<string, unknown> | undefined,
  previousRow: Record<string, unknown> | undefined,
): void {
  emit('current-change', currentRow, previousRow);
}

function handleSelectionChange(selection: Record<string, unknown>[]): void {
  emit('selection-change', selection);
}

function handleSortChange(payload: unknown): void {
  emit('sort-change', payload);
}

function handlePageChange(page: number): void {
  emit('page-change', page);
}

function handlePageSizeChange(pageSize: number): void {
  emit('page-size-change', pageSize);
}
</script>

<style scoped>
.data-table {
  padding: 20px;
  display: grid;
  gap: 16px;
}

.data-table__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.data-table__titles {
  display: grid;
  gap: 6px;
}

.data-table__eyebrow {
  margin: 0;
  color: #64748b;
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.data-table__title {
  margin: 0;
  font-size: 18px;
  line-height: 1.2;
}

.data-table__description {
  margin: 0;
  color: #64748b;
  line-height: 1.6;
}

.data-table__toolbar {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 12px;
}

.data-table__body {
  min-width: 0;
}

.data-table__table {
  width: 100%;
}

.data-table__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.data-table__footer-left {
  min-width: 0;
}
</style>
