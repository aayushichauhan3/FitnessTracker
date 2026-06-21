package com.fitness.gateway;

import java.io.IOException;

import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.fitness.gateway.user.RegisterRequest;
import com.fitness.gateway.user.UserService;
import com.nimbusds.jwt.JWTClaimsSet;
import com.nimbusds.jwt.SignedJWT;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Component
@Slf4j
@RequiredArgsConstructor
public class KeycloakUserSyncFilter extends OncePerRequestFilter {

	private final UserService userService;

	@Override
	protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
			throws ServletException, IOException {

		String token = request.getHeader("Authorization");
		String userId = request.getHeader("X-User-ID");

		if (token != null && token.startsWith("Bearer ")) {
			try {
				String tokenWithoutBearer = token.replace("Bearer ", "").trim();
				SignedJWT signedJWT = SignedJWT.parse(tokenWithoutBearer);
				JWTClaimsSet claims = signedJWT.getJWTClaimsSet();

				if (userId == null) {
					userId = claims.getStringClaim("sub");
				}

				Boolean exists = userService.validateUser(userId);
				if (!exists) {
					RegisterRequest registerRequest = new RegisterRequest();
					registerRequest.setEmail(claims.getStringClaim("email"));
					registerRequest.setKeycloakId(claims.getStringClaim("sub"));
					registerRequest.setPassword("dummy@123123");
					registerRequest.setFirstName(claims.getStringClaim("given_name"));
					registerRequest.setLastName(claims.getStringClaim("family_name"));
					userService.registerUser(registerRequest);
					log.info("User registered: {}", userId);
				} else {
					log.info("User already exists, skipping sync.");
				}

			} catch (Exception e) {
				log.error("Error in KeycloakUserSyncFilter", e);
			}
		}

		filterChain.doFilter(request, response);
	}
}