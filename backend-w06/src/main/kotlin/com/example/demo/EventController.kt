package com.example.demo

import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/events")
class EventController(private val service: EventService) {

    @GetMapping
    fun findAll(): List<EventResponse> = service.findAll()

    @PostMapping
    fun create(@RequestBody request: CreateEventRequest): ResponseEntity<EventResponse> {
        val response = service.create(request)
        return ResponseEntity.status(HttpStatus.CREATED).body(response)
    }
}