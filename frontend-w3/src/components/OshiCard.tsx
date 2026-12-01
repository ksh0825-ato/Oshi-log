import { Card, CardActions, CardContent, Typography } from "@mui/material";
import type { Oshi } from "../types/oshi";

interface OshiCardProps {
    id: number;
    oshi: Oshi;
    onDelete: (id: number) => void;
    onEdit: (oshi: Oshi) => void;
}

export function OshiCard({ id, oshi, onDelete, onEdit }: OshiCardProps) {
    return (
        <Card sx={{ maxWidth: 345, borderRadius: 2, boxShadow: 3}}>
            <CardContent>
                <Typography variant="h5">
                    {oshi.name}
                </Typography>
                
                <Typography variant="body2" color="text.secondary">
                    {oshi.type}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                    {oshi.groupName && (
                        <Typography variant="body2" color="text.secondary">
                            {oshi.groupName}
                        </Typography>
                    )}
                </Typography>
            </CardContent>

            <CardActions>
                <button onClick={() => onEdit(oshi)}>
                    수정
                </button>

                <button onClick={() => onDelete(id)}>
                    삭제
                </button>
            </CardActions>
        </Card>
    );
}