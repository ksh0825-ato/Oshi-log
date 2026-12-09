import java.time.Instant

enum class EventStatus {
    PLANNED, COMPLETED, MISSED
}

data class ExampleEvents (
    val title: String,
    val status: EventStatus,
    val startAt: Instant,
)

fun main() {
    val event = ExampleEvents(
        title = "시즈카 음주 잡담 방송(10시)",
        status = EventStatus.MISSED,
        startAt = Instant.parse("2026-12-05T10:00:00Z"),
    )

    val events = listOf(
        event,
        event.copy(title = "히토시즈쿠 4th 라이브(20시)", status = EventStatus.PLANNED, startAt = Instant.parse("2026-12-05T20:00:00Z")),
        event.copy(title = "이로하 생일(15시)", status = EventStatus.PLANNED, startAt = Instant.parse("2026-12-05T15:00:00Z")),
    )

    val visibleEvents = sortEventsByStartAt(filterEventsByStatus(events, EventStatus.PLANNED))

    if (visibleEvents.isEmpty()) {
        println("조건에 맞는 일정이 없어요.")
    } else {
        for (scheduledEvent in visibleEvents) {
            println("${scheduledEvent.startAt} | ${scheduledEvent.title}")
        }
    }
}

fun filterEventsByStatus(events: List<ExampleEvents>, status: EventStatus): List<ExampleEvents> =
    events.filter { it.status == status }

fun sortEventsByStartAt(events: List<ExampleEvents>): List<ExampleEvents> =
 events.sortedBy { it.startAt}