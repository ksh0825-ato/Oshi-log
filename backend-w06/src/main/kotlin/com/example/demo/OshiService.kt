package com.example.demo

import java.util.concurrent.atomic.AtomicLong
import org.springframework.http.HttpStatus
import org.springframework.stereotype.Service
import org.springframework.web.server.ResponseStatusException

@Service
class OshiService(private val repository: OshiRepository) {
    private val nextId = AtomicLong(0)

    fun findAll(): List<OshiResponse> =
        repository.findAll().map { toResponse(it) }

    fun create(request: CreateOshiRequest): OshiResponse {
        val name = request.name.orEmpty().trim()
        if (name.isEmpty()) {
            throw ResponseStatusException(
                HttpStatus.BAD_REQUEST, "최애 이름을 입력해 주세요."
            )
        }

        val type = OshiType.values().firstOrNull { it.name == request.type }
            ?: throw ResponseStatusException(
                HttpStatus.BAD_REQUEST, "올바른 최애 유형을 입력해 주세요."
            )

        val oshi = Oshi(id = nextId.incrementAndGet(), name = name, type = type)
        return toResponse(repository.save(oshi))
    }

    private fun toResponse(oshi: Oshi): OshiResponse =
        OshiResponse(id = oshi.id, name = oshi.name, type = oshi.type)
}