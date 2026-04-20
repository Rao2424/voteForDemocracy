<template>
  <div class="admin-page">
    <el-card shadow="never" class="card-surface">
      <div class="admin-section-head">
        <div>
          <p class="admin-section-head__eyebrow">用户管理</p>
          <h1>后台用户列表</h1>
          <p>在这里统一查看账号状态、角色分配和最近登录情况。</p>
        </div>

        <el-space wrap>
          <el-button @click="loadPage">刷新数据</el-button>
          <el-button type="primary" @click="goCreate">新建用户</el-button>
        </el-space>
      </div>

      <el-form :inline="true" :model="query" class="admin-filter" @submit.prevent="loadPage">
        <el-form-item label="关键字">
          <el-input v-model="query.keyword" placeholder="用户名 / 姓名 / 手机 / 邮箱" clearable style="width: 240px" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="query.status" placeholder="全部" clearable style="width: 140px">
            <el-option v-for="item in statusOptions" :key="String(item.value)" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadPage">查询</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetQuery">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card shadow="never" class="card-surface">
      <el-table :data="records" stripe class="admin-table">
        <el-table-column prop="username" label="用户名" min-width="140" />
        <el-table-column label="姓名" min-width="130">
          <template #default="{ row }">
            {{ row.realName || '-' }}
          </template>
        </el-table-column>
        <el-table-column label="联系方式" min-width="220">
          <template #default="{ row }">
            <div class="contact-cell">
              <span>{{ row.phone || '-' }}</span>
              <span>{{ row.email || '-' }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="角色" min-width="180">
          <template #default="{ row }">
            <div v-if="row.roles.length" class="role-cell">
              <el-tag v-for="role in row.roles" :key="role" effect="plain">
                {{ roleLabel(role) }}
              </el-tag>
            </div>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="110">
          <template #default="{ row }">
            <el-tag effect="plain" :type="row.status === 1 ? 'success' : 'danger'">
              {{ row.statusLabel || getSwitchStatusLabel(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="最后登录" width="180">
          <template #default="{ row }">
            {{ formatDateTime(row.lastLoginAt) }}
          </template>
        </el-table-column>
        <el-table-column label="创建时间" width="180">
          <template #default="{ row }">
            {{ formatDateTime(row.createdAt) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="260" fixed="right">
          <template #default="{ row }">
            <el-space wrap>
              <el-button text type="primary" @click="goEdit(row.id)">编辑</el-button>
              <el-button text :type="row.status === 1 ? 'warning' : 'success'" @click="toggleStatus(row)">
                {{ row.status === 1 ? '停用' : '启用' }}
              </el-button>
              <el-button text type="danger" @click="confirmRemove(row)">删除</el-button>
            </el-space>
          </template>
        </el-table-column>
      </el-table>

      <div class="admin-pagination">
        <el-pagination
          background
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          :current-page="query.pageNo"
          :page-size="query.pageSize"
          :page-sizes="[10, 20, 50]"
          @current-change="handlePageChange"
          @size-change="handleSizeChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';
import type { AdminUser, AdminUserQueryRequest } from '@contracts';
import { deleteAdminUser, fetchAdminUserPage, updateAdminUserStatus } from '@/api/admin';
import { getSwitchStatusLabel } from '@/utils/domain';
import { formatDateTime } from '@/utils/format';

const ROLE_LABELS: Record<string, string> = {
  ADMIN: '管理员',
  USER: '普通用户',
};

const router = useRouter();
const records = ref<AdminUser[]>([]);
const total = ref(0);
const query = reactive<AdminUserQueryRequest>({
  keyword: '',
  status: undefined,
  pageNo: 1,
  pageSize: 10,
});

const statusOptions = [
  { label: '全部', value: undefined },
  { label: '启用', value: 1 },
  { label: '停用', value: 0 },
];

function roleLabel(roleCode: string): string {
  return ROLE_LABELS[roleCode] ?? roleCode;
}

async function loadPage(): Promise<void> {
  const page = await fetchAdminUserPage({
    keyword: query.keyword?.trim() || undefined,
    status: query.status,
    pageNo: query.pageNo,
    pageSize: query.pageSize,
  });

  records.value = page.records;
  total.value = page.total;
}

function resetQuery(): void {
  query.keyword = '';
  query.status = undefined;
  query.pageNo = 1;
  void loadPage();
}

function handlePageChange(pageNo: number): void {
  query.pageNo = pageNo;
  void loadPage();
}

function handleSizeChange(pageSize: number): void {
  query.pageSize = pageSize;
  query.pageNo = 1;
  void loadPage();
}

function goCreate(): void {
  router.push('/admin/user/create');
}

function goEdit(id: number): void {
  router.push(`/admin/user/edit/${id}`);
}

async function toggleStatus(row: AdminUser): Promise<void> {
  const nextStatus = row.status === 1 ? 0 : 1;
  const actionLabel = nextStatus === 1 ? '启用' : '停用';
  await ElMessageBox.confirm(`确认${actionLabel}用户“${row.username}”吗？`, '更新状态', {
    confirmButtonText: actionLabel,
    cancelButtonText: '取消',
    type: 'warning',
  });

  await updateAdminUserStatus(row.id, { status: nextStatus });
  ElMessage.success(`用户已${actionLabel}`);
  await loadPage();
}

async function confirmRemove(row: AdminUser): Promise<void> {
  await ElMessageBox.confirm(`确认删除用户“${row.username}”吗？`, '删除用户', {
    confirmButtonText: '删除',
    cancelButtonText: '取消',
    type: 'warning',
  });

  await deleteAdminUser(row.id);
  ElMessage.success('用户已删除');
  await loadPage();
}

onMounted(() => {
  void loadPage();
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

.contact-cell,
.role-cell {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.contact-cell {
  flex-direction: column;
  gap: 2px;
}

.admin-pagination {
  margin-top: 18px;
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 900px) {
  .admin-section-head {
    flex-direction: column;
  }

  .admin-pagination {
    justify-content: center;
  }
}
</style>
