import { Container, Typography } from "@mui/material";
import "./App.css";
import AddHabitForm from "./components/AddHabitForm";
import HabitList from "./components/HabitList";

function App() {
  return (
    <Container maxWidth="md">
      <Typography component="h1" variant="h3" align="center">
        Habit Tracker
      </Typography>

      <AddHabitForm />

      <HabitList />
    </Container>
  );
}

export default App;
