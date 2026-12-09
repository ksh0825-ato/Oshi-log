import java.time.Instant

enum class EventType {
    STREAM, LIVE, GOODS, RELEASE, ANNIVERSARY, OTHER
}

enum class EventStatus {
    PLANNED, COMPLETED, MISSED
}

data class OshiEvent(
    val id: Int,
    val oshiId: Int,
    val title: String,
    val eventType: EventType,
    val status: EventStatus,
    val startAt: Instant,
    val endAt: Instant? = null,
    val contentUrl: String? = null,
)