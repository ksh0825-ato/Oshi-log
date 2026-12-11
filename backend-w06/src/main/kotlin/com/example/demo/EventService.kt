package com.example.demo

import java.time.OffsetDateTime
import java.time.format.DateTimeParseException
import java.util.concurrent.atomic.AtomicLong
import org.springframework.http.HttpStatus
import org.springframework.stereotype.Service
import org.springframework.web.server.ResponseStatusException

@Service
class EventService(
    private val eventRepository: EventRepository,
    private val oshiRepository: OshiRepository,
) {
    private val nextId = AtomicLong(0)

    fun findAll(): List<EventResponse> =
        eventRepository.findAll().map { toResponse(it) }

    fun create(request: CreateEventRequest): EventResponse {
        val oshiId = request.oshiId
        if (oshiId == null || oshiId <= 0) {
            throw ResponseStatusException(HttpStatus.BAD_REQUEST, "올바른 최애 ID를 입력해 주세요.")
        }

        val title = request.title.orEmpty().trim()
        if (title.isEmpty()) {
            throw ResponseStatusException(HttpStatus.BAD_REQUEST, "일정 제목을 입력해 주세요.")
        }

        val eventType = EventType.values().firstOrNull { it.name == request.eventType }
            ?: throw ResponseStatusException(HttpStatus.BAD_REQUEST, "올바른 일정 유형을 입력해 주세요.")

        val startAt = try {
            OffsetDateTime.parse(request.startAt.orEmpty()).toInstant()
        } catch (e: DateTimeParseException) {
            throw ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "시작 시각에 시간대를 포함해 주세요. 예: 2026-12-25T10:00:00Z"
            )
        }

        if (!oshiRepository.existsById(oshiId)) {
            throw ResponseStatusException(HttpStatus.NOT_FOUND, "연결할 최애를 찾을 수 없어요.")
        }

        val event = OshiEvent(
            id = nextId.incrementAndGet(),
            oshiId = oshiId,
            title = title,
            eventType = eventType,
            startAt = startAt,
        )

        return toResponse(eventRepository.save(event))
    }

    private fun toResponse(event: OshiEvent): EventResponse =
        EventResponse(
            id = event.id,
            oshiId = event.oshiId,
            title = event.title,
            eventType = event.eventType,
            startAt = event.startAt.toString(),
            status = event.status,
        )
}