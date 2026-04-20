package com.democracy.common.security;

import com.democracy.common.constant.SecurityConstants;
import com.democracy.module.sys.entity.SysUser;
import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;
import java.util.stream.Stream;

@Getter
@AllArgsConstructor
public class SecurityUserPrincipal implements UserDetails {

    private final SysUser user;
    private final List<String> roleCodes;
    private final List<String> permissionCodes;

    public static SecurityUserPrincipal of(SysUser user, List<String> roleCodes, List<String> permissionCodes) {
        return new SecurityUserPrincipal(user, roleCodes, permissionCodes);
    }

    public Long getUserId() {
        return user.getId();
    }

    public String getRealName() {
        return user.getRealName();
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        Stream<GrantedAuthority> roleAuthorities = roleCodes.stream()
                .map(role -> (GrantedAuthority) new SimpleGrantedAuthority(SecurityConstants.ROLE_PREFIX + role));
        Stream<GrantedAuthority> permissionAuthorities = permissionCodes.stream()
                .map(SimpleGrantedAuthority::new)
                .map(authority -> (GrantedAuthority) authority);
        return Stream.concat(roleAuthorities, permissionAuthorities).toList();
    }

    @Override
    public String getPassword() {
        return user.getPasswordHash();
    }

    @Override
    public String getUsername() {
        return user.getUsername();
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return user.getStatus() != null && user.getStatus() == 1 && (user.getDeleted() == null || user.getDeleted() == 0);
    }
}
