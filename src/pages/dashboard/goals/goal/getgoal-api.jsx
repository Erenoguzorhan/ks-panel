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

import { useGoalsGetGoal } from "src/actions/goals";

import { JsonResponse } from "../../../../components/json-response";
import { TableResponse } from "../../../../components/table-response";

export default function GoalsGetGoalApiPage() {
  const [view, setView] = useState("Table");

  const [inputGoalId, setInputGoalId] = useState("");
  const [submittedGoalId, setSubmittedGoalId] = useState(null);

  const { goal, goalLoading, goalError } = useGoalsGetGoal(submittedGoalId);

  const handleGetGoal = () => {
    setSubmittedGoalId(inputGoalId);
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
              label="goalId"
              value={inputGoalId}
              onChange={(e) => setInputGoalId(e.target.value)}
            />
          </Box>
          <Button
            variant="outlined"
            onClick={handleGetGoal}
            disabled={!inputGoalId || goalLoading}
          >
            GET
          </Button>
        </Box>
      </Box>

      <Divider />

      {!goalLoading && (goalError || goal) && (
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
                color={goalError ? "error" : "success"}
                display="inline"
              >
                {goalError ? goalError.status : "200"}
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
              <TableResponse content={goal} error={goalError} />
            ) : (
              <JsonResponse content={goal || goalError} />
            )}
          </Box>
        </Box>
      )}
    </>
  );
}
