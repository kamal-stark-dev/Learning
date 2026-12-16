import React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store/store";

import {
  Box,
  Button,
  IconButton,
  LinearProgress,
  Paper,
  Typography,
  Chip,
  Stack,
  Tooltip,
} from "@mui/material";

import {
  CheckCircle,
  DeleteOutlined,
  LocalFireDepartment,
} from "@mui/icons-material";

import { removeHabit, toggleHabit, type Habit } from "../store/habit-slice";

const HabitList: React.FC = () => {
  const { habits } = useSelector((state: RootState) => state.habits);
  const dispatch = useDispatch<AppDispatch>();

  // Get today's local date
  const now = new Date();

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const today = formatDate(now);

  // Calculate current streak
  const getStreak = (habit: Habit) => {
    let streak = 0;
    const currentDate = new Date();

    // If today is not completed, start checking from yesterday
    if (!habit.completedDates.includes(today)) {
      currentDate.setDate(currentDate.getDate() - 1);
    }

    while (true) {
      const dateString = formatDate(currentDate);

      if (habit.completedDates.includes(dateString)) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }

    return streak;
  };

  if (habits.length === 0) {
    return (
      <Box sx={{ textAlign: "center", py: 7 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          No habits yet
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Start building better habits by adding your first one.
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
        },
        gap: 2.5,
        mt: 3,
      }}
    >
      {habits.map((habit: Habit) => {
        const streak = getStreak(habit);
        const isCompleted = habit.completedDates.includes(today);
        const progress = Math.min((streak / 30) * 100, 100);

        return (
          <Paper
            key={habit.id}
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              transition: "all 0.2s ease",
              "&:hover": {
                borderColor: "primary.main",
                transform: "translateY(-3px)",
                boxShadow: 2,
              },
            }}
          >
            {/* Header */}
            <Stack
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="h6"
                  sx={{ overflowWrap: "anywhere", fontWeight: 700 }}
                >
                  {habit.name}
                </Typography>

                <Chip
                  label={habit.frequency}
                  size="small"
                  sx={{
                    mt: 1,
                    textTransform: "capitalize",
                    borderRadius: 1.5,
                    bgcolor: "action.hover",
                    fontWeight: 500,
                  }}
                />
              </Box>

              <Tooltip title="Remove habit">
                <IconButton
                  color="error"
                  size="small"
                  aria-label={`Remove ${habit.name}`}
                  onClick={() => dispatch(removeHabit({ id: habit.id }))}
                >
                  <DeleteOutlined />
                </IconButton>
              </Tooltip>
            </Stack>

            {/* Streak */}
            <Stack
              sx={{
                flexDirection: "row",
                alignItems: "center",
                gap: 1,
                mt: 3,
              }}
            >
              <LocalFireDepartment
                sx={{
                  color: streak > 0 ? "#F59E0B" : "text.disabled",
                }}
              />

              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                {streak}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                day streak
              </Typography>
            </Stack>

            {/* Progress */}
            <Box sx={{ mt: 2 }}>
              <Stack
                sx={{
                  mb: 1,
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Typography variant="caption" color="text.secondary">
                  30-day streak goal
                </Typography>

                <Typography variant="caption" sx={{ fontWeight: 700 }}>
                  {Math.round(progress)}%
                </Typography>
              </Stack>

              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{
                  height: 7,
                  borderRadius: 5,
                  bgcolor: "action.hover",
                  "& .MuiLinearProgress-bar": {
                    borderRadius: 5,
                  },
                }}
              />
            </Box>

            {/* Completion Action */}
            <Button
              fullWidth
              variant={isCompleted ? "outlined" : "contained"}
              color={isCompleted ? "success" : "primary"}
              onClick={() =>
                dispatch(toggleHabit({ id: habit.id, date: today }))
              }
              startIcon={<CheckCircle />}
              sx={{
                mt: 3,
                py: 1.1,
                borderRadius: 2,
                fontWeight: 600,
                textTransform: "none",
              }}
            >
              {isCompleted ? "Completed Today" : "Mark as Complete"}
            </Button>
          </Paper>
        );
      })}
    </Box>
  );
};

export default HabitList;
