enum class EventStatus {
    PLANNED, COMPLETED, MISSED
}

fun main() {
    val statusStrings = listOf("PLANNED", "MISS")

    for (statusString in statusStrings) {
        try {
            val status = EventStatus.valueOf(statusString)
            println("$statusString -> ${statusLabel(status)}")
        } catch (e: IllegalArgumentException) {
            println("$statusString -> 알 수 없는 상태입니다.")
        }
    }
}

fun statusLabel(status: EventStatus): String = when (status) {
    EventStatus.PLANNED -> "예정"
    EventStatus.COMPLETED -> "완료"
    EventStatus.MISSED -> "놓침"
}
