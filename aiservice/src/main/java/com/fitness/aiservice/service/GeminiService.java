package com.fitness.aiservice.service;

import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

@Service
public class GeminiService {

	private static final Logger log = LoggerFactory.getLogger(GeminiService.class);

	private final WebClient webClient;

	@Value("${groq.api.key}")
	private String groqApiKey;

	public GeminiService(WebClient.Builder webClientBuilder) {
		this.webClient = webClientBuilder.build();
	}

	public String getAnswer(String question) {
		Map<String, Object> requestBody = Map.of("model", "llama-3.3-70b-versatile", "messages",
				List.of(Map.of("role", "user", "content", question)));

		try {
			return webClient.post().uri("https://api.groq.com/openai/v1/chat/completions")
					.header("Content-Type", "application/json").header("Authorization", "Bearer " + groqApiKey)
					.bodyValue(requestBody).retrieve().bodyToMono(String.class).block();
		} catch (WebClientResponseException e) {
			if (e.getStatusCode().value() == 429) {
				log.warn("Groq rate limit hit, skipping activity processing.");
				return null;
			}
			log.error("Groq API error status: {} body: {}", e.getStatusCode(), e.getResponseBodyAsString());
			return null;
		}
	}
}