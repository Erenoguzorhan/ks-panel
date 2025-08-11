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

import weeklySummaryAxios, {
  weeklySummaryEndpoints,
} from "../../../../lib/weeklySummary-axios.js";

const UPDATE_TABLE_HEAD = [
  { id: "propertyName", label: "Property Name", width: "30%" },
  { id: "propertyValue", label: "Property Value", width: "70%" },
];

const WeeklysummarySchema = zod.object({
  data: zod.string().nullable(),

  insights: zod.string().nullable(),

  deliveredAt: zod.string().nullable(),

  notificationEventId: zod.string().nullable(),

  note: zod.string().nullable(),
});

export default function WeeklySummaryUpdateWeeklySummaryModal({
  openDialog,
  selectedWeeklySummary,
}) {
  const [error, setError] = useState(null);

  const theme = useTheme();

  const requestParams = [
    { name: "data", value: selectedWeeklySummary?.data ?? "", type: "Object" },

    {
      name: "insights",
      value: selectedWeeklySummary?.insights ?? "",
      type: "Text",
    },

    {
      name: "deliveredAt",
      value: selectedWeeklySummary?.deliveredAt ?? "",
      type: "Date",
    },

    {
      name: "notificationEventId",
      value: selectedWeeklySummary?.notificationEventId ?? "",
      type: "String",
    },

    { name: "note", value: selectedWeeklySummary?.note ?? "", type: "Text" },
  ];

  const defaultValues = {
    data: selectedWeeklySummary?.data ?? "",

    insights: selectedWeeklySummary?.insights ?? "",

    deliveredAt: selectedWeeklySummary?.deliveredAt ?? "",

    notificationEventId: selectedWeeklySummary?.notificationEventId ?? "",

    note: selectedWeeklySummary?.note ?? "",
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
      if (selectedWeeklySummary?.id) {
        const response = await weeklySummaryAxios.patch(
          weeklySummaryEndpoints.weeklySummary.updateWeeklySummary.replace(
            ":weeklySummaryId",
            selectedWeeklySummary?.id,
          ),
          data,
        );
        setError(null);
        reset();
        console.info("RESPONSE", response);
        await mutate([
          weeklySummaryEndpoints.weeklySummary.listWeeklySummaries,
        ]);
        openDialog.onFalse();
      }
    } catch (ex) {
      console.error(ex);
      setError(ex);
    }
  });

  useEffect(() => {
    methods.reset({
      data: selectedWeeklySummary?.data ?? "",

      insights: selectedWeeklySummary?.insights ?? "",

      deliveredAt: selectedWeeklySummary?.deliveredAt ?? "",

      notificationEventId: selectedWeeklySummary?.notificationEventId ?? "",

      note: selectedWeeklySummary?.note ?? "",
    });
  }, [selectedWeeklySummary]);

  if (!selectedWeeklySummary) return null;

  return (
    <Dialog open={openDialog.value} maxWidth="md">
      <DialogTitle>Update WeeklySummary</DialogTitle>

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
