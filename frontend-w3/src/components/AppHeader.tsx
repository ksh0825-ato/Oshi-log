import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { Link, NavLink, useLocation } from "react-router";

export default function AppHeader() {
  const { pathname } = useLocation();

  return (
    <Container component="header" maxWidth="lg" sx={{ pt: 4, pb: 2 }}>
      <Stack
        direction="row"
        sx={{ alignItems: "center", gap: 1, flexWrap: "wrap" }}
      >
        <Typography
          component={pathname === "/" ? "h1" : "div"}
          variant="h4"
          sx={{ fontWeight: 700, mr: 1 }}
        >
          <Box component={Link} to="/" sx={{ color: "inherit", textDecoration: "none" }}>
            Oshi Log
          </Box>
        </Typography>

        <Box
          component="nav"
          aria-label="주 메뉴"
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
            "& [aria-current='page']": {
              bgcolor: "action.selected",
              fontWeight: 700,
            },
          }}
        >
          <Button component={NavLink} to="/oshis">최애 목록</Button>
          <Button disabled>최애 상세</Button>
          <Button component={NavLink} to="/calendar">일정 캘린더</Button>
          <Button disabled>일정 상세</Button>
          <Button component={NavLink} to="/records">감상 기록 목록</Button>
        </Box>
      </Stack>
    </Container>
  );
}
