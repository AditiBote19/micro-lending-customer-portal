import { Typography, Container, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Dashboard() {

  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <Container sx={{ mt: 5 }}>

      <Typography variant="h4">
        Welcome to Customer Dashboard!
      </Typography>

      <Button
        variant="contained"
        sx={{ mt: 3 }}
        onClick={handleLogout}
      >
        Logout
      </Button>

    </Container>
  );
}

export default Dashboard;