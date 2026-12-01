import { useState } from "react";
import type { ReactNode } from "react";
import {
  Box, Button, Card, CardContent, Chip, Container,
  Divider, IconButton, Stack, Typography,
} from "@mui/material";
import { Link } from "react-router";

import type { Oshi, OshiType } from "../types/oshi";
import type { OshiEvent } from "../types/oshiEvent";
import type { WatchRecord } from "../types/watchRecord";

type DashboardProps = {
  oshis: Oshi[];
  events: OshiEvent[];
  records: WatchRecord[];
};

const oshiIcons: Record<OshiType, string> = {
  VTUBER: "🖥️",
  IDOL: "🎤",
  CHARACTER: "🖼️",
  OTHER: "➕",
};

const dateTime = new Intl.DateTimeFormat("ko-KR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "Asia/Seoul",
});

function formatDateTime(value: string) {
  return dateTime.format(new Date(value));
}

function Panel({ title, action, children, maxHeight = 340 }: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  maxHeight?: number;
}) {
  return (
    <Card component="section" variant="outlined" sx={{ borderRadius: 3 }}>
      <Stack
        direction="row"
        sx={{
            alignItems: "center",
            justifyContent: "space-between",
            px: 2,
            py: 1.5,
        }}
      >
        <Typography component="h2" variant="h6">{title}</Typography>
        {action}
      </Stack>
      <Divider />
      <CardContent sx={{ maxHeight, overflowY: "auto" }}>
        {children}
      </CardContent>
    </Card>
  );
}

export default function DashboardPage({ oshis, events, records }: DashboardProps) {
  const [showLegend, setShowLegend] = useState(false);
  const [now] = useState(() => Date.now());

  const upcomingEvents = events
    .filter((event) =>
      event.status === "PLANNED" && Date.parse(event.startAt) >= now
    )
    .sort((a, b) => Date.parse(a.startAt) - Date.parse(b.startAt));

  const recentRecords = [...records].sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
  );

  return (
    <Container component="main" maxWidth="lg" sx={{ py: 4 }}>
      <Stack
        direction="row"
        sx={{ alignItems: "center", gap: 1, flexWrap: "warp"}}
      >
        <Typography component="h1" variant="h4" sx={{ fontWeight: 700 }}>
          Oshi Log
        </Typography>

        <Box component="nav" aria-label="주 메뉴"
          sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}
        >
          <Button component={Link} to="/oshis">최애 목록</Button>
          <Button disabled>최애 상세</Button>
          <Button component={Link} to="/calendar">일정 캘린더</Button>
          <Button disabled>일정 상세</Button>
          <Button component={Link} to="/records">감상 기록 목록</Button>
        </Box>
      </Stack>

      <Box sx={{
        display: "grid",
        gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 2fr) minmax(0, 1fr)" },
        gap: 3,
        alignItems: "start",
      }}>
        <Stack spacing={3}>
          <Panel
            title={`최애 목록 (총 ${oshis.length}명)`}
            maxHeight={180}
            action={
              <IconButton
                size="small"
                aria-label="최애 유형 아이콘 설명"
                aria-expanded={showLegend}
                onClick={() => setShowLegend((prev) => !prev)}
              >
                ?
              </IconButton>
            }
          >
            {showLegend && (
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                🖥️ VTuber · 🖼️ 캐릭터 · 🎤 아이돌 · ➕ 기타
              </Typography>
            )}

            {oshis.length === 0 ? (
              <Typography color="text.secondary">등록된 최애가 없어요.</Typography>
            ) : (
              <Box sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
                gap: 1,
              }}>
                {oshis.map((oshi) => (
                  <Typography key={oshi.id} sx={{ overflowWrap: "anywhere" }}>
                    <span role="img" aria-label={oshi.type}>{oshiIcons[oshi.type]}</span>
                    {" "}{oshi.name}
                  </Typography>
                ))}
              </Box>
            )}
          </Panel>

          <Panel title="예정 일정">
            {upcomingEvents.length === 0 ? (
              <Typography color="text.secondary">예정된 일정이 없어요.</Typography>
            ) : (
              <Stack spacing={2} divider={<Divider />}>
                {upcomingEvents.map((event) => (
                  <Box key={event.id} sx={{
                    display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1.5,
                  }}>
                    <Chip label={event.eventType} size="small" color="primary" variant="outlined" />
                    <Box sx={{ flex: "1 1 180px", overflowWrap: "anywhere" }}>
                      <Typography sx={{ fontWeight: 600 }}>{event.title}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {formatDateTime(event.startAt)}
                        {event.endAt && ` ~ ${formatDateTime(event.endAt)}`}
                      </Typography>
                    </Box>
                    <Chip label={event.status} size="small" color="secondary" />
                  </Box>
                ))}
              </Stack>
            )}
          </Panel>
        </Stack>

        <Panel title="최근 감상" maxHeight={490}>
          {recentRecords.length === 0 ? (
            <Typography color="text.secondary">아직 감상 기록이 없어요.</Typography>
          ) : (
            <Stack spacing={2} divider={<Divider />}>
              {recentRecords.map((record) => {
                const event = events.find((item) => item.id === record.eventId);

                return (
                  <Box component="article" key={record.id}>
                    <Stack
                        component="header"
                        direction={{ xs: "column", md: "row" }}
                        spacing={2}
                        sx={{ justifyContent: "space-between", mb: 3 }}
                    >
                      {event && <Chip label={event.eventType} size="small" />}
                      <Typography component="h3" sx={{ fontWeight: 600 }}>
                        {event?.title ?? "연결된 일정 없음"}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                      {formatDateTime(record.createdAt)}
                    </Typography>
                    <Typography sx={{ mt: 1, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
                      {record.content}
                    </Typography>
                  </Box>
                );
              })}
            </Stack>
          )}
        </Panel>
      </Box>
    </Container>
  );
}