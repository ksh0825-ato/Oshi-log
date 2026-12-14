package com.example.demo

import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping("/api/oshis")
class OshiController(private val service: OshiService) {
    @GetMapping
    fun findAll(): List<OshiResponse> = service.findAll()

    @PostMapping
    fun create(@RequestBody request: CreateOshiRequest): ResponseEntity<OshiResponse> {
        val response = service.create(request)
        return ResponseEntity.status(HttpStatus.CREATED).body(response)
    }
}