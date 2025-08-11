import {
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Link,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
} from "@mui/material";
import { TableHeadCustom } from "../../../table/index.js";
import { Iconify } from "../../../iconify/index.js";
import { useTheme } from "@mui/material/styles";

import { Form, Field } from "../../../hook-form";
import * as zod from "zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import LoadingButton from "@mui/lab/LoadingButton";
import { mutate } from "swr";

import remindersAxios, {
  remindersEndpoints,
} from "../../../../lib/reminders-axios.js";

const ADD_TABLE_HEAD = [
  { id: "propertyName", label: "Property Name", width: "30%" },
  { id: "propertyValue", label: "Property Value", width: "70%" },
];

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
  metricType: zod.string().min(1, { message: "metricType is required" }),

  message: zod.string().min(1, { message: "message is required" }),

  scheduleType: zod.string().min(1, { message: "scheduleType is required" }),

  scheduleTime: zod.string().min(1, { message: "scheduleTime is required" }),

  daysOfWeek: zod.number().nullable(),

  timezone: zod.string().min(1, { message: "timezone is required" }),

  nextDeliveryAt: zod.string().nullable(),

  lastDeliveredAt: zod.string().nullable(),

  cancelled: zod.boolean().min(1, { message: "cancelled is required" }),
});

export default function RemindersCreateReminderModal({ openDialog }) {
  const [error, setError] = useState(null);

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

  const onSubmit = handleSubmit(async (data) => {
    try {
      const response = await remindersAxios.post(
        remindersEndpoints.reminder.createReminder,
        data,
      );
      setError(null);
      reset();
      console.info("RESPONSE", response);
      await mutate([remindersEndpoints.reminder.listReminders]);
      openDialog.onFalse();
    } catch (ex) {
      console.error(ex);
      setError(ex);
    }
  });

  return (
    <Dialog open={openDialog.value} maxWidth="md">
      <DialogTitle>Create Reminder</DialogTitle>

      <Form methods={methods} onSubmit={onSubmit}>
        <DialogContent>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 600 }}>
              <TableHeadCustom headCells={ADD_TABLE_HEAD} />

              <TableBody>
                {requestParams.map((row) => (
                  <TableRow key={row.name}>
                    <TableCell
                      sx={{ backgroundColor: theme.palette.grey[100] }}
                    >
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
          {error && (
            <DialogContentText color="error">
              {error.message
                ? error.message
                : "An error occurred while creating the reminder."}
            </DialogContentText>
          )}
        </DialogContent>

        <DialogActions className="gap-2">
          <Link
            component="button"
            type="button"
            underline="always"
            onClick={openDialog.onFalse}
          >
            Cancel
          </Link>
          <LoadingButton
            type="submit"
            variant="contained"
            size="large"
            loading={isSubmitting}
            startIcon={<Iconify icon="material-symbols:save-outline" />}
          >
            Save
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}
