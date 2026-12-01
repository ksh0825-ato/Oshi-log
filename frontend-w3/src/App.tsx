import { Link, Route, Routes } from "react-router";
import DashboardPage from "./pages/DashboardPage";
import React, { useState, useRef } from "react";
import { OshiCard } from "./components/OshiCard";
import { sampleOshis } from "./data/sampleOshis";
import { filterOshisByType } from "./utils/oshiList";
import type { OshiType, Oshi } from "./types/oshi";
import { sampleEvents } from "./data/sampleEvents";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from "@mui/material";
import CalendarPage from "./pages/CalendarPage";
import type { EventFields, OshiEvent } from "./types/oshiEvent";

function App() {
  const [selectedFilter, setSelectedFilter] = useState<"ALL" | OshiType>("ALL");
  const [readOshiList, setReadOshiList] = useState(sampleOshis);
  const [eventList, setEventList] = useState(sampleEvents);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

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

  const typeOptions = [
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

    if (editingId !== null) {
      setReadOshiList((prevList) =>
        prevList.map((oshi) =>
          oshi.id === editingId
            ? { ...oshi, name, type: oshiType }
            : oshi
          )
        );
      
        handleCloseDialog();
        return;
    }

    const newOshi: Oshi = {
      id: nextOshiId.current,
      name,
      type: oshiType,
      createdAt: new Date().toISOString(),
    };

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
  };

  const resetOshiForm = () => {
    setEditingId(null);
    setValue("");
    setOshiType("VTUBER");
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
    <>
    <Link to="/">대시보드로 돌아가기</Link>
    <br></br>

    <Button variant="contained" onClick={handleOpenDialog}>
      최애 등록
    </Button>

    {deleteError && <p role="alert">{deleteError}</p>}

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
    
    <div className="cardComponent">
        {readOshiList.length === 0 ? (
          <p>등록된 최애가 없어요. 첫 최애를 등록해 보세요.</p>
        ) : visibleOshis.length === 0 ? (
          <p>선택한 유형에 해당하는 최애가 없어요.</p>
        ) : (
          visibleOshis.map((oshi) => (
            <OshiCard
              key={oshi.id}
              id = {oshi.id}
              oshi={oshi}
              onDelete={handleDeleteOshi}
              onEdit={handleEditOshi}
            />
          ))
        )}
      <br></br>
      
      <button onClick={() => setSelectedFilter("ALL")}>전체</button>
      <button onClick={() => setSelectedFilter("VTUBER")}>VTuber</button>
      <button onClick={() => setSelectedFilter("IDOL")}>아이돌</button>
      <button onClick={() => setSelectedFilter("CHARACTER")}>캐릭터</button>
      <button onClick={() => setSelectedFilter("OTHER")}>기타</button>
    </div>

    </>
  );

  return (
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
  );
}

export default App;