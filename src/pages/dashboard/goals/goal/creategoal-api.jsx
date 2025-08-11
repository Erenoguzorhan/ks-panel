import * as zod from "zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Divider from "@mui/material/Divider";
import { useTheme } from "@mui/material/styles";
import LoadingButton from "@mui/lab/LoadingButton";
import {
  Box,
  Chip,
  Link,
  Table,
  Paper,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  Typography,
  ToggleButton,
  TableContainer,
  ToggleButtonGroup,
} from "@mui/material";

import { Form, Field } from "../../../../components/hook-form";
import { JsonResponse } from "../../../../components/json-response";
import { TableResponse } from "../../../../components/table-response";
import goalsAxios, { goalsEndpoints } from "../../../../lib/goals-axios.js";

const requestParams = [
  { name: "metricType", value: "", type: "Enum" },

  { name: "targetValueInteger", value: "", type: "Integer" },

  { name: "targetValueDouble", value: "", type: "Double" },

  { name: "moodType", value: "", type: "Enum" },

  { name: "progressInteger", value: "", type: "Integer" },

  { name: "progressDouble", value: "", type: "Double" },

  { name: "progressDate", value: "", type: "Date" },

  { name: "startDate", value: "", type: "Date" },

  { name: "endDate", value: "", type: "Date" },

  { name: "lastEvaluatedAt", value: "", type: "Date" },

  { name: "note", value: "", type: "Text" },
];

const GoalSchema = zod.object({
  metricType: zod.string().min(1, { message: "metricType is required" }),

  targetValueInteger: zod.number().nullable(),

  targetValueDouble: zod.number().nullable(),

  moodType: zod.string().nullable(),

  progressInteger: zod.number().nullable(),

  progressDouble: zod.number().nullable(),

  progressDate: zod.string().nullable(),

  startDate: zod.string().min(1, { message: "startDate is required" }),

  endDate: zod.string().nullable(),

  lastEvaluatedAt: zod.string().nullable(),

  note: zod.string().nullable(),
});

export default function GoalsCreateGoalApiPage() {
  const [view, setView] = useState("Table");
  const [createdGoal, setCreatedGoal] = useState(null);
  const [error, setError] = useState(null);

  const theme = useTheme();

  const defaultValues = {
    metricType: "",

    targetValueInteger: "",

    targetValueDouble: "",

    moodType: "",

    progressInteger: "",

    progressDouble: "",

    progressDate: "",

    startDate: "",

    endDate: "",

    lastEvaluatedAt: "",

    note: "",
  };

  const methods = useForm({
    resolver: zodResolver(GoalSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const values = watch();

  const onSubmit = handleSubmit(async (data) => {
    try {
      const response = await goalsAxios.post(
        goalsEndpoints.goal.createGoal,
        data,
      );
      setError(null);
      setCreatedGoal(null);
      reset();
      console.info("RESPONSE", response);
      setCreatedGoal(response.data.goal);
    } catch (ex) {
      console.error(ex);
      setError(ex);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Box marginY="2rem">
        <Typography variant="h4" marginBottom="1.5rem">
          CREATE
        </Typography>

        <TableContainer component={Paper} sx={{ mb: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell width="30%">
                  <Typography variant="body1" fontWeight="bold">
                    Property Name
                  </Typography>
                </TableCell>
                <TableCell width="70%">
                  <Typography variant="body1" fontWeight="bold">
                    Property Value
                  </Typography>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {requestParams.map((row) => (
                <TableRow key={row.name}>
                  <TableCell sx={{ backgroundColor: theme.palette.grey[100] }}>
                    <Chip variant="soft" label={row.name} />
                  </TableCell>
                  <TableCell>
                    {row.type === "Boolean" ? (
                      <Field.Checkbox name={row.name} />
                    ) : (
                      <Field.Text name={row.name} />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Box display="flex" justifyContent="flex-end" gap={2}>
          <Link component="button" underline="always" onClick={() => reset()}>
            Cancel
          </Link>
          <LoadingButton
            type="submit"
            variant="contained"
            size="large"
            loading={isSubmitting}
          >
            Save
          </LoadingButton>
        </Box>
      </Box>
      <Divider />
      {(createdGoal || error) && (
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
                color={error ? "error" : "success"}
                display="inline"
              >
                {error ? (error.status ?? "500") : "201"}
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
              <TableResponse content={createdGoal} error={error} />
            ) : (
              <JsonResponse content={createdGoal || error} />
            )}
          </Box>
        </Box>
      )}
    </Form>
  );
}
