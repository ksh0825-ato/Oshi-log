import {
    Box,
    Button,
    Card,
    CardActions,
    CardContent,
    Chip,
    Divider,
    Link,
    Typography,
} from "@mui/material";
import type { OshiType } from "../types/oshi";
import type { OshiEvent } from "../types/oshiEvent";

interface CalendarProps {
    event: OshiEvent;
    oshiName: string;
    oshiType?: OshiType | undefined;
    onEdit?: () => void;
    onDelete?: () => void;
}

const oshiIcons: Record<OshiType, string> = {
    VTUBER: "🖥️",
    IDOL: "🎤",
    CHARACTER: "🖼️",
    OTHER: "➕",
};

export function Calendar({ event, oshiName, oshiType, onEdit, onDelete }: CalendarProps) {
    const startDate = new Date(event.startAt);
    const formattedStartAt = Number.isNaN(startDate.getTime())
        ? "시작 시각을 확인할 수 없어요."
        : startDate.toLocaleString("ko-KR", {
            dateStyle: "medium",
            timeStyle: "short",
        });
    const contentUrl = event.contentUrl?.trim();

    return (
        <Card
            component="article"
            variant="outlined"
            sx={{ display: "flex", flexDirection: "column", minWidth: 0, borderRadius: 3 }}
        >
            <Typography
                component="div"
                variant="body2"
                color="text.secondary"
                sx={{ px: 2, py: 1, textAlign: "center", fontVariantNumeric: "tabular-nums" }}
            >
                {event.id}
            </Typography>
            <Divider />

            <CardContent sx={{ flexGrow: 1, textAlign: "center", overflowWrap: "anywhere" }}>
                <Box
                    sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 1,
                    }}
                >
                    <Chip label={event.eventType} size="small" color="primary" variant="outlined" />
                    <Typography component="h3" variant="h6" sx={{ fontWeight: 600 }}>
                        {event.title}
                    </Typography>
                </Box>

                <Typography variant="body2" sx={{ mt: 1, fontWeight: 600 }}>
                    {oshiType && (
                        <Box component="span" aria-hidden="true" sx={{ mr: 0.75 }}>
                            {oshiIcons[oshiType]}
                        </Box>
                    )}
                    {oshiName}
                </Typography>

                {contentUrl && (
                    <Typography variant="body2" sx={{ mt: 2 }}>
                        <Box component="span" aria-hidden="true">▶ </Box>
                        URL{" | "}
                        {/^https?:\/\//i.test(contentUrl) ? (
                            <Link href={contentUrl} target="_blank" rel="noopener noreferrer">
                                {contentUrl}
                            </Link>
                        ) : contentUrl}
                    </Typography>
                )}

                <Typography variant="body2" sx={{ mt: 2 }}>{formattedStartAt}</Typography>
            </CardContent>

            {(onEdit || onDelete) && (
                <>
                    <Divider />
                    <CardActions sx={{ justifyContent: "flex-end", px: 2, py: 1 }}>
                        {onEdit && <Button type="button" size="small" onClick={onEdit}>수정</Button>}
                        {onDelete && (
                            <Button type="button" size="small" color="error" onClick={onDelete}>삭제</Button>
                        )}
                    </CardActions>
                </>
            )}
        </Card>
    );
}
