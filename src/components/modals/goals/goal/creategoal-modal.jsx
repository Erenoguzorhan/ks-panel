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

import goalsAxios, { goalsEndpoints } from "../../../../lib/goals-axios.js";

const ADD_TABLE_HEAD = [
  { id: "propertyName", label: "Property Name", width: "30%" },
  { id: "propertyValue", label: "Property Value", width: "70%" },
];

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

export default function GoalsCreateGoalModal({ openDialog }) {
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

  const onSubmit = handleSubmit(async (data) => {
    try {
      const response = await goalsAxios.post(
        goalsEndpoints.goal.createGoal,
        data,
      );
      setError(null);
      reset();
      console.info("RESPONSE", response);
      await mutate([goalsEndpoints.goal.listGoals]);
      openDialog.onFalse();
    } catch (ex) {
      console.error(ex);
      setError(ex);
    }
  });

  return (
    <Dialog open={openDialog.value} maxWidth="md">
      <DialogTitle>Create Goal</DialogTitle>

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
                : "An error occurred while creating the goal."}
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
