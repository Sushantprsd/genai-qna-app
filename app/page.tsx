"use client";

import {useMemo, useState} from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Paper,
  Container,
  CssBaseline,
  FormControlLabel,
  Grid,
  Skeleton,
  Stack,
  Switch,
  TextField,
  ThemeProvider,
  Typography,
  createTheme,
} from "@mui/material";
import {ChatMessage, Role} from "@/lib/ai/types";
import {DEFAULT_SYSTEM_PROMPT} from "@/lib/ai/model/chatModel";

const VISIBLE_ROLES: Role[] = ["user", "assistant"];

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "system",
      content: DEFAULT_SYSTEM_PROMPT,
    },
  ]);
  const [loading, setLoading] = useState(false);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? "dark" : "light",
          primary: {
            main: "#2563eb",
          },
          ...(darkMode && {
            background: {
              default: "#0b1120",
              paper: "#151f32",
            },
          }),
        },
        ...(darkMode && {
          components: {
            MuiFilledInput: {
              styleOverrides: {
                root: {
                  backgroundColor: "#ffffff",
                  color: "#0f172a",
                },
                input: {
                  color: "#0f172a",
                },
              },
            },
          },
        }),
      }),
    [darkMode],
  );

  const visibleMessages = messages.filter((message) =>
    VISIBLE_ROLES.includes(message.role),
  );

  const handleAsk = async () => {
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    const updatedMessages: ChatMessage[] = [
      ...messages,
      {
        role: "user",
        content: trimmed,
      },
    ];

    setMessages(updatedMessages);
    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Request failed");
      }

      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: data.answer,
        },
      ]);
    } catch {
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: "Something went wrong.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="md">
        <Stack spacing={3}>
          <Grid container spacing={2}>
            <Grid size="grow">
              <Typography variant="h4" component="h1">
                Ask Anything
              </Typography>
            </Grid>
            <Grid>
              <FormControlLabel
                control={
                  <Switch
                    checked={darkMode}
                    onChange={(_, checked) => setDarkMode(checked)}
                  />
                }
                label="Dark mode"
              />
            </Grid>
          </Grid>

          <Card variant="outlined">
            <CardContent>
              <Box
                component="div"
                role="log"
                aria-live="polite"
                aria-busy={loading}
              >
                <Stack spacing={2}>
                  {visibleMessages.length === 0 && !loading ? (
                    <Typography color="text.secondary">
                      No messages yet. Ask a question below.
                    </Typography>
                  ) : null}

                  {visibleMessages.map((message, index) => {
                    const isUser = message.role === "user";

                    return (
                      <Grid
                        container
                        spacing={1}
                        key={`${message.role}-${index}`}
                      >
                        {isUser ? <Grid size="grow" /> : null}
                        <Grid size={{xs: 12, sm: 10, md: 8}}>
                          <Paper
                            variant="outlined"
                            elevation={0}
                            color={isUser ? "primary" : undefined}
                          >
                            <CardContent>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                gutterBottom
                                component="div"
                                align={isUser ? "right" : "left"}
                              >
                                {isUser ? "You" : "Assistant"}
                              </Typography>
                              <Typography
                                variant="body1"
                                component="p"
                                align={isUser ? "right" : "left"}
                              >
                                {message.content}
                              </Typography>
                            </CardContent>
                          </Paper>
                        </Grid>
                        {!isUser ? <Grid size="grow" /> : null}
                      </Grid>
                    );
                  })}

                  {loading ? (
                    <Grid container spacing={1}>
                      <Grid size={{xs: 12, sm: 10, md: 8}}>
                        <Paper variant="outlined" elevation={0}>
                          <CardContent>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              gutterBottom
                              component="div"
                            >
                              Assistant
                            </Typography>
                            <Stack spacing={1}>
                              <Skeleton variant="text" />
                              <Skeleton variant="text" width="90%" />
                              <Skeleton variant="text" width="75%" />
                              <Skeleton variant="rounded" height={48} />
                            </Stack>
                          </CardContent>
                        </Paper>
                      </Grid>
                      <Grid size="grow" />
                    </Grid>
                  ) : null}
                </Stack>
              </Box>
            </CardContent>
          </Card>

          <TextField
            fullWidth
            multiline
            minRows={4}
            variant={darkMode ? "filled" : "outlined"}
            placeholder="Ask anything..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void handleAsk();
              }
            }}
            disabled={loading}
          />

          <Button
            variant="contained"
            color="primary"
            onClick={() => void handleAsk()}
            disabled={loading || !question.trim()}
          >
            {loading ? "Generating..." : "Ask AI"}
          </Button>
        </Stack>
      </Container>
    </ThemeProvider>
  );
}
