data class ExampleOshis (
    val name: String,
    val groupName: String? = null,
)

fun main() {
    val oshi = ExampleOshis(name = "히토리 시즈카")
    
    val oshis = listOf(
        oshi.copy(name = "무라사메 유이나", groupName = "히토시즈쿠"),
        oshi.copy(name = "아사조라 이로하"),
        oshi,
    )

    for (currentOshis in oshis) {
        val nullSafety = currentOshis.groupName ?: "그룹 정보 없음"
        println("${currentOshis.name} | $nullSafety")
    }
}