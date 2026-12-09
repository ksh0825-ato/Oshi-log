class Greeter {
    fun sayHello(name: String): String {
        return "안녕하세요, ${name} 님!"
    }
}

data class Oshi(
    val name: String,
    val id: Int
)

fun main() {
    val greet = Greeter()
    val original = Oshi(name = "히토리 시즈카", id = 1)

    println(greet.sayHello(original.name))

    val renamed = original.copy(name = "무라사메 유이나")

    println(original)
    println(renamed)
    println(greet.sayHello(renamed.name))
}