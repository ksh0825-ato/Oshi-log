package com.example.demo

import org.springframework.http.HttpStatus
import org.springframework.stereotype.Service
import org.springframework.web.server.ResponseStatusException

@Service
class OshiService(private val oshiRepository: OshiJpaRepository) {

    fun findAll(): List<OshiResponse> =
        oshiRepository.findAll().map { toResponse(it) }

    fun create(request: CreateOshiRequest): OshiResponse {
        val name = request.name.orEmpty().trim()

        if (name.isEmpty()) {
            throw ResponseStatusException(
                HttpStatus.BAD_REQUEST, "최애 이름을 입력해 주세요."
            )
        }

        if (name.length > 100) {
            throw ResponseStatusException(
                HttpStatus.BAD_REQUEST, "최애 이름은 100자 이내로 입력해 주세요."
            )
        }

        val type = OshiType.values().firstOrNull { it.name == request.type }
            ?: throw ResponseStatusException(
                HttpStatus.BAD_REQUEST, "올바른 최애 유형을 입력해 주세요."
            )

        val savedOshi = oshiRepository.save(
            OshiEntity(
                name = name,
                type = type.name,
            )
        )

        return toResponse(savedOshi)
    }

    private fun toResponse(oshi: OshiEntity): OshiResponse =
        OshiResponse(
            id = requireNotNull(oshi.id),
            name = oshi.name,
            type = OshiType.valueOf(oshi.type),
        )
}