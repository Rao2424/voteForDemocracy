package com.democracy.module.sys.vo;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LoginVO {

    private String token;
    private String tokenType;
    private LocalDateTime expiresAt;
    private UserInfoVO user;

    public static LoginVO of(String token, String tokenType, LocalDateTime expiresAt, UserInfoVO user) {
        return LoginVO.builder()
                .token(token)
                .tokenType(tokenType)
                .expiresAt(expiresAt)
                .user(user)
                .build();
    }
}
