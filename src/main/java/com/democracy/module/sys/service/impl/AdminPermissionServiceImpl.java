package com.democracy.module.sys.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.democracy.common.api.PageResponse;
import com.democracy.common.exception.BusinessException;
import com.democracy.common.exception.ErrorCode;
import com.democracy.module.sys.dto.AdminPermissionQueryRequestDTO;
import com.democracy.module.sys.dto.AdminPermissionSaveRequestDTO;
import com.democracy.module.sys.entity.SysPermission;
import com.democracy.module.sys.mapper.SysPermissionMapper;
import com.democracy.module.sys.mapper.SysRolePermissionMapper;
import com.democracy.module.sys.service.AdminPermissionService;
import com.democracy.module.sys.vo.AdminPermissionVO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AdminPermissionServiceImpl implements AdminPermissionService {

    private final SysPermissionMapper permissionMapper;
    private final SysRolePermissionMapper rolePermissionMapper;

    @Override
    public PageResponse<AdminPermissionVO> page(AdminPermissionQueryRequestDTO request) {
        Page<SysPermission> page = new Page<>(request.getPageNo(), request.getPageSize());
        LambdaQueryWrapper<SysPermission> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(SysPermission::getDeleted, 0);
        if (StringUtils.hasText(request.getKeyword())) {
            String keyword = request.getKeyword().trim();
            wrapper.and(w -> w.like(SysPermission::getPermissionCode, keyword)
                    .or().like(SysPermission::getPermissionName, keyword)
                    .or().like(SysPermission::getRequestPath, keyword));
        }
        if (request.getStatus() != null) {
            wrapper.eq(SysPermission::getStatus, request.getStatus());
        }
        if (request.getResourceType() != null) {
            wrapper.eq(SysPermission::getResourceType, request.getResourceType());
        }
        wrapper.orderByAsc(SysPermission::getSortOrder).orderByAsc(SysPermission::getId);
        Page<SysPermission> permissionPage = permissionMapper.selectPage(page, wrapper);
        List<AdminPermissionVO> records = permissionPage.getRecords().stream()
                .map(this::toVO)
                .toList();
        return PageResponse.<AdminPermissionVO>builder()
                .total(permissionPage.getTotal())
                .records(records)
                .build();
    }

    @Override
    public List<AdminPermissionVO> tree() {
        List<SysPermission> permissions = permissionMapper.selectList(new LambdaQueryWrapper<SysPermission>()
                .eq(SysPermission::getDeleted, 0)
                .orderByAsc(SysPermission::getSortOrder)
                .orderByAsc(SysPermission::getId));
        Map<Long, AdminPermissionVO> nodeMap = new HashMap<>();
        for (SysPermission permission : permissions) {
            nodeMap.put(permission.getId(), toVO(permission));
        }
        List<AdminPermissionVO> roots = new ArrayList<>();
        for (SysPermission permission : permissions) {
            AdminPermissionVO node = nodeMap.get(permission.getId());
            Long parentId = permission.getParentId();
            if (parentId == null || !nodeMap.containsKey(parentId)) {
                roots.add(node);
                continue;
            }
            AdminPermissionVO parent = nodeMap.get(parentId);
            if (parent.getChildren() == null) {
                parent.setChildren(new ArrayList<>());
            }
            parent.getChildren().add(node);
        }
        return roots;
    }

    @Override
    public AdminPermissionVO detail(Long id) {
        return toVO(findPermissionOrThrow(id));
    }

    @Override
    @Transactional
    public AdminPermissionVO create(AdminPermissionSaveRequestDTO request) {
        ensurePermissionCodeAvailable(request.getPermissionCode(), null);
        ensureParentExists(request.getParentId(), null);
        SysPermission permission = new SysPermission();
        fillPermission(permission, request);
        permissionMapper.insert(permission);
        return detail(permission.getId());
    }

    @Override
    @Transactional
    public AdminPermissionVO update(Long id, AdminPermissionSaveRequestDTO request) {
        SysPermission existing = findPermissionOrThrow(id);
        ensurePermissionCodeAvailable(request.getPermissionCode(), id);
        ensureParentExists(request.getParentId(), id);
        fillPermission(existing, request);
        permissionMapper.updateById(existing);
        return detail(id);
    }

    @Override
    @Transactional
    public void remove(Long id) {
        SysPermission permission = findPermissionOrThrow(id);
        long childCount = permissionMapper.selectCount(new LambdaQueryWrapper<SysPermission>()
                .eq(SysPermission::getDeleted, 0)
                .eq(SysPermission::getParentId, id));
        if (childCount > 0) {
            throw new BusinessException(ErrorCode.FORBIDDEN, "Permission has child nodes");
        }
        rolePermissionMapper.deleteByPermissionId(id);
        SysPermission updated = new SysPermission();
        updated.setId(id);
        updated.setDeleted(1);
        permissionMapper.updateById(updated);
    }

    private void ensurePermissionCodeAvailable(String permissionCode, Long currentId) {
        if (!StringUtils.hasText(permissionCode)) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Permission code is required");
        }
        long count = permissionMapper.selectCount(new LambdaQueryWrapper<SysPermission>()
                .eq(SysPermission::getDeleted, 0)
                .eq(SysPermission::getPermissionCode, permissionCode.trim())
                .ne(currentId != null, SysPermission::getId, currentId));
        if (count > 0) {
            throw new BusinessException(ErrorCode.CONFLICT, "Permission code already exists");
        }
    }

    private void ensureParentExists(Long parentId, Long currentId) {
        if (parentId == null) {
            return;
        }
        if (currentId != null && parentId.equals(currentId)) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Permission cannot be its own parent");
        }
        SysPermission parent = permissionMapper.selectById(parentId);
        if (parent == null || (parent.getDeleted() != null && parent.getDeleted() == 1)) {
            throw new BusinessException(ErrorCode.NOT_FOUND, "Parent permission not found");
        }
    }

    private SysPermission findPermissionOrThrow(Long id) {
        SysPermission permission = permissionMapper.selectById(id);
        if (permission == null || (permission.getDeleted() != null && permission.getDeleted() == 1)) {
            throw new BusinessException(ErrorCode.NOT_FOUND, "Permission not found");
        }
        return permission;
    }

    private AdminPermissionVO toVO(SysPermission permission) {
        return AdminPermissionVO.builder()
                .id(permission.getId())
                .permissionCode(permission.getPermissionCode())
                .permissionName(permission.getPermissionName())
                .resourceType(permission.getResourceType())
                .resourceTypeLabel(resourceTypeLabel(permission.getResourceType()))
                .requestMethod(permission.getRequestMethod())
                .requestPath(permission.getRequestPath())
                .parentId(permission.getParentId())
                .sortOrder(permission.getSortOrder())
                .status(permission.getStatus())
                .statusLabel(statusLabel(permission.getStatus()))
                .createdAt(permission.getCreatedAt())
                .updatedAt(permission.getUpdatedAt())
                .build();
    }

    private void fillPermission(SysPermission permission, AdminPermissionSaveRequestDTO request) {
        permission.setPermissionCode(trimToNull(request.getPermissionCode()));
        permission.setPermissionName(trimToNull(request.getPermissionName()));
        permission.setResourceType(request.getResourceType());
        permission.setRequestMethod(trimToNull(request.getRequestMethod()));
        permission.setRequestPath(trimToNull(request.getRequestPath()));
        permission.setParentId(request.getParentId());
        permission.setSortOrder(request.getSortOrder() == null ? 0 : request.getSortOrder());
        permission.setStatus(request.getStatus());
        permission.setUpdatedAt(LocalDateTime.now());
    }

    private String resourceTypeLabel(Integer resourceType) {
        if (resourceType == null) {
            return "Unknown";
        }
        return switch (resourceType) {
            case 1 -> "Menu";
            case 2 -> "API";
            case 3 -> "Button";
            default -> "Unknown";
        };
    }

    private String statusLabel(Integer status) {
        if (status == null) {
            return "Unknown";
        }
        return status == 1 ? "Enabled" : "Disabled";
    }

    private String trimToNull(String value) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        return value.trim();
    }
}
