import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Container,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    FormControl,
    InputLabel,
    NativeSelect,
    OutlinedInput,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import { Link } from "react-router";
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
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [officialUrl, setOfficialUrl] = useState("");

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
        setOfficialUrl(event.contentUrl ?? "");
        setError(null);
        setIsDialogOpen(true);
    };

    const resetEventForm = () => {
        setEditingEventId(null);
        setSelectOshiId("");
        setTitle("");
        setSelectEventType("");
        setStartAt("");
        setOfficialUrl("");
        setError(null);
    };

    const handleOpenDialog = () => {
        resetEventForm();
        setIsDialogOpen(true);
    };

    const handleCloseDialog = () => {
        setIsDialogOpen(false);
        resetEventForm();
    };

    const handleDeleteEvent = (id: OshiEvent["id"]) => {
        onDeleteEvent(id);
        if (editingEventId === id) {
            handleCloseDialog();
        }
    };

    const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault(); // 새로고침 방지

        const trimmedTitle = title.trim();
        const trimmedUrl = officialUrl.trim();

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
            contentUrl: trimmedUrl,
        };

        if (editingEventId === null) {
            onAddEvent({ ...fields, status: "PLANNED"});
        } else {
            onUpdateEvent(editingEventId, fields);
        }

        handleCloseDialog();
    };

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
        <Container component="main" maxWidth="lg" sx={{ pb: 4 }}>
            <Button component={Link} to="/" size="small" sx={{ display: "flex", justifyContent: "left", mb: 2 }}>
                <Box component="span" aria-hidden="true" sx={{ display: "flex", justifyContent: "left", mr: 0.75 }}>◀</Box>
                대시보드로 돌아가기
            </Button>

            <Card component="section" variant="outlined" sx={{ borderRadius: 3 }}>
                <Stack
                    direction="row"
                    sx={{
                        alignItems: "center",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: 1,
                        px: 2,
                        py: 1.5,
                    }}
                >
                    <Typography component="h1" variant="h6">일정 목록</Typography>
                    <Button type="button" variant="contained" onClick={handleOpenDialog}>
                        일정 등록
                    </Button>
                </Stack>
                <Divider />

                <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                    {events.length === 0 ? (
                        <Typography color="text.secondary">등록된 일정이 없어요.</Typography>
                    ) : (
                        <Stack spacing={3} divider={<Divider />}>
                            {Array.from(bundledSortedEvents).map(([dateKey, eventsOnDate]) => (
                                <Box component="section" key={dateKey}>
                                    <Typography
                                        component="h2"
                                        variant="h4"
                                        sx={{
                                            pl: 1.5,
                                            mb: 2,
                                            borderLeft: "4px solid",
                                            borderColor: "text.primary",
                                            display: "flex",
                                            justifyContent: "left",
                                            fontWeight: 700,
                                            fontSize: { xs: "1.5rem", sm: "2rem" },
                                        }}
                                    >
                                        {dateKey || "날짜 확인 필요"}
                                    </Typography>

                                    <Box
                                        sx={{
                                            display: "grid",
                                            gridTemplateColumns: {
                                                xs: "minmax(0, 1fr)",
                                                sm: "repeat(2, minmax(0, 1fr))",
                                                md: "repeat(3, minmax(0, 1fr))",
                                            },
                                            gap: 2,
                                        }}
                                    >
                                        {eventsOnDate.map((event) => {
                                            const findOshi = oshis.find((oshi) => oshi.id === event.oshiId);
                                            const findOshiName = findOshi?.name ?? "연결된 최애 없음";

                                            return (
                                                <Calendar
                                                    key={event.id}
                                                    event={event}
                                                    oshiName={findOshiName}
                                                    oshiType={findOshi?.type}
                                                    onEdit={() => handleEditEvent(event)}
                                                    onDelete={() => handleDeleteEvent(event.id)}
                                                />
                                            );
                                        })}
                                    </Box>
                                </Box>
                            ))}
                        </Stack>
                    )}
                </CardContent>
            </Card>

            <Dialog open={isDialogOpen} onClose={handleCloseDialog} fullWidth maxWidth="sm">
                <form onSubmit={onSubmit}>
                    <DialogTitle>{editingEventId === null ? "일정 등록" : "일정 수정"}</DialogTitle>

                    <DialogContent>
                        <Stack spacing={2} sx={{ pt: 1 }}>
                            {hasNoOshis && (
                                <Alert severity="info">최애를 먼저 등록해 주세요.</Alert>
                            )}
                            {error && <Alert severity="error">{error}</Alert>}

                            <FormControl fullWidth>
                                <InputLabel htmlFor="event-oshi" shrink>최애</InputLabel>
                                <NativeSelect
                                    input={<OutlinedInput label="최애" notched />}
                                    inputProps={{ id: "event-oshi" }}
                                    value={selectOshiId}
                                    onChange={handleSelectOshiId}
                                >
                                    <option value="">최애를 선택해 주세요.</option>
                                    {oshiOptions.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </NativeSelect>
                            </FormControl>

                            <TextField
                                id="event-title"
                                name="title"
                                label="일정 제목"
                                value={title}
                                onChange={(event) => setTitle(event.currentTarget.value)}
                                fullWidth
                            />

                            <FormControl fullWidth>
                                <InputLabel htmlFor="event-type" shrink>일정 유형</InputLabel>
                                <NativeSelect
                                    input={<OutlinedInput label="일정 유형" notched />}
                                    inputProps={{ id: "event-type" }}
                                    value={selectEventType}
                                    onChange={handleSelectEventType}
                                >
                                    <option value="">일정 유형을 선택해 주세요.</option>
                                    {eventOptions.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </NativeSelect>
                            </FormControl>

                            <TextField
                                label="공식 URL"
                                type="url"
                                placeholder="https://example.com"
                                value={officialUrl}
                                onChange={(event) => setOfficialUrl(event.target.value)}
                                fullWidth
                                margin="normal"
                            />

                            <TextField
                                id="event-start-at"
                                name="startAt"
                                label="시작 날짜와 시간"
                                type="datetime-local"
                                value={startAt}
                                onChange={(event) => setStartAt(event.currentTarget.value)}
                                slotProps={{ inputLabel: { shrink: true } }}
                                fullWidth
                            />
                        </Stack>
                    </DialogContent>

                    <DialogActions>
                        <Button type="button" onClick={handleCloseDialog}>취소</Button>
                        <Button type="submit" variant="contained" disabled={hasNoOshis}>
                            {editingEventId === null ? "등록" : "수정 저장"}
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>
        </Container>
    );
}
