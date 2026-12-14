package com.example.demo

enum class OshiType {
    VTUBER, IDOL, CHARACTER, OTHER
}

data class Oshi(
    val id: Long,
    val name: String,
    val type: OshiType,
)