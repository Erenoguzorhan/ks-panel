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
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import LoadingButton from "@mui/lab/LoadingButton";
import { mutate } from "swr";

import remindersAxios, {
  remindersEndpoints,
} from "../../../../lib/reminders-axios.js";

const UPDATE_TABLE_HEAD = [
  { id: "propertyName", label: "Property Name", width: "30%" },
  { id: "propertyValue", label: "Property Value", width: "70%" },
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

export default function RemindersUpdateReminderModal({
  openDialog,
  selectedReminder,
}) {
  const [error, setError] = useState(null);

  const theme = useTheme();

  const requestParams = [
    {
      name: "metricType",
      value: selectedReminder?.metricType ?? "",
      type: "Enum",
    },

    { name: "message", value: selectedReminder?.message ?? "", type: "String" },

    {
      name: "scheduleType",
      value: selectedReminder?.scheduleType ?? "",
      type: "Enum",
    },

    {
      name: "scheduleTime",
      value: selectedReminder?.scheduleTime ?? "",
      type: "String",
    },

    {
      name: "daysOfWeek",
      value: selectedReminder?.daysOfWeek ?? "",
      type: "Integer",
    },

    {
      name: "timezone",
      value: selectedReminder?.timezone ?? "",
      type: "String",
    },

    {
      name: "nextDeliveryAt",
      value: selectedReminder?.nextDeliveryAt ?? "",
      type: "Date",
    },

    {
      name: "lastDeliveredAt",
      value: selectedReminder?.lastDeliveredAt ?? "",
      type: "Date",
    },

    {
      name: "cancelled",
      value: selectedReminder?.cancelled ?? false,
      type: "Boolean",
    },
  ];

  const defaultValues = {
    metricType: selectedReminder?.metricType ?? "",

    message: selectedReminder?.message ?? "",

    scheduleType: selectedReminder?.scheduleType ?? "",

    scheduleTime: selectedReminder?.scheduleTime ?? "",

    daysOfWeek: selectedReminder?.daysOfWeek ?? "",

    timezone: selectedReminder?.timezone ?? "",

    nextDeliveryAt: selectedReminder?.nextDeliveryAt ?? "",

    lastDeliveredAt: selectedReminder?.lastDeliveredAt ?? "",

    cancelled: selectedReminder?.cancelled ?? false,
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
      if (selectedReminder?.id) {
        const response = await remindersAxios.patch(
          remindersEndpoints.reminder.updateReminder.replace(
            ":reminderId",
            selectedReminder?.id,
          ),
          data,
        );
        setError(null);
        reset();
        console.info("RESPONSE", response);
        await mutate([remindersEndpoints.reminder.listReminders]);
        openDialog.onFalse();
      }
    } catch (ex) {
      console.error(ex);
      setError(ex);
    }
  });

  useEffect(() => {
    methods.reset({
      metricType: selectedReminder?.metricType ?? "",

      message: selectedReminder?.message ?? "",

      scheduleType: selectedReminder?.scheduleType ?? "",

      scheduleTime: selectedReminder?.scheduleTime ?? "",

      daysOfWeek: selectedReminder?.daysOfWeek ?? "",

      timezone: selectedReminder?.timezone ?? "",

      nextDeliveryAt: selectedReminder?.nextDeliveryAt ?? "",

      lastDeliveredAt: selectedReminder?.lastDeliveredAt ?? "",

      cancelled: selectedReminder?.cancelled ?? false,
    });
  }, [selectedReminder]);

  if (!selectedReminder) return null;

  return (
    <Dialog open={openDialog.value} maxWidth="md">
      <DialogTitle>Update Reminder</DialogTitle>

      <Form methods={methods} onSubmit={onSubmit}>
        <DialogContent>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 600 }}>
              <TableHeadCustom headCells={UPDATE_TABLE_HEAD} />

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
