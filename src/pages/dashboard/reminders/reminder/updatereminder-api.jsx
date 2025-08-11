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
  TextField,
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
import remindersAxios, {
  remindersEndpoints,
} from "../../../../lib/reminders-axios.js";

const requestParams = [
  { name: "metricType", value: "", type: "Enum" },

  { name: "message", value: "", type: "String" },

  { name: "scheduleType", value: "", type: "Enum" },

  { name: "scheduleTime", value: "", type: "String" },

  { name: "daysOfWeek", value: "", type: "Integer" },

  { name: "timezone", value: "", type: "String" },

  { name: "nextDeliveryAt", value: "", type: "Date" },

  { name: "lastDeliveredAt", value: "", type: "Date" },

  { name: "cancelled", value: false, type: "Boolean" },
];

const ReminderSchema = zod.object({
  metricType: zod.string().nullable(),

  message: zod.string().nullable(),

  scheduleType: zod.string().nullable(),

  scheduleTime: zod.string().nullable(),

  daysOfWeek: zod.number().nullable(),

  timezone: zod.string().nullable(),

  nextDeliveryAt: zod.string().nullable(),

  lastDeliveredAt: zod.string().nullable(),

  cancelled: zod.boolean().nullable(),
});

export default function RemindersUpdateReminderApiPage() {
  const [view, setView] = useState("Table");
  const [updatedReminder, setUpdatedReminder] = useState(null);
  const [error, setError] = useState(null);

  const [inputReminderId, setInputReminderId] = useState("");

  const theme = useTheme();

  const defaultValues = {
    metricType: "",

    message: "",

    scheduleType: "",

    scheduleTime: "",

    daysOfWeek: "",

    timezone: "",

    nextDeliveryAt: "",

    lastDeliveredAt: "",

    cancelled: false,
  };

  const methods = useForm({
    resolver: zodResolver(ReminderSchema),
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
      const response = await remindersAxios.patch(
        remindersEndpoints.reminder.updateReminder.replace(
          ":reminderId",
          inputReminderId,
        ),
        data,
      );
      setError(null);
      setUpdatedReminder(null);
      reset();
      console.info("RESPONSE", response);
      setUpdatedReminder(response.data.reminder);
    } catch (ex) {
      console.error(ex);
      setError(ex);
    }
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Box marginY="2rem">
        <Box marginBottom="2rem">
          <Typography variant="h4" marginBottom="1.5rem">
            UPDATE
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
          </Box>
        </Box>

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
      {(updatedReminder || error) && (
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
                {error ? (error.status ?? "500") : "200"}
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
              <TableResponse content={updatedReminder} error={error} />
            ) : (
              <JsonResponse content={updatedReminder || error} />
            )}
          </Box>
        </Box>
      )}
    </Form>
  );
}
