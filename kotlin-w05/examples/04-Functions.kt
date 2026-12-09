fun greet(oshiName: String = "무명") {
    println("$oshiName 님, 환영합니다!")
}

fun main() {
    greet()
    greet(oshiName = "히토리 시즈카")
}