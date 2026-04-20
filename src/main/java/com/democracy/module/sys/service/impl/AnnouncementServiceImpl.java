package com.democracy.module.sys.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.conditions.update.LambdaUpdateWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.democracy.common.api.PageResponse;
import com.democracy.common.exception.BusinessException;
import com.democracy.common.exception.ErrorCode;
import com.democracy.common.security.SecurityUserPrincipal;
import com.democracy.module.sys.dto.AnnouncementQueryRequestDTO;
import com.democracy.module.sys.dto.AnnouncementSaveRequestDTO;
import com.democracy.module.sys.entity.SysAnnouncement;
import com.democracy.module.sys.enums.AnnouncementStatusEnum;
import com.democracy.module.sys.mapper.SysAnnouncementMapper;
import com.democracy.module.sys.service.AnnouncementService;
import com.democracy.module.sys.vo.AnnouncementDetailVO;
import com.democracy.module.sys.vo.AnnouncementListItemVO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AnnouncementServiceImpl implements AnnouncementService {

    private final SysAnnouncementMapper announcementMapper;

    @Override
    public PageResponse<AnnouncementListItemVO> page(AnnouncementQueryRequestDTO request, boolean publishedOnly) {
        Page<SysAnnouncement> page = new Page<>(request.getPageNo(), request.getPageSize());
        LambdaQueryWrapper<SysAnnouncement> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(SysAnnouncement::getDeleted, 0);
        if (publishedOnly) {
            wrapper.eq(SysAnnouncement::getStatus, AnnouncementStatusEnum.PUBLISHED.getCode());
        } else if (request.getStatus() != null) {
            AnnouncementStatusEnum statusEnum = requireStatus(request.getStatus());
            wrapper.eq(SysAnnouncement::getStatus, statusEnum.getCode());
        }
        if (StringUtils.hasText(request.getKeyword())) {
            String keyword = request.getKeyword().trim();
            wrapper.and(w -> w.like(SysAnnouncement::getTitle, keyword).or().like(SysAnnouncement::getContent, keyword));
        }
        wrapper.orderByDesc(SysAnnouncement::getPublishTime)
                .orderByDesc(SysAnnouncement::getCreatedAt)
                .orderByDesc(SysAnnouncement::getId);

        Page<SysAnnouncement> resultPage = announcementMapper.selectPage(page, wrapper);
        List<AnnouncementListItemVO> records = resultPage.getRecords().stream()
                .map(this::toListItemVO)
                .toList();
        return PageResponse.<AnnouncementListItemVO>builder()
                .total(resultPage.getTotal())
                .records(records)
                .build();
    }

    @Override
    public AnnouncementDetailVO detail(Long id, boolean publishedOnly) {
        SysAnnouncement announcement = findAnnouncementOrThrow(id);
        if (publishedOnly && !isPublished(announcement)) {
            throw new BusinessException(ErrorCode.NOT_FOUND, "Announcement not found");
        }
        return toDetailVO(announcement);
    }

    @Override
    @Transactional
    public AnnouncementDetailVO create(AnnouncementSaveRequestDTO request, SecurityUserPrincipal principal) {
        AnnouncementStatusEnum status = requireStatus(request.getStatus());
        SysAnnouncement announcement = new SysAnnouncement();
        fillAnnouncement(announcement, request, status);
        announcement.setCreatorId(principal.getUserId());
        announcement.setPublishTime(status == AnnouncementStatusEnum.PUBLISHED ? LocalDateTime.now() : null);
        announcementMapper.insert(announcement);
        return detail(announcement.getId(), false);
    }

    @Override
    @Transactional
    public AnnouncementDetailVO update(Long id, AnnouncementSaveRequestDTO request, SecurityUserPrincipal principal) {
        SysAnnouncement existing = findAnnouncementOrThrow(id);
        AnnouncementStatusEnum status = requireStatus(request.getStatus());
        LocalDateTime publishTime = resolvePublishTime(existing, status);
        int updated = announcementMapper.update(null, new LambdaUpdateWrapper<SysAnnouncement>()
                .eq(SysAnnouncement::getId, id)
                .eq(SysAnnouncement::getDeleted, 0)
                .set(SysAnnouncement::getTitle, trimToNull(request.getTitle()))
                .set(SysAnnouncement::getContent, trimToNull(request.getContent()))
                .set(SysAnnouncement::getStatus, status.getCode())
                .set(SysAnnouncement::getPublishTime, publishTime)
                .set(SysAnnouncement::getUpdatedAt, LocalDateTime.now()));
        if (updated == 0) {
            throw new BusinessException(ErrorCode.NOT_FOUND, "Announcement not found");
        }
        return detail(id, false);
    }

    @Override
    @Transactional
    public AnnouncementDetailVO publish(Long id, SecurityUserPrincipal principal) {
        findAnnouncementOrThrow(id);
        int updated = announcementMapper.update(null, new LambdaUpdateWrapper<SysAnnouncement>()
                .eq(SysAnnouncement::getId, id)
                .eq(SysAnnouncement::getDeleted, 0)
                .set(SysAnnouncement::getStatus, AnnouncementStatusEnum.PUBLISHED.getCode())
                .set(SysAnnouncement::getPublishTime, LocalDateTime.now())
                .set(SysAnnouncement::getUpdatedAt, LocalDateTime.now()));
        if (updated == 0) {
            throw new BusinessException(ErrorCode.NOT_FOUND, "Announcement not found");
        }
        return detail(id, false);
    }

    @Override
    @Transactional
    public void remove(Long id) {
        findAnnouncementOrThrow(id);
        int updated = announcementMapper.softDeleteById(id);
        if (updated == 0) {
            throw new BusinessException(ErrorCode.NOT_FOUND, "Announcement not found");
        }
    }

    private void fillAnnouncement(SysAnnouncement announcement, AnnouncementSaveRequestDTO request, AnnouncementStatusEnum status) {
        announcement.setTitle(trimToNull(request.getTitle()));
        announcement.setContent(trimToNull(request.getContent()));
        announcement.setStatus(status.getCode());
    }

    private SysAnnouncement findAnnouncementOrThrow(Long id) {
        SysAnnouncement announcement = announcementMapper.selectById(id);
        if (announcement == null || (announcement.getDeleted() != null && announcement.getDeleted() == 1)) {
            throw new BusinessException(ErrorCode.NOT_FOUND, "Announcement not found");
        }
        return announcement;
    }

    private AnnouncementDetailVO toDetailVO(SysAnnouncement announcement) {
        AnnouncementStatusEnum status = requireStatus(announcement.getStatus());
        return AnnouncementDetailVO.builder()
                .id(announcement.getId())
                .title(announcement.getTitle())
                .content(announcement.getContent())
                .status(status.getCode())
                .statusLabel(status.getLabel())
                .publishTime(announcement.getPublishTime())
                .creatorId(announcement.getCreatorId())
                .createdAt(announcement.getCreatedAt())
                .updatedAt(announcement.getUpdatedAt())
                .build();
    }

    private AnnouncementListItemVO toListItemVO(SysAnnouncement announcement) {
        AnnouncementStatusEnum status = requireStatus(announcement.getStatus());
        return AnnouncementListItemVO.builder()
                .id(announcement.getId())
                .title(announcement.getTitle())
                .contentPreview(contentPreview(announcement.getContent()))
                .status(status.getCode())
                .statusLabel(status.getLabel())
                .publishTime(announcement.getPublishTime())
                .creatorId(announcement.getCreatorId())
                .createdAt(announcement.getCreatedAt())
                .updatedAt(announcement.getUpdatedAt())
                .build();
    }

    private AnnouncementStatusEnum requireStatus(Integer status) {
        AnnouncementStatusEnum statusEnum = AnnouncementStatusEnum.fromCode(status);
        if (statusEnum == null) {
            throw new BusinessException(ErrorCode.VALIDATION_ERROR, "Status is invalid");
        }
        return statusEnum;
    }

    private LocalDateTime resolvePublishTime(SysAnnouncement existing, AnnouncementStatusEnum status) {
        if (status != AnnouncementStatusEnum.PUBLISHED) {
            return null;
        }
        if (isPublished(existing) && existing.getPublishTime() != null) {
            return existing.getPublishTime();
        }
        return LocalDateTime.now();
    }

    private boolean isPublished(SysAnnouncement announcement) {
        return announcement.getStatus() != null && announcement.getStatus() == AnnouncementStatusEnum.PUBLISHED.getCode();
    }

    private String trimToNull(String value) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        return value.trim();
    }

    private String contentPreview(String content) {
        if (!StringUtils.hasText(content)) {
            return null;
        }
        String preview = content.replaceAll("<[^>]+>", " ")
                .replaceAll("\\s+", " ")
                .trim();
        return preview.length() <= 120 ? preview : preview.substring(0, 120) + "...";
    }
}
