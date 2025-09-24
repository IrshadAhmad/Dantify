"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createUser } from "../actions";
import { User } from "../../../../types";
import {
  Box,
  Typography,
  TextField,
  Button,
  FormControl,
  FormControlLabel,
  Checkbox,
  Alert,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

export default function CreateUserPage() {
  const [user, setUser] = useState<Omit<User, "id">>({
    phone: "",
    email: "",
    password: "",
    confirm_password: "",
    role_id: 4,
    is_active: true,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async () => {
    if (user.password !== user.confirm_password) {
      setError("Password and confirm password must be the same");
      return;
    }
    try {
      await createUser(user);
      router.push("/superadmin/users");
    } catch (error) {
      setError("Failed to create user: " + error);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
        <Typography variant="h4" gutterBottom>
          Create New User
        </Typography>
        <TextField
          label="Email"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Phone"
          value={user.phone}
          onChange={(e) => setUser({ ...user, phone: e.target.value })}
          fullWidth
          margin="normal"
        />

        {/* Password Field with Show/Hide Icon */}
        <TextField
          label="Password"
          type={showPassword ? "text" : "password"}
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          fullWidth
          margin="normal"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        {/* Confirm Password Field with Show/Hide Icon */}
        <TextField
          label="Confirm Password"
          type={showConfirmPassword ? "text" : "password"}
          value={user.confirm_password}
          onChange={(e) => setUser({ ...user, confirm_password: e.target.value })}
          fullWidth
          margin="normal"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} edge="end">
                  {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <FormControl fullWidth margin="normal">
          <FormControlLabel
            control={
              <Checkbox
                checked={user.is_active}
                onChange={(e) => setUser({ ...user, is_active: e.target.checked })}
              />
            }
            label="Is Active User?"
          />
        </FormControl>

        {error && (
          <Alert severity="error" sx={{ marginTop: 2 }}>
            {error}
          </Alert>
        )}

        <Box sx={{ display: "flex", justifyContent: "flex-end", marginTop: 2 }}>
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Create
          </Button>
          &nbsp;
          <Button variant="contained" color="secondary" onClick={() => router.push("/superadmin/users")}>
            Back
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
