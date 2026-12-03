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
import type { Oshi, OshiType } from "../types/oshi";

interface OshiCardProps {
    id: number;
    oshi: Oshi;
    onDelete: (id: number) => void;
    onEdit: (oshi: Oshi) => void;
}

const typeIcons: Record<OshiType, string> = {
    VTUBER: "🖥️",
    IDOL: "🎤",
    CHARACTER: "🖼️",
    OTHER: "➕",
};

export function OshiCard({ id, oshi, onDelete, onEdit }: OshiCardProps) {
    const officialUrl = oshi.officialUrl?.trim();

    return (
        <Card
            component="article"
            variant="outlined"
            sx={{
                display: "flex",
                flexDirection: "column",
                minWidth: 0,
                borderRadius: 3,
            }}
        >
            <Typography
                component="div"
                variant="body2"
                color="text.secondary"
                sx={{ px: 2, py: 1, fontVariantNumeric: "tabular-nums" }}
            >
                {id}
            </Typography>

            <Divider />
            <CardContent sx={{ flexGrow: 1, overflowWrap: "anywhere" }}>
                <Typography component="h2" variant="h6" sx={{ fontWeight: 600 }}>
                    <Box component="span" aria-hidden="true" sx={{ mr: 1 }}>
                        {typeIcons[oshi.type]}
                    </Box>
                    {oshi.name}
                </Typography>

                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 1, mt: 1 }}>
                    <Chip label={oshi.type} size="small" color="primary" variant="outlined" />
                    {oshi.groupName && (
                        <Typography variant="body2" color="text.secondary">{oshi.groupName}</Typography>
                    )}
                </Box>

                {officialUrl && (
                    <Typography variant="body2" sx={{ mt: 2 }}>
                        <Box component="span" aria-hidden="true">▶ </Box>
                        URL{" | "}
                        {/^https?:\/\//i.test(officialUrl) ? (
                            <Link href={officialUrl} target="_blank" rel="noopener noreferrer">
                                {officialUrl}
                            </Link>
                        ) : (
                            officialUrl
                        )}
                    </Typography>
                )}

                {oshi.memo && (
                    <Typography
                        variant="body2"
                        sx={{ mt: 1, whiteSpace: "pre-wrap", color: "grey.600" }}
                    >
                        {oshi.memo}
                    </Typography>
                )}
            </CardContent>

            <Divider />
            <CardActions sx={{ justifyContent: "flex-end", px: 2, py: 1 }}>
                <Button type="button" size="small" onClick={() => onEdit(oshi)}>수정</Button>
                <Button type="button" size="small" color="error" onClick={() => onDelete(id)}>삭제</Button>
            </CardActions>
        </Card>
    );
}
