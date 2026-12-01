import { Card, CardContent, Typography } from "@mui/material";
import type { OshiEvent } from "../types/oshiEvent";

interface CalendarProps {
    event: OshiEvent;
    oshiName: string;
}

export function Calendar({ event, oshiName }: CalendarProps) {

    const startDate = new Date(event.startAt);
    const formattedStartAt = Number.isNaN(startDate.getTime())
        ? "시작 시각을 확인할 수 없어요."
        : startDate.toLocaleString("ko-KR", {
            dateStyle: "medium",
            timeStyle: "short",
    });

    return (
        <Card sx={{ maxWidth: 345, borderRadius: 2, boxShadow: 3}}>
            <CardContent>
                <Typography variant="h5">
                    {event.title}
                </Typography>
                
                <Typography variant="body2" color="text.secondary">
                    {oshiName}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                    {event.eventType}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                    {formattedStartAt}
                </Typography>
            </CardContent>
        </Card>
    );
}