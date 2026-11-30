import { Link, Route, Routes } from "react-router";
import DashboardPage from "./pages/DashboardPage";
import React, { useState } from "react";
import { OshiCard } from "./components/OshiCard";
import { sampleOshis } from "./data/sampleOshis";
import { filterOshisByType } from "./utils/oshiList";
import type { OshiType, Oshi } from "./types/oshi";
import { sampleEvents } from "./data/sampleEvents";

function App() {
  const [selectedFilter, setSelectedFilter] = useState<"ALL" | OshiType>("ALL");
  const [readOshiList, setReadOshiList] = useState(sampleOshis);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

  const visibleOshis =
    selectedFilter === "ALL"
      ? readOshiList
      : filterOshisByType(readOshiList, selectedFilter);

  const [value, setValue] = useState("");
  const [oshiType, setOshiType] = useState<OshiType>("VTUBER");

  let typeOptions = [
    { value: "VTUBER", label: "VTuber"},
    { value: "IDOL", label: "아이돌"},
    { value: "CHARACTER", label: "캐릭터"},
    { value: "OTHER", label: "기타"}
  ];

  const onChange = (event: React.FormEvent<HTMLInputElement>) => {
    const {currentTarget: { value }} = event;
    setValue(value);
  };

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

    if (editingId !== null) {
      setReadOshiList((prevList) =>
        prevList.map((oshi) =>
          oshi.id === editingId
            ? { ...oshi, name, type: oshiType }
            : oshi
          )
        );
      
        resetOshiForm();
        return;
    }

    const createdAt = new Date().toISOString();

    setReadOshiList((prevList) => {
     const maxId = prevList.reduce((max, oshi) => Math.max(max, oshi.id), 0);

     const newOshi: Oshi = {
      id: maxId + 1,
      name,
      type: oshiType,
      createdAt
     };

     return [...prevList, newOshi];
  });

    setValue(""); // 등록 성공 후 이름 입력란 비우기
    setError(null);
  }

  const handleEditOshi = (oshi: Oshi) => {
    setEditingId(oshi.id);
    setValue(oshi.name);
    setOshiType(oshi.type);
    setError(null);
  };

  const resetOshiForm = () => {
    setEditingId(null);
    setValue("");
    setOshiType("VTUBER");
    setError(null);
  };
  
  const handleDeleteOshi = (id: number) => {
    setReadOshiList((prevList) =>
      prevList.filter((oshi) => oshi.id !== id)
    );
  }

const oshiPage = (
    <>
    <Link to="/">대시보드로 돌아가기</Link>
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
    
    <br></br>
    
    <div>
      <form onSubmit={onSubmit}>
        <input
        type="text"
        onChange={onChange}
        placeholder="입력"
        value={value}
        />

        <select onChange={handleOshiType} value={oshiType}>
          {typeOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <button type="submit">
          {editingId === null ? "등록" : "수정 저장"}
        </button>

        {editingId !== null && (
          <button type="button" onClick={resetOshiForm}>
            수정 취소
          </button>
        )}

        {error && <p role="alert">{error}</p>}
      </form>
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
            events={sampleEvents}
            records={[]} // 샘플 준비될 경우 해당 배열로 바꾸기
        />
      }
    />
    <Route path="/oshis" element={oshiPage} />
    </Routes>
  );
}

export default App;