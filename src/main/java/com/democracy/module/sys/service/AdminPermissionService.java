package com.democracy.module.sys.service;

import com.democracy.common.api.PageResponse;
import com.democracy.module.sys.dto.AdminPermissionQueryRequestDTO;
import com.democracy.module.sys.dto.AdminPermissionSaveRequestDTO;
import com.democracy.module.sys.vo.AdminPermissionVO;

import java.util.List;

public interface AdminPermissionService {

    PageResponse<AdminPermissionVO> page(AdminPermissionQueryRequestDTO request);

    List<AdminPermissionVO> tree();

    AdminPermissionVO detail(Long id);

    AdminPermissionVO create(AdminPermissionSaveRequestDTO request);

    AdminPermissionVO update(Long id, AdminPermissionSaveRequestDTO request);

    void remove(Long id);
}
