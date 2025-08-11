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

import { useRemindersGetReminder } from "src/actions/reminders";

import { JsonResponse } from "../../../../components/json-response";
import { TableResponse } from "../../../../components/table-response";

export default function RemindersGetReminderApiPage() {
  const [view, setView] = useState("Table");

  const [inputReminderId, setInputReminderId] = useState("");
  const [submittedReminderId, setSubmittedReminderId] = useState(null);

  const { reminder, reminderLoading, reminderError } =
    useRemindersGetReminder(submittedReminderId);

  const handleGetReminder = () => {
    setSubmittedReminderId(inputReminderId);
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
              label="reminderId"
              value={inputReminderId}
              onChange={(e) => setInputReminderId(e.target.value)}
            />
          </Box>
          <Button
            variant="outlined"
            onClick={handleGetReminder}
            disabled={!inputReminderId || reminderLoading}
          >
            GET
          </Button>
        </Box>
      </Box>

      <Divider />

      {!reminderLoading && (reminderError || reminder) && (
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
                color={reminderError ? "error" : "success"}
                display="inline"
              >
                {reminderError ? reminderError.status : "200"}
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
              <TableResponse content={reminder} error={reminderError} />
            ) : (
              <JsonResponse content={reminder || reminderError} />
            )}
          </Box>
        </Box>
      )}
    </>
  );
}
