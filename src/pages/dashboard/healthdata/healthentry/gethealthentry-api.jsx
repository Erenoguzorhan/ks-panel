import { useState } from "react";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import {
  Button,
  TextField,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";

import { useHealthDataGetHealthEntry } from "src/actions/healthData";

import { JsonResponse } from "../../../../components/json-response";
import { TableResponse } from "../../../../components/table-response";

export default function HealthDataGetHealthEntryApiPage() {
  const [view, setView] = useState("Table");

  const [inputHealthEntryId, setInputHealthEntryId] = useState("");
  const [submittedHealthEntryId, setSubmittedHealthEntryId] = useState(null);

  const { healthentry, healthentryLoading, healthentryError } =
    useHealthDataGetHealthEntry(submittedHealthEntryId);

  const handleGetHealthentry = () => {
    setSubmittedHealthEntryId(inputHealthEntryId);
  };

  return (
    <>
      <Box marginY="2rem">
        <Typography variant="h4" marginBottom="1.5rem">
          GET
        </Typography>

        <Box component="div" gap="1rem" display="flex" key="0">
          <Box minWidth="35%">
            <TextField
              size="small"
              variant="outlined"
              fullWidth
              label="healthEntryId"
              value={inputHealthEntryId}
              onChange={(e) => setInputHealthEntryId(e.target.value)}
            />
          </Box>
          <Button
            variant="outlined"
            onClick={handleGetHealthentry}
            disabled={!inputHealthEntryId || healthentryLoading}
          >
            GET
          </Button>
        </Box>
      </Box>

      <Divider />

      {!healthentryLoading && (healthentryError || healthentry) && (
        <Box paddingTop="2rem">
          <Box
            display="flex"
            flexDirection="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="subtitle1">
              STATUS:{" "}
              <Typography
                component="span"
                variant="subtitle1"
                color={healthentryError ? "error" : "success"}
                display="inline"
              >
                {healthentryError ? healthentryError.status : "200"}
              </Typography>
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1 }}>
              <ToggleButtonGroup
                color="standard"
                value={view}
                exclusive
                onChange={(_, val) => val && setView(val)}
              >
                <ToggleButton value="Table" sx={{ paddingX: "2rem" }}>
                  Table
                </ToggleButton>
                <ToggleButton value="JSON" sx={{ paddingX: "2rem" }}>
                  JSON
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>
          </Box>
          <Box>
            {view === "Table" ? (
              <TableResponse content={healthentry} error={healthentryError} />
            ) : (
              <JsonResponse content={healthentry || healthentryError} />
            )}
          </Box>
        </Box>
      )}
    </>
  );
}
