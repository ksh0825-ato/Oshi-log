
enum class ExampleEventType {
    LIVE, STREAM
}

fun eventTypeLabel(type: ExampleEventType): String = when (type) {
    ExampleEventType.LIVE -> "라이브"
    ExampleEventType.STREAM -> "방송"
}

fun main() {
    val events = listOf(ExampleEventType.LIVE)

    if(events.isEmpty()) {
        println("일정 없음")
    } else {
        println("일정 있음")
        println(eventTypeLabel(events.first()))
    }
}