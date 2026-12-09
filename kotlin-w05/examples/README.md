# Oshi Log W05 Kotlin 기초 예제

최애와 활동 일정을 소재로 Kotlin/JVM의 기본 문법을 익히는 콘솔 예제 9개입니다. 예제는 변수와 조건문에서 시작해 컬렉션의 필터·정렬, enum과 예외 처리까지 이어집니다.

## 실행 방법

Windows의 VS Code에서 PowerShell 터미널을 열고 `kotlin-w05` 폴더로 이동합니다. `java -version`과 `kotlinc -version`으로 Java와 Kotlin 컴파일러를 확인한 뒤, 실행할 예제 파일 하나를 지정합니다.

```powershell
cd C:\dev\Oshi-log\kotlin-w05
$exampleJar = Join-Path $env:TEMP "oshi-kotlin-example.jar"
kotlinc .\examples\01-Variables.kt -include-runtime -d $exampleJar
if ($LASTEXITCODE -eq 0) {
    java -jar $exampleJar
}
```

다른 예제를 실행할 때는 `01-Variables.kt`를 해당 파일명으로 바꿉니다. 각 파일에는 독립적인 `main()`이 있고, 일부 파일은 같은 이름의 예제 타입을 정의하므로 **한 번에 한 파일씩** 컴파일합니다. JAR는 임시 폴더에 생성됩니다. 컴파일에 성공했을 때만 실행하면 이전에 생성된 JAR의 출력과 혼동하지 않습니다.

## 예제별 학습 내용과 예상 출력

### 01. 변수와 기본 자료형 (`01-Variables.kt`)

`val`로 최애 이름을 저장하고, `var`로 기록 수를 1에서 2로 바꿉니다. `String`과 `Int`를 명시하고 문자열 템플릿으로 두 값을 출력합니다.

```text
히토리 시즈카의 기록 수 = 2
```

### 02. 조건문 (`02-Conditions.kt`)

`if`에서 `events.isEmpty()`로 일정 목록이 비어 있는지 확인합니다. 목록에 일정이 있으면 `first()`로 첫 유형을 꺼내고, `when`을 사용하는 `eventTypeLabel()`에서 표시 문구를 반환합니다.

```text
일정 있음
라이브
```

`events`를 `emptyList<ExampleEventType>()`로 바꿔 실행하면 `일정 없음`만 출력됩니다.

### 03. 반복문 (`03-Loops.kt`)

`copy()`로 이름을 바꾼 객체 두 개와 원본을 목록에 담습니다. `for (currentOshi in oshis)`로 목록을 순회하면서 각 객체의 `name`을 읽습니다.

```text
무라사메 유이나
아사조라 이로하
히토리 시즈카
```

### 04. 함수와 기본 인자 (`04-Functions.kt`)

`greet()`에 기본 인자 `"무명"`을 설정합니다. 첫 호출에서는 기본값을 사용하고, 두 번째 호출에서는 이름 있는 인자 `oshiName`으로 최애 이름을 전달합니다.

```text
무명 님, 환영합니다!
히토리 시즈카 님, 환영합니다!
```

### 05. Null Safety (`05-NullSafety.kt`)

`groupName`을 `String? = null`로 선언합니다. `?`는 `null`을 허용하고, `= null`은 생성할 때 인자를 생략할 수 있게 합니다. `?:`는 그룹명이 `null`일 때 대체 문구를 선택합니다.

```text
무라사메 유이나 | 히토시즈쿠
아사조라 이로하 | 그룹 정보 없음
히토리 시즈카 | 그룹 정보 없음
```

### 06. 일반 클래스와 데이터 클래스 (`06-Classes.kt`)

일반 클래스 `Greeter`의 메서드로 인사말을 만들고, 데이터 클래스 `Oshi`의 `copy()`로 이름을 바꾼 객체를 만듭니다. 두 객체를 출력해 원본에는 기존 이름이 유지되고 새 객체에도 ID `1`이 들어 있는지 확인합니다.

```text
안녕하세요, 히토리 시즈카 님!
Oshi(name=히토리 시즈카, id=1)
Oshi(name=무라사메 유이나, id=1)
안녕하세요, 무라사메 유이나 님!
```

### 07. List와 Map (`07-Collections.kt`)

`List`의 `first()`와 인덱스 `[1]`로 첫 번째와 두 번째 일정을 꺼냅니다. `Map`에서는 ID `1`과 `2`를 키로 사용해 각각의 최애 이름을 조회합니다.

```text
첫 번째 일정 = 시즈카 음주 잡담 방송 | ID 1 = 히토리 시즈카
두 번째 일정 = 히토시즈쿠 4th 라이브 | ID 2 = 무라사메 유이나
```

