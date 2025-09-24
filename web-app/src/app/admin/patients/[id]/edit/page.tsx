"use client"; // Mark this as a Client Component

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  getInsurers,
  getPatientById,
  getUsers,
  updatePatient,
} from "../../actions";
import { Patient } from "../../../../../types";
import {
  Box,
  Typography,
  TextField,
  Button,
  FormControl,
  FormControlLabel,
  Checkbox,
  RadioGroup,
  Radio,
  Autocomplete,
} from "@mui/material";

export default function EditPatientPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = useParams();
  const router = useRouter();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [users, setUsers] = useState<any[]>([]); // Assuming a generic type for user list
  const [insurers, setInsurers] = useState<any[]>([]); // Assuming a generic type for user list
  const [searchUserQuery, setUserSearchQuery] = useState("");
  const [searchInsurerQuery, setInsurerSearchQuery] = useState("");

  // Fetch the patient data by ID
  useEffect(() => {
    async function fetchPatient() {
      try {
        if (!id) return;
        const data = await getPatientById(Number(id));
        setPatient(data);
      } catch (err) {
        setError("Failed to fetch patient details");
      } finally {
        setLoading(false);
      }
    }
    fetchPatient();
  }, [id]);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const users = await getUsers();
        setUsers(users);
      } catch (err) {
        console.error("Failed to fetch users", err);
      }
    }
    fetchUsers();
  }, []);

  useEffect(() => {
    async function fetchInsurers() {
      try {
        const users = await getInsurers();
        setInsurers(users);
      } catch (err) {
        console.error("Failed to fetch users", err);
      }
    }
    fetchInsurers();
  }, []);

  // If data is still loading, show a loading message
  if (loading) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <Box
          component="main"
          sx={{ marginLeft: "240px", padding: "80px 20px" }}
        >
          <Typography variant="h4" gutterBottom>
            Loading...
          </Typography>
        </Box>
      </Box>
    );
  }

  // If there is an error, show an error message
  if (error) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <Box
          component="main"
          sx={{ marginLeft: "240px", padding: "80px 20px" }}
        >
          <Typography variant="h4" gutterBottom>
            Error: {error}
          </Typography>
        </Box>
      </Box>
    );
  }
  // If patient is not found, show a message
  if (!patient) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <Box
          component="main"
          sx={{ marginLeft: "240px", padding: "80px 20px" }}
        >
          <Typography variant="h4" gutterBottom>
            Patient not found
          </Typography>
        </Box>
      </Box>
    );
  }

  // Handle form submission
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!patient) return;

    try {
      await updatePatient(patient.id, patient);
      router.push("/admin/patients"); // Redirect to the patients list page
    } catch (error) {
      console.error("Failed to update patient:", error);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box component="main" sx={{ padding: { xs: 1, sm: 2 } }}>
        <Typography variant="h4" gutterBottom>
          Edit Patient
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="First Name"
            value={patient.first_name}
            onChange={(e) =>
              setPatient({ ...patient, first_name: e.target.value })
            }
            fullWidth
            margin="normal"
          />
          <TextField
            label="Last Name"
            value={patient.last_name}
            onChange={(e) =>
              setPatient({ ...patient, last_name: e.target.value })
            }
            fullWidth
            margin="normal"
          />
          <TextField
            label="Date of Birth"
            type="date"
            value={
              patient?.dob
                ? new Date(patient.dob).toISOString().split("T")[0]
                : ""
            }
            onChange={(e) =>
              setPatient({ ...patient, dob: new Date(e.target.value) })
            }
            fullWidth
            margin="normal"
          />
          <FormControl fullWidth margin="normal">
            <Typography variant="h6" gutterBottom>
              Gender
            </Typography>
            <RadioGroup
              value={patient.gender}
              onChange={(e) =>
                setPatient({ ...patient, gender: e.target.value })
              }
              row
            >
              <FormControlLabel value="Male" label="Male" control={<Radio />} />
              <FormControlLabel
                value="Female"
                label="Female"
                control={<Radio />}
              />
              <FormControlLabel
                value="Other"
                label="Other"
                control={<Radio />}
              />
              <FormControlLabel
                value="Unknown"
                label="Unknown"
                control={<Radio />}
              />
            </RadioGroup>
          </FormControl>{" "}
          <TextField
            label="Address"
            value={patient.address}
            onChange={(e) =>
              setPatient({ ...patient, address: e.target.value })
            }
            fullWidth
            margin="normal"
          />
          <TextField
            label="City"
            value={patient.city}
            onChange={(e) => setPatient({ ...patient, city: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Country"
            value={patient.country}
            onChange={(e) =>
              setPatient({ ...patient, country: e.target.value })
            }
            fullWidth
            margin="normal"
          />
          <Autocomplete
            options={users}
            getOptionLabel={(option) => option.email || ""}
            inputValue={searchUserQuery}
            onInputChange={(event, newInputValueUser) => {
              setUserSearchQuery(newInputValueUser); // Allow clearing
            }}
            onChange={(event, userValue) => {
              if (userValue) {
                setPatient({ ...patient, user_id: userValue.id });
              }
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Search Users"
                margin="normal"
                fullWidth
              />
            )}
          />
          <Autocomplete
            options={insurers}
            getOptionLabel={(option) => option.name || ""}
            inputValue={searchInsurerQuery}
            onInputChange={(event, newInputValueInsurer) => {
              setInsurerSearchQuery(newInputValueInsurer); // Allow clearing
            }}
            onChange={(event, insurerValue) => {
              if (insurerValue) {
                setPatient({ ...patient, insurer_id: insurerValue.id });
              }
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Search Insurers"
                margin="normal"
                fullWidth
              />
            )}
          />
          <TextField
            label="Email"
            value={patient.email}
            onChange={(e) => setPatient({ ...patient, email: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Phone"
            value={patient.phone}
            onChange={(e) => setPatient({ ...patient, phone: e.target.value })}
            fullWidth
            margin="normal"
          />
          <FormControl fullWidth margin="normal">
            <FormControlLabel
              control={
                <Checkbox
                  checked={patient.is_active}
                  onChange={(e) =>
                    setPatient({ ...patient, is_active: e.target.checked })
                  }
                />
              }
              label="Is Active Patient?"
            />
          </FormControl>
          <Box
            sx={{ display: "flex", justifyContent: "flex-end", marginTop: 2 }}
          >
            <Button variant="contained" color="primary" type="submit">
              Save Changes
            </Button>
            &nbsp;
            <Button
              variant="contained"
              color="secondary"
              onClick={() => router.push("/admin/patients")}
            >
              Back
            </Button>
          </Box>
        </form>
      </Box>
    </Box>
  );
}
