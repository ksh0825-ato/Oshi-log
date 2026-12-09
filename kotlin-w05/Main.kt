import java.time.Instant

fun main() {
    val oshi = Oshi(
        id = 1,
        name = "히토리 시즈카",
        type = OshiType.VTUBER,
        createdAt = Instant.parse("2026-11-19T00:00:00.000Z")
    )

    val event = OshiEvent(
        id = 1,
        oshiId = oshi.id,
        title = "시즈카 음주 잡담 방송",
        eventType = EventType.STREAM,
        status = EventStatus.PLANNED,
        startAt = Instant.parse("2027-01-04T20:00:00+09:00"),
    )

    println(oshi)
    println(event)
    println("연결된 최애인가? ${event.oshiId == oshi.id}")
    println("샘플 일정 상태 = ${statusLabel(event.status)}")

    for (status in EventStatus.values()){
        println("${status.name} -> ${statusLabel(status)}")
    }


    val oshis = listOf(
        oshi.copy(id = 2, name = "무라사메 유이나", type = OshiType.VTUBER),
        oshi.copy(id = 3, name = "아사조라 이로하", type = OshiType.CHARACTER),
        oshi,
    )
    
    val events = listOf(
        event.copy(id = 2, oshiId = 2, title = "히토시즈쿠 4th 라이브(20시)", startAt = Instant.parse("2026-12-05T20:00:00Z")),
        event.copy(id = 3, oshiId = 3, title = "이로하 생일(10시)", startAt = Instant.parse("2026-12-05T10:00:00Z")),
        event.copy(id = 4, oshiId = 1, title = "시즈카 지난 방송", status = EventStatus.COMPLETED),
        event.copy(id = 5, oshiId = 999, title = "유이나 3차 솔로곡 발매(15시)", startAt = Instant.parse("2026-12-05T15:00:00Z")),
    )

    val visibleOshis = sortOshisByName(filterOshisByType(oshis, OshiType.VTUBER))
    val visibleEvents = sortEventsByStartAt(filterEventsByStatus(events, EventStatus.MISSED))
    val oshisById = oshis.associateBy { it.id }

    println("원본 최애 순서 = ${oshis.map { it.name }}")

    if (visibleOshis.isEmpty()) {
        println("조건에 맞는 최애가 없어요.")
    } else {
        println("필터/정렬한 최애 = ${visibleOshis.map { it.name }}")
    }

    if (visibleEvents.isEmpty()) {
        println("조건에 맞는 일정이 없어요.")
    } else {
        for (scheduledEvent in visibleEvents) {
            val oshiName = oshisById[scheduledEvent.oshiId]?.name ?: "연결된 최애 없음"
            println("${scheduledEvent.startAt} | ${scheduledEvent.title} | $oshiName")
        }
    }
}

fun statusLabel(status: EventStatus): String = when (status) {
    EventStatus.PLANNED -> "예정"
    EventStatus.COMPLETED -> "완료"
    EventStatus.MISSED -> "놓침"
}

fun filterOshisByType(oshis: List<Oshi>, type: OshiType): List<Oshi> =
    oshis.filter { it.type == type }

fun sortOshisByName(oshis: List<Oshi>): List<Oshi> =
    oshis.sortedBy { it.name }

fun filterEventsByStatus(events: List<OshiEvent>, status: EventStatus): List<OshiEvent> =
    events.filter { it.status == status }

fun sortEventsByStartAt(events: List<OshiEvent>): List<OshiEvent> =
    events.sortedBy { it.startAt }