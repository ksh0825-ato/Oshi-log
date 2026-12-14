package com.example.demo

import java.time.OffsetDateTime
import java.time.format.DateTimeParseException
import org.springframework.http.HttpStatus
import org.springframework.stereotype.Service
import org.springframework.web.server.ResponseStatusException

@Service
class EventService(
    private val eventRepository: OshiEventJpaRepository,
    private val oshiRepository: OshiJpaRepository,
) {
    fun findAll(): List<EventResponse> =
        eventRepository.findAll().map { toResponse(it) }

    fun create(request: CreateEventRequest): EventResponse {
        val oshiId = request.oshiId
        if (oshiId == null || oshiId <= 0) {
            throw ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "올바른 최애 ID를 입력해 주세요.",
            )
        }

        val title = request.title.orEmpty().trim()
        if (title.isEmpty()) {
            throw ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "일정 제목을 입력해 주세요.",
            )
        }

        if (title.length > 100) {
            throw ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "일정 제목은 100자 이내로 입력해 주세요.",
            )
        }

        val eventType = EventType.values().firstOrNull { it.name == request.eventType }
            ?: throw ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "올바른 일정 유형을 입력해 주세요.",
            )

        val startAt = try {
            OffsetDateTime.parse(request.startAt.orEmpty()).toInstant()
        } catch (e: DateTimeParseException) {
            throw ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "시작 시각에 시간대를 포함해 주세요. 예: 2026-12-25T10:00:00Z",
            )
        }

        if (!oshiRepository.existsById(oshiId)) {
            throw ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "연결할 최애를 찾을 수 없어요.",
            )
        }

        val event = OshiEventEntity(
            oshiId = oshiId,
            title = title,
            eventType = eventType.name,
            status = EventStatus.PLANNED.name,
            startAt = startAt,
        )

        return toResponse(eventRepository.save(event))
    }

    private fun toResponse(event: OshiEventEntity): EventResponse =
        EventResponse(
            id = requireNotNull(event.id),
            oshiId = event.oshiId,
            title = event.title,
            eventType = EventType.valueOf(event.eventType),
            startAt = event.startAt.toString(),
            status = EventStatus.valueOf(event.status),
        )
}