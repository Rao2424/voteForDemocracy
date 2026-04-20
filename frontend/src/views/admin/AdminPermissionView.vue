<template>
  <div class="admin-page">
    <el-card shadow="never" class="card-surface">
      <div class="admin-section-head">
        <div>
          <p class="admin-section-head__eyebrow">系统管理</p>
          <h1>权限管理</h1>
          <p>查看、新增、编辑权限条目，支持树形结构与列表两种视图。</p>
        </div>

        <el-space wrap>
          <el-button @click="loadTree">刷新数据</el-button>
          <el-button type="primary" @click="openCreate(null)">新增权限</el-button>
        </el-space>
      </div>

      <el-form :inline="true" :model="query" class="admin-filter" @submit.prevent="loadTree">
        <el-form-item label="关键词">
          <el-input v-model="query.keyword" placeholder="权限码或名称" clearable style="width: 220px" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="query.status" placeholder="全部" clearable style="width: 140px">
            <el-option label="启用" :value="1" />
            <el-option label="停用" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadTree">查询</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never" class="card-surface">
      <el-table
        v-loading="loading"
        :data="filteredTree"
        row-key="id"
        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
        default-expand-all
        stripe
        class="admin-table"
      >
        <el-table-column prop="permissionCode" label="权限码" min-width="220" />
        <el-table-column prop="permissionName" label="名称" min-width="160" />
        <el-table-column prop="resourceTypeLabel" label="资源类型" width="120" />
        <el-table-column prop="requestMethod" label="方法" width="100">
          <template #default="{ row }">
            {{ row.requestMethod || '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="requestPath" label="路径" min-width="220" show-overflow-tooltip>
          <template #default="{ row }">
            {{ row.requestPath || '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="sortOrder" label="排序" width="90" align="right">
          <template #default="{ row }">
            {{ row.sortOrder ?? '-' }}
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag effect="plain" :type="row.status === 1 ? 'success' : 'danger'">
              {{ row.statusLabel }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-space wrap>
              <el-button text type="primary" @click="openCreate(row.id)">添加子项</el-button>
              <el-button text type="primary" @click="openEdit(row)">编辑</el-button>
              <el-button text type="danger" @click="confirmRemove(row)">删除</el-button>
            </el-space>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="600px" @closed="resetPermForm">
      <el-form ref="permFormRef" :model="permForm" :rules="permRules" label-position="top">
        <div class="perm-form-grid">
          <el-form-item label="权限码" prop="permissionCode">
            <el-input v-model="permForm.permissionCode" placeholder="例：poll:manage" maxlength="100" />
          </el-form-item>

          <el-form-item label="权限名称" prop="permissionName">
            <el-input v-model="permForm.permissionName" placeholder="请输入权限名称" maxlength="100" />
          </el-form-item>

          <el-form-item label="资源类型" prop="resourceType">
            <el-select v-model="permForm.resourceType" style="width: 100%">
              <el-option v-for="item in resourceTypeOptions" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>

          <el-form-item label="排序权重" prop="sortOrder">
            <el-input-number v-model="permForm.sortOrder" :min="0" :max="9999" controls-position="right" style="width: 100%" />
          </el-form-item>

          <el-form-item label="请求方法" prop="requestMethod">
            <el-select v-model="permForm.requestMethod" placeholder="无" clearable style="width: 100%">
              <el-option v-for="m in httpMethods" :key="m" :label="m" :value="m" />
            </el-select>
          </el-form-item>

          <el-form-item label="状态" prop="status">
            <el-radio-group v-model="permForm.status">
              <el-radio-button :value="1">启用</el-radio-button>
              <el-radio-button :value="0">停用</el-radio-button>
            </el-radio-group>
          </el-form-item>
        </div>

        <el-form-item label="请求路径" prop="requestPath">
          <el-input v-model="permForm.requestPath" placeholder="例：/api/admin/polls" maxlength="255" />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-space>
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" :loading="saving" @click="handleSave">保存</el-button>
        </el-space>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import type { FormInstance, FormRules } from 'element-plus';
import type { AdminPermission, AdminPermissionSaveRequest, PermissionResourceTypeCode, SwitchStatusCode } from '@contracts';
import {
  createAdminPermission,
  deleteAdminPermission,
  fetchAdminPermissionTree,
  updateAdminPermission,
} from '@/api/admin';

interface PermFormState {
  permissionCode: string;
  permissionName: string;
  resourceType: PermissionResourceTypeCode;
  requestMethod: string | null;
  requestPath: string | null;
  parentId: number | null;
  sortOrder: number | null;
  status: SwitchStatusCode;
}

const httpMethods = ['GET', 'POST', 'PUT', 'DELETE'];

const resourceTypeOptions: { label: string; value: PermissionResourceTypeCode }[] = [
  { label: '菜单', value: 1 },
  { label: '操作', value: 2 },
  { label: '数据', value: 3 },
];

const loading = ref(false);
const saving = ref(false);
const tree = ref<AdminPermission[]>([]);
const dialogVisible = ref(false);
const editingId = ref<number | null>(null);
const permFormRef = ref<FormInstance>();

const query = reactive<{ keyword: string; status: SwitchStatusCode | undefined }>({
  keyword: '',
  status: undefined,
});

const permForm = reactive<PermFormState>({
  permissionCode: '',
  permissionName: '',
  resourceType: 2,
  requestMethod: null,
  requestPath: null,
  parentId: null,
  sortOrder: null,
  status: 1,
});

const permRules: FormRules<PermFormState> = {
  permissionCode: [{ required: true, message: '请输入权限码', trigger: 'blur' }],
  permissionName: [{ required: true, message: '请输入权限名称', trigger: 'blur' }],
  resourceType: [{ required: true, message: '请选择资源类型', trigger: 'change' }],
};

const dialogTitle = computed(() => (editingId.value == null ? '新增权限' : '编辑权限'));

function flattenTree(nodes: AdminPermission[], keyword: string, status: SwitchStatusCode | undefined): AdminPermission[] {
  if (!keyword && status == null) {
    return nodes;
  }

  return nodes
    .map((node) => {
      const children = flattenTree(node.children ?? [], keyword, status);
      const matchesSelf =
        (!keyword || node.permissionCode.includes(keyword) || node.permissionName.includes(keyword)) &&
        (status == null || node.status === status);

      if (matchesSelf || children.length > 0) {
        return { ...node, children };
      }

      return null;
    })
    .filter(Boolean) as AdminPermission[];
}

const filteredTree = computed(() => flattenTree(tree.value, query.keyword.trim(), query.status));

function resetQuery(): void {
  query.keyword = '';
  query.status = undefined;
}

function resetPermForm(): void {
  editingId.value = null;
  permForm.permissionCode = '';
  permForm.permissionName = '';
  permForm.resourceType = 2;
  permForm.requestMethod = null;
  permForm.requestPath = null;
  permForm.parentId = null;
  permForm.sortOrder = null;
  permForm.status = 1;
  permFormRef.value?.clearValidate();
}

function openCreate(parentId: number | null): void {
  resetPermForm();
  permForm.parentId = parentId;
  dialogVisible.value = true;
}

function openEdit(row: AdminPermission): void {
  resetPermForm();
  editingId.value = row.id;
  permForm.permissionCode = row.permissionCode;
  permForm.permissionName = row.permissionName;
  permForm.resourceType = row.resourceType;
  permForm.requestMethod = row.requestMethod;
  permForm.requestPath = row.requestPath;
  permForm.parentId = row.parentId;
  permForm.sortOrder = row.sortOrder;
  permForm.status = row.status;
  dialogVisible.value = true;
}

async function loadTree(): Promise<void> {
  loading.value = true;
  try {
    tree.value = await fetchAdminPermissionTree();
  } finally {
    loading.value = false;
  }
}

function buildPayload(): AdminPermissionSaveRequest {
  return {
    permissionCode: permForm.permissionCode.trim(),
    permissionName: permForm.permissionName.trim(),
    resourceType: permForm.resourceType,
    requestMethod: permForm.requestMethod || null,
    requestPath: permForm.requestPath?.trim() || null,
    parentId: permForm.parentId,
    sortOrder: permForm.sortOrder,
    status: permForm.status,
  };
}

async function handleSave(): Promise<void> {
  const valid = await permFormRef.value?.validate().catch(() => false);
  if (!valid) {
    return;
  }

  saving.value = true;
  try {
    if (editingId.value == null) {
      await createAdminPermission(buildPayload());
      ElMessage.success('权限已创建');
    } else {
      await updateAdminPermission(editingId.value, buildPayload());
      ElMessage.success('权限已更新');
    }

    dialogVisible.value = false;
    await loadTree();
  } finally {
    saving.value = false;
  }
}

async function confirmRemove(row: AdminPermission): Promise<void> {
  await ElMessageBox.confirm(
    `确认删除权限"${row.permissionName}"吗？子权限不会被自动删除。`,
    '删除权限',
    {
      confirmButtonText: '删除',
      cancelButtonText: '取消',
      type: 'warning',
    },
  );

  await deleteAdminPermission(row.id);
  ElMessage.success('权限已删除');
  await loadTree();
}

onMounted(() => {
  void loadTree();
});
</script>

<style scoped>
.admin-page {
  display: grid;
  gap: 20px;
}

.admin-section-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}

.admin-section-head__eyebrow {
  margin: 0 0 8px;
  color: #64748b;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.admin-section-head h1 {
  margin: 0;
  font-size: 26px;
}

.admin-section-head p {
  margin: 6px 0 0;
  color: #64748b;
}

.admin-filter {
  margin-top: 4px;
}

.perm-form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 18px;
}

@media (max-width: 900px) {
  .admin-section-head {
    flex-direction: column;
  }

  .perm-form-grid {
    grid-template-columns: 1fr;
  }
}
</style>