### 08. 필터와 정렬 (`08-FilterSort.kt`)

1. `main()`이 10시 `MISSED`, 20시 `PLANNED`, 15시 `PLANNED` 순서로 샘플 목록을 만듭니다.
2. `filterEventsByStatus()`가 `filter`로 예정 일정만 골라 20시와 15시 일정을 남깁니다.
3. `sortEventsByStartAt()`이 `sortedBy`로 `Instant` 타입의 `startAt`을 비교해 15시와 20시 순서로 정렬합니다.
4. `main()`이 정렬된 시각과 제목을 한 줄씩 출력합니다. 시각의 `Z`는 UTC를 나타냅니다. 필터 결과가 비어 있으면 `조건에 맞는 일정이 없어요.`를 출력합니다.

```text
2026-12-05T15:00:00Z | 이로하 생일(15시)
2026-12-05T20:00:00Z | 히토시즈쿠 4th 라이브(20시)
```

### 09. Enum과 예외 처리 (`09-EnumExceptions.kt`)

`EventStatus.valueOf()`로 입력 문자열을 enum 값으로 변환합니다. `PLANNED`는 변환한 뒤 `statusLabel()`로 표시 문구를 얻습니다. `MISS`는 enum에 정의되어 있지 않아 `IllegalArgumentException`을 발생시키고, `catch`가 안내 문구를 출력합니다. 반복문 안에서 입력값마다 처리하므로 한 번의 변환 실패가 다른 입력의 처리를 중단시키지 않습니다.

```text
PLANNED -> 예정
MISS -> 알 수 없는 상태입니다.
```

## Java와 비교하며 익힌 점

| Kotlin 예제 | Java와 비교 |
| --- | --- |
| `val`, `var` | `val` 지역 변수는 Java의 `final` 지역 변수처럼 재할당할 수 없습니다. `var`는 재할당할 수 있습니다. |
| `when` | Java의 `switch` 표현식처럼 값을 반환할 수 있습니다. 이 예제는 enum의 모든 항목에 대응하는 분기를 둡니다. |
| `for (item in items)` | Java의 `for (Type item : items)`와 같은 순회 방식입니다. Kotlin에서는 목록 요소의 타입이 추론됩니다. |
| 기본 인자와 이름 있는 인자 | Kotlin에서는 함수 선언에서 기본값을 지정하고, 호출할 때 `oshiName = "히토리 시즈카"`로 전달할 수 있습니다. Java에서 인자 생략을 지원하려면 메서드 오버로딩을 사용할 수 있습니다. |
| `String?`와 `?:` | Kotlin은 타입에 `?`로 null 허용 여부를 표시합니다. `?:`로 null일 때 사용할 기본값을 지정합니다. |
| `data class` | 생성자 프로퍼티에 대한 `toString()`, `equals()`, `hashCode()`, `copy()` 등을 자동으로 제공합니다. Java 일반 클래스에서 같은 동작이 필요하면 관련 메서드를 직접 구현하거나 생성 도구를 사용합니다. |
| 컬렉션 생성·조회·정렬 | Kotlin에서는 `listOf()`, `mapOf()`, `map[key]`, `filter`, `sortedBy`를 사용했습니다. Java에서는 `List.of()`, `Map.of()`, `map.get(key)`, `Stream.filter()`와 `Stream.sorted()`로 같은 흐름을 표현할 수 있습니다. |
| enum과 예외 | 두 언어 모두 `valueOf()`로 이름을 변환할 수 있고 등록되지 않은 이름은 예외를 발생시킵니다. Kotlin의 `catch`는 `catch (e: IllegalArgumentException)`처럼 변수 이름을 앞에 씁니다. |

## 실습 중 해결한 오류

- **02번에서 `unresolved reference` 발생**. 한 파일만 컴파일할 때 기존 프로젝트의 `OshiEvent` 등을 참조할 수 없어, 예제 파일 안에 `ExampleEventType`을 선언했습니다. 일정 유무는 `events.isEmpty()`로 확인했습니다.
- **03번에서 데이터 클래스 선언과 이름 출력 오류 발생**. `name`과 `memo`를 주 생성자의 `()`에 선언하고, 반복문에서는 `currentOshi.name`으로 현재 객체의 프로퍼티를 읽도록 수정했습니다.
- **09번에서 enum 값을 전달하는 부분과 예외 처리 점검**. `statusLabel()`에 타입 이름 `EventStatus` 대신 `valueOf()`로 얻은 상태값을 전달했습니다. 변환과 예외 처리를 반복문 안에 두어 `PLANNED`의 정상 출력과 `MISS`의 안내 메시지를 모두 확인할 수 있게 했습니다.
