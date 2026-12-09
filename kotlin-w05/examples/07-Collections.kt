data class ExampleEvents (
    val title: String,
    val oshiId: Int,
)

fun main() {
    val id = mapOf<Int, String>(1 to "히토리 시즈카", 2 to "무라사메 유이나", 3 to "아사조라 이로하")

    val event = ExampleEvents(
        oshiId = 1,
        title = "시즈카 음주 잡담 방송",
    )

    val events = listOf(
        event,
        event.copy(oshiId = 2, title = "히토시즈쿠 4th 라이브"),
        event.copy(oshiId = 3, title = "이로하 생일"),
    )

    val firstEvent = events.first()
    val firstId = id[1]

    val secondEvent = events[1]
    val secondId = id[2]

    println("첫 번째 일정 = ${firstEvent.title} | ID ${firstEvent.oshiId} = $firstId")
    println("두 번째 일정 = ${secondEvent.title} | ID ${secondEvent.oshiId} = $secondId")
}