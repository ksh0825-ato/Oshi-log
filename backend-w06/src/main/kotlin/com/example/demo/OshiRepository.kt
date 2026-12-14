package com.example.demo

import org.springframework.stereotype.Repository

@Repository
class OshiRepository {
    private val oshis = mutableListOf<Oshi>()

    @Synchronized
    fun save(oshi: Oshi): Oshi {
        oshis.add(oshi)
        return oshi
    }

    @Synchronized
    fun findAll(): List<Oshi> = oshis.toList()

    @Synchronized
    fun existsById(id: Long): Boolean = oshis.any { it.id == id }
}