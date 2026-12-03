import { Link, Route, Routes } from "react-router";
import DashboardPage from "./pages/DashboardPage";
import React, { useState, useRef } from "react";
import { OshiCard } from "./components/OshiCard";
import { sampleOshis } from "./data/sampleOshis";
import { filterOshisByType } from "./utils/oshiList";
import type { OshiType, Oshi } from "./types/oshi";
import { sampleEvents } from "./data/sampleEvents";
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
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import CalendarPage from "./pages/CalendarPage";
import type { EventFields, OshiEvent } from "./types/oshiEvent";
import AppHeader from "./components/AppHeader";

function App() {
  const [selectedFilter, setSelectedFilter] = useState<"ALL" | OshiType>("ALL");
  const [readOshiList, setReadOshiList] = useState(sampleOshis);
  const [eventList, setEventList] = useState(sampleEvents);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const [groupName, setGroupName] = useState("");
  const [officialUrl, setOfficialUrl] = useState("");
  const [memo, setMemo] = useState("");

  const nextOshiId = useRef(
    Math.max(
      0,
      ...sampleOshis.map((oshi) => oshi.id),
      ...sampleEvents.map((event) => event.oshiId)
    ) + 1
  );

  const handleOpenDialog = () => {
    resetOshiForm();
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    resetOshiForm();
  };

  const visibleOshis =
    selectedFilter === "ALL"
      ? readOshiList
      : filterOshisByType(readOshiList, selectedFilter);

  const [value, setValue] = useState("");
  const [oshiType, setOshiType] = useState<OshiType>("VTUBER");

  const typeOptions: { value: OshiType; label: string }[] = [
    { value: "VTUBER", label: "VTuber"},
    { value: "IDOL", label: "아이돌"},
    { value: "CHARACTER", label: "캐릭터"},
    { value: "OTHER", label: "기타"}
  ];

  const handleOshiType = (event: React.FormEvent<HTMLSelectElement>) => {
    setOshiType(event.currentTarget.value as OshiType);
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // 새로고침 방지

    const name = value.trim();

    if ( name === "" ) {
      setError("이름을 입력해 주세요.");
      return;
    }

    if ( name.length > 100 ) {
      setError("이름은 100자 이내로 입력해 주세요.");
      return;
    }

    const trimmedGroupName = groupName.trim();
    const trimmedUrl = officialUrl.trim();
    const trimmedMemo = memo.trim();

    const fields = {
      name,
      type: oshiType,
      ...(trimmedGroupName && { groupName: trimmedGroupName }),
      ...(trimmedUrl && { officialUrl: trimmedUrl }),
      ...(trimmedMemo && { memo: trimmedMemo }),
    };

    const newOshi: Oshi = {
      id: nextOshiId.current,
      createdAt: new Date().toISOString(),
      ...fields,
    };

    if (editingId !== null) {
      setReadOshiList((prevList) =>
        prevList.map((oshi) =>
          oshi.id === editingId
            ? { id: oshi.id, createdAt: oshi.createdAt, ...fields }
            : oshi
          )
        );
      
        handleCloseDialog();
        return;
    }

    nextOshiId.current += 1;

    setReadOshiList((prevList) => [...prevList, newOshi]);

    handleCloseDialog();
  }

  const handleEditOshi = (oshi: Oshi) => {
    setEditingId(oshi.id);
    setValue(oshi.name);
    setOshiType(oshi.type);
    setError(null);
    setIsDialogOpen(true);
    setGroupName(oshi.groupName ?? "");
    setOfficialUrl(oshi.officialUrl ?? "");
    setMemo(oshi.memo ?? "");
  };

  const resetOshiForm = () => {
    setEditingId(null);
    setValue("");
    setOshiType("VTUBER");
    setGroupName("");
    setOfficialUrl("");
    setMemo("");
    setError(null);
  };
  
  const handleDeleteOshi = (id: number) => {
    const hasLinkedEvents = eventList.some((event) => event.oshiId === id);

    if (hasLinkedEvents) {
      setDeleteError("연결된 일정이 있어 이 최애를 삭제할 수 없어요.");
      return;
    }

    setReadOshiList((prevList) => prevList.filter((oshi) => oshi.id !== id));
    setDeleteError(null);
  };

  const handleAddEvent = (draft: Omit<OshiEvent, "id">) => {
    setEventList((prevList) => {
      const maxId = prevList.reduce((max, event) => Math.max(max, event.id), 0);
      return [...prevList, { ...draft, id: maxId + 1}];
    })
  }

  const handleDeleteEvent = (id: OshiEvent["id"]) => {
    setEventList((prevList) =>
      prevList.filter((event) => event.id !== id)
    );
  };

  const handleUpdateEvent = (id: OshiEvent["id"], changes: EventFields) => {
    setEventList((prevList) =>
      prevList.map((event) =>
        event.id === id ? { ...event, ...changes } : event
      )
    );
  };

  const oshiPage = (
    <Container component="main" maxWidth="lg" sx={{ pb: 4 }}>
      <Button component={Link} to="/" size="small" sx={{ display: "flex", justifyContent: "left", mb: 2 }}>
        ◀ 대시보드로 돌아가기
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
          <Typography component="h1" variant="h6">최애 목록</Typography>
          <Button type="button" variant="contained" onClick={handleOpenDialog}>
            최애 등록
          </Button>
        </Stack>
        <Divider />

        <CardContent>
          <Box
            role="group"
            aria-label="최애 유형 필터"
            sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1 }}
          >
            <Typography component="span" variant="body2" color="text.secondary">
              필터
            </Typography>
            {([{ value: "ALL", label: "전체" }, ...typeOptions] as const).map((option) => (
              <Button
                key={option.value}
                type="button"
                size="small"
                variant={selectedFilter === option.value ? "outlined" : "text"}
                aria-pressed={selectedFilter === option.value}
                onClick={() => setSelectedFilter(option.value)}
                sx={{ textTransform: "none" }}
              >
                {option.label}
              </Button>
            ))}
          </Box>

          {deleteError && <Alert severity="error" sx={{ mt: 2 }}>{deleteError}</Alert>}

          <Box
            className="cardComponent"
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                sm: "repeat(2, minmax(0, 1fr))",
                md: "repeat(3, minmax(0, 1fr))",
              },
              gap: 2,
              mt: 2,
            }}
          >
            {readOshiList.length === 0 ? (
              <Typography color="text.secondary" sx={{ gridColumn: "1 / -1" }}>
                등록된 최애가 없어요. 첫 최애를 등록해 보세요.
              </Typography>
            ) : visibleOshis.length === 0 ? (
              <Typography color="text.secondary" sx={{ gridColumn: "1 / -1" }}>
                선택한 유형에 해당하는 최애가 없어요.
              </Typography>
            ) : (
              visibleOshis.map((oshi) => (
                <OshiCard
                  key={oshi.id}
                  id={oshi.id}
                  oshi={oshi}
                  onDelete={handleDeleteOshi}
                  onEdit={handleEditOshi}
                />
              ))
            )}
          </Box>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onClose={handleCloseDialog}>
        <form onSubmit={onSubmit}>
          <DialogTitle>
            {editingId === null ? "최애 등록" : "최애 수정"}
          </DialogTitle>

          <DialogContent>
            <TextField
              label="이름"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              error={error !== null}
              helperText={error}
              fullWidth
            />

            <label>
              유형
              <select value={oshiType} onChange={handleOshiType}>
                {typeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <TextField
            label="그룹명"
            value={groupName}
            onChange={(event) => setGroupName(event.target.value)}
            fullWidth
            margin="normal"
          />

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
            label="메모"
            value={memo}
            onChange={(event) => setMemo(event.target.value)}
            multiline
            minRows={3}
            fullWidth
            margin="normal"
          />
          </DialogContent>

          <DialogActions>
            <Button type="button" onClick={handleCloseDialog}>
              취소
            </Button>
            <Button type="submit" variant="contained">
              저장
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );

  return (
    <>
      <AppHeader />
      <Routes>
        <Route
          path="/"
          element={
            <DashboardPage
              oshis={readOshiList}
              events={eventList}
              records={[]} // 샘플 준비될 경우 해당 배열로 바꾸기
          />
        }
      />
      <Route path="/oshis" element={oshiPage} />
      <Route
        path="/calendar"
        element={
          <CalendarPage
            oshis={readOshiList}
            events={eventList}
            onAddEvent={handleAddEvent}
            onDeleteEvent={handleDeleteEvent}
            onUpdateEvent={handleUpdateEvent}
          />
        }
        />
      </Routes>
    </>
  );
}

export default App;