package com.fitness.gateway.user;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class UserService {

	private final RestTemplate restTemplate;

	public Boolean validateUser(String userId) {
		try {
			return restTemplate.getForObject("http://localhost:8081/api/users/" + userId + "/validate", Boolean.class);
		} catch (Exception e) {
			log.error("Error validating user", e);
			return false;
		}
	}

	public UserResponse registerUser(RegisterRequest request) {
		try {
			return restTemplate.postForObject("http://localhost:8081/api/users/register", request, UserResponse.class);
		} catch (Exception e) {
			log.error("Error registering user", e);
			return null;
		}
	}
}