package com.example.demo

data class CreateEventRequest(
    val oshiId: Long? = null,
    val title: String? = null,
    val eventType: String? = null,
    val startAt: String? = null,
)

data class EventResponse(
    val id: Long,
    val oshiId: Long,
    val title: String,
    val eventType: EventType,
    val startAt: String,
    val status: EventStatus,
)