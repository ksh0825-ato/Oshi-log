import { Box, Container, Typography } from "@mui/material";
import type { EventFields, OshiEvent } from "../types/oshiEvent";
import type { Oshi } from "../types/oshi";
import { Calendar } from "../components/Calendar";
import { useState } from "react";

type CalendarProps = {
  oshis: Oshi[];
  events: OshiEvent[];
  onAddEvent: (draft: Omit<OshiEvent, "id">) => void;
  onDeleteEvent: (id: OshiEvent["id"]) => void;
  onUpdateEvent: (id: OshiEvent["id"], changes: EventFields) => void;
};

function toDateTimeLocal(value: string): string {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";

    const pad = (number: number) => String(number).padStart(2, "0");

    const day = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
    const time = `${pad(date.getHours())}:${pad(date.getMinutes())}`;

    return `${day}T${time}`;
}

export default function CalendarPage({ oshis, events, onAddEvent, onDeleteEvent, onUpdateEvent }: CalendarProps) {

    const [selectOshiId, setSelectOshiId] = useState("");
    const [selectEventType, setSelectEventType] = useState("");
    const [title, setTitle] = useState("");
    const [startAt, setStartAt] = useState("");
    const [error, setError] = useState<string | null>(null);

    const hasNoOshis = oshis.length === 0;

    const handleSelectOshiId = (event: React.FormEvent<HTMLSelectElement>) => {
        setSelectOshiId(event.currentTarget.value);
    };

    const handleSelectEventType = (event: React.FormEvent<HTMLSelectElement>) => {
        setSelectEventType(event.currentTarget.value);
    };

    const [editingEventId, setEditingEventId] =
        useState<OshiEvent["id"] | null>(null);

    const handleEditEvent = (event: OshiEvent) => {
        setEditingEventId(event.id);
        setSelectOshiId(String(event.oshiId));
        setTitle(event.title);
        setSelectEventType(event.eventType);
        setStartAt(toDateTimeLocal(event.startAt));
        setError(null);
    }

    const resetEventForm = () => {
        setEditingEventId(null);
        setSelectOshiId("");
        setTitle("");
        setSelectEventType("");
        setStartAt("");
        setError(null);
    };

    const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault(); // 새로고침 방지

        const trimmedTitle = title.trim();

        if ( trimmedTitle === "" ) {
        setError("제목을 입력해 주세요.");
        return;
        }

        if ( trimmedTitle.length > 100 ) {
        setError("제목은 100자 이내로 입력해 주세요.");
        return;
        }

        const oshiId = Number(selectOshiId);

        if (selectOshiId === "" || !oshis.some((oshi) => oshi.id === oshiId)){
            setError("최애를 선택해 주세요.");
            return;
        }

        const selectedOption = eventOptions.find(
            (option) => option.value === selectEventType
        );

        if(!selectedOption) {
            setError("일정 유형을 선택해 주세요.");
            return;
        }

        if(startAt === "") {
            setError("시작 날짜와 시간을 입력해 주세요.");
            return;
        }

        const editedEvent = events.find((item) => item.id === editingEventId);
        const parsedStartAt = new Date(startAt);

        if (Number.isNaN(parsedStartAt.getTime())) {
            setError("올바른 시작 날짜와 시간을 입력해 주세요.");
            return;
        }

        const savedStartAt =
            editedEvent && startAt === toDateTimeLocal(editedEvent.startAt)
                ? editedEvent.startAt
                : parsedStartAt.toISOString();

        const fields: EventFields = {
            oshiId,
            title: trimmedTitle,
            eventType: selectedOption.value,
            startAt: savedStartAt,
        };

        if (editingEventId === null) {
            onAddEvent({ ...fields, status: "PLANNED"});
        } else {
            onUpdateEvent(editingEventId, fields);
        }

        resetEventForm();
    
    }

    const oshiOptions =
        oshis.map((oshi) => (
            { value: oshi.id, label: oshi.name}
        ));

    const eventOptions : { value: OshiEvent["eventType"]; label: string }[] = [
        { value: "STREAM", label: "방송" },
        { value: "LIVE", label: "라이브" },
        { value: "GOODS", label: "굿즈" },
        { value: "RELEASE", label: "릴리즈" },
        { value: "ANNIVERSARY", label: "기념일" },
        { value: "OTHER", label: "기타" },
    ]

    const sortedEvents = [...events].sort(
        (a, b) => Date.parse(a.startAt) - Date.parse(b.startAt)
    );

    const bundledSortedEvents = new Map<string, OshiEvent[]>();

    for (const event of sortedEvents) {
        const localStartAt = toDateTimeLocal(event.startAt);
        const dateKey = localStartAt.slice(0, 10);
        const eventsOnDate = bundledSortedEvents.get(dateKey);

        if (eventsOnDate === undefined) {
            bundledSortedEvents.set(dateKey, [event]);
        } else {
            eventsOnDate.push(event);
        }
    }

    return (
        <Container>
            <Typography component="h1" variant="h4">
                일정 목록
            </Typography>

            <Typography color="text.secondary">
                최애: 총 {oshis.length}명
                일정: 총 {events.length}건
            </Typography>

            <br></br>

            <Box>
                <form onSubmit={onSubmit}>
                    {error && <p role="alert">{error}</p>}
                    <select value={selectOshiId} onChange={handleSelectOshiId}>
                        <option value="">{"최애를 선택해 주세요."}</option>
                        {oshiOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <label htmlFor="event-title">일정 제목</label>
                    <input
                        id="event-title"
                        type="text"
                        name="title"
                        placeholder="일정 제목을 입력하세요"
                        value={title}
                        onChange={(event) => setTitle(event.currentTarget.value)}
                    />
                    <label htmlFor="event-oshi">최애</label>
                    <select id="event-oshi" value={selectEventType} onChange={handleSelectEventType}>
                        <option value="">{"일정 유형을 선택해 주세요."}</option>
                        {eventOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <label htmlFor="event-start-at">시작 날짜와 시간</label>
                    <input
                        id="event-start-at"
                        type="datetime-local"
                        name="startAt"
                        value={startAt}
                        onChange={(event) => setStartAt(event.currentTarget.value)}
                    />

                    {hasNoOshis && <p>최애를 먼저 등록해 주세요.</p>}

                    <button type="submit" disabled={hasNoOshis}>
                        {editingEventId === null ? "등록" : "수정 저장"}
                    </button>

                    {editingEventId !== null && (
                        <button type="button" onClick={resetEventForm}>
                            수정 취소
                        </button>
                    )}
                </form>

                {events.length === 0 && (
                    <Typography>등록된 일정이 없어요.</Typography>
                )}

                {Array.from(bundledSortedEvents).map(([dateKey, eventsOnDate]) => (
                    <Box key={dateKey}>
                        <Typography component="h2">{dateKey || "날짜 확인 필요"}</Typography>
                        
                        {eventsOnDate.map((event) => {                            
                            const findOshi = oshis.find((oshi) => oshi.id === event.oshiId);
                            const findOshiName = findOshi?.name ?? "연결된 최애 없음";

                            return(
                                <Box key={event.id}>
                                    <Calendar event={event} oshiName={findOshiName} />

                                    <button type="button" onClick={() => handleEditEvent(event)}>
                                        수정
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            onDeleteEvent(event.id);
                                            if (editingEventId === event.id) {
                                                resetEventForm();
                                        }
                                    }}
                                    >
                                        삭제
                                    </button>
                                </Box>
                            )
                        })}
                    </Box>
                ))}
        </Box>
    </Container>
    );
}