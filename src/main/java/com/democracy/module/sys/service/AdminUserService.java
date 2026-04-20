package com.democracy.module.sys.service;

import com.democracy.common.api.PageResponse;
import com.democracy.module.sys.dto.AdminUserCreateRequestDTO;
import com.democracy.module.sys.dto.AdminUserQueryRequestDTO;
import com.democracy.module.sys.dto.AdminUserRolesRequestDTO;
import com.democracy.module.sys.dto.AdminUserStatusRequestDTO;
import com.democracy.module.sys.dto.AdminUserUpdateRequestDTO;
import com.democracy.module.sys.vo.AdminUserVO;

public interface AdminUserService {

    PageResponse<AdminUserVO> page(AdminUserQueryRequestDTO request);

    AdminUserVO detail(Long id);

    AdminUserVO create(AdminUserCreateRequestDTO request);

    AdminUserVO update(Long id, AdminUserUpdateRequestDTO request);

    AdminUserVO updateStatus(Long id, AdminUserStatusRequestDTO request);

    AdminUserVO updateRoles(Long id, AdminUserRolesRequestDTO request);

    void remove(Long id);
}
