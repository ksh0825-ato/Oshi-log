package com.example.demo

import java.time.Instant

enum class EventType {
    STREAM, LIVE, GOODS, RELEASE, ANNIVERSARY, OTHER
}

enum class EventStatus {
    PLANNED, COMPLETED, MISSED
}

data class OshiEvent(
    val id: Long,
    val oshiId: Long,
    val title: String,
    val eventType: EventType,
    val startAt: Instant,
    val status: EventStatus = EventStatus.PLANNED,
)