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

import weeklySummaryAxios, {
  weeklySummaryEndpoints,
} from "../../../../lib/weeklySummary-axios.js";

const ADD_TABLE_HEAD = [
  { id: "propertyName", label: "Property Name", width: "30%" },
  { id: "propertyValue", label: "Property Value", width: "70%" },
];

const requestParams = [
  { name: "userId", value: "", type: "ID" },

  { name: "weekStartDate", value: "", type: "Date" },

  { name: "weekEndDate", value: "", type: "Date" },

  { name: "data", value: "", type: "Object" },

  { name: "insights", value: "", type: "Text" },

  { name: "lang", value: "", type: "String" },

  { name: "deliveredAt", value: "", type: "Date" },

  { name: "notificationEventId", value: "", type: "String" },

  { name: "note", value: "", type: "Text" },

  { name: "generatedBy", value: "", type: "Enum" },
];

const WeeklysummarySchema = zod.object({
  userId: zod.string().min(1, { message: "userId is required" }),

  weekStartDate: zod.string().min(1, { message: "weekStartDate is required" }),

  weekEndDate: zod.string().min(1, { message: "weekEndDate is required" }),

  data: zod.string().min(1, { message: "data is required" }),

  insights: zod.string().nullable(),

  lang: zod.string().nullable(),

  deliveredAt: zod.string().nullable(),

  notificationEventId: zod.string().nullable(),

  note: zod.string().nullable(),

  generatedBy: zod.string().min(1, { message: "generatedBy is required" }),
});

export default function WeeklySummaryCreateWeeklySummaryModal({ openDialog }) {
  const [error, setError] = useState(null);

  const theme = useTheme();

  const defaultValues = {
    userId: "",

    weekStartDate: "",

    weekEndDate: "",

    data: "",

    insights: "",

    lang: "",

    deliveredAt: "",

    notificationEventId: "",

    note: "",

    generatedBy: "",
  };

  const methods = useForm({
    resolver: zodResolver(WeeklysummarySchema),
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
      const response = await weeklySummaryAxios.post(
        weeklySummaryEndpoints.weeklySummary.createWeeklySummary,
        data,
      );
      setError(null);
      reset();
      console.info("RESPONSE", response);
      await mutate([weeklySummaryEndpoints.weeklySummary.listWeeklySummaries]);
      openDialog.onFalse();
    } catch (ex) {
      console.error(ex);
      setError(ex);
    }
  });

  return (
    <Dialog open={openDialog.value} maxWidth="md">
      <DialogTitle>Create WeeklySummary</DialogTitle>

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
                : "An error occurred while creating the weeklySummary."}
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
