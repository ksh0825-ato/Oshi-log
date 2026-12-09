data class ExampleOshis (
    val name: String,
    val memo: String? = null,
)

fun main() {

    val oshi = ExampleOshis(name = "히토리 시즈카")

    val oshis = listOf(
        oshi.copy(name = "무라사메 유이나"),
        oshi.copy(name = "아사조라 이로하"),
        oshi,
    )

    for (currentOshi in oshis) {
        println(currentOshi.name)
    }
}