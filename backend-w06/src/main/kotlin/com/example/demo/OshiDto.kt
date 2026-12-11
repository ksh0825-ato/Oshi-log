package com.example.demo

data class CreateOshiRequest(
    val name: String? = null,
    val type: String? = null,
)

data class OshiResponse(
    val id: Long,
    val name: String,
    val type: OshiType,
)