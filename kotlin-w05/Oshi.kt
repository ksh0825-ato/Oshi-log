import java.time.Instant

enum class OshiType {
    VTUBER, IDOL, CHARACTER, OTHER
}

data class Oshi(
    val id: Int,
    val name: String,
    val type: OshiType,
    val createdAt: Instant,
    val groupName: String? = null,
    val officialUrl: String? = null,
    val memo: String? = null,
)