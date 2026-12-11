package com.example.demo

import org.springframework.stereotype.Repository

@Repository
class EventRepository {
    private val events = mutableListOf<OshiEvent>()

    @Synchronized
    fun save(event: OshiEvent): OshiEvent {
        events.add(event)
        return event
    }

    @Synchronized
    fun findAll(): List<OshiEvent> = events.toList()
}