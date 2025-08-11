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

import goalsAxios, { goalsEndpoints } from "../../../../lib/goals-axios.js";

const UPDATE_TABLE_HEAD = [
  { id: "propertyName", label: "Property Name", width: "30%" },
  { id: "propertyValue", label: "Property Value", width: "70%" },
];

const GoalSchema = zod.object({
  targetValueInteger: zod.number().nullable(),

  targetValueDouble: zod.number().nullable(),

  moodType: zod.string().nullable(),

  progressInteger: zod.number().nullable(),

  progressDouble: zod.number().nullable(),

  progressDate: zod.string().nullable(),

  startDate: zod.string().nullable(),

  endDate: zod.string().nullable(),

  lastEvaluatedAt: zod.string().nullable(),

  note: zod.string().nullable(),
});

export default function GoalsUpdateGoalModal({ openDialog, selectedGoal }) {
  const [error, setError] = useState(null);

  const theme = useTheme();

  const requestParams = [
    {
      name: "targetValueInteger",
      value: selectedGoal?.targetValueInteger ?? "",
      type: "Integer",
    },

    {
      name: "targetValueDouble",
      value: selectedGoal?.targetValueDouble ?? "",
      type: "Double",
    },

    { name: "moodType", value: selectedGoal?.moodType ?? "", type: "Enum" },

    {
      name: "progressInteger",
      value: selectedGoal?.progressInteger ?? "",
      type: "Integer",
    },

    {
      name: "progressDouble",
      value: selectedGoal?.progressDouble ?? "",
      type: "Double",
    },

    {
      name: "progressDate",
      value: selectedGoal?.progressDate ?? "",
      type: "Date",
    },

    { name: "startDate", value: selectedGoal?.startDate ?? "", type: "Date" },

    { name: "endDate", value: selectedGoal?.endDate ?? "", type: "Date" },

    {
      name: "lastEvaluatedAt",
      value: selectedGoal?.lastEvaluatedAt ?? "",
      type: "Date",
    },

    { name: "note", value: selectedGoal?.note ?? "", type: "Text" },
  ];

  const defaultValues = {
    targetValueInteger: selectedGoal?.targetValueInteger ?? "",

    targetValueDouble: selectedGoal?.targetValueDouble ?? "",

    moodType: selectedGoal?.moodType ?? "",

    progressInteger: selectedGoal?.progressInteger ?? "",

    progressDouble: selectedGoal?.progressDouble ?? "",

    progressDate: selectedGoal?.progressDate ?? "",

    startDate: selectedGoal?.startDate ?? "",

    endDate: selectedGoal?.endDate ?? "",

    lastEvaluatedAt: selectedGoal?.lastEvaluatedAt ?? "",

    note: selectedGoal?.note ?? "",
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
      if (selectedGoal?.id) {
        const response = await goalsAxios.patch(
          goalsEndpoints.goal.updateGoal.replace(":goalId", selectedGoal?.id),
          data,
        );
        setError(null);
        reset();
        console.info("RESPONSE", response);
        await mutate([goalsEndpoints.goal.listGoals]);
        openDialog.onFalse();
      }
    } catch (ex) {
      console.error(ex);
      setError(ex);
    }
  });

  useEffect(() => {
    methods.reset({
      targetValueInteger: selectedGoal?.targetValueInteger ?? "",

      targetValueDouble: selectedGoal?.targetValueDouble ?? "",

      moodType: selectedGoal?.moodType ?? "",

      progressInteger: selectedGoal?.progressInteger ?? "",

      progressDouble: selectedGoal?.progressDouble ?? "",

      progressDate: selectedGoal?.progressDate ?? "",

      startDate: selectedGoal?.startDate ?? "",

      endDate: selectedGoal?.endDate ?? "",

      lastEvaluatedAt: selectedGoal?.lastEvaluatedAt ?? "",

      note: selectedGoal?.note ?? "",
    });
  }, [selectedGoal]);

  if (!selectedGoal) return null;

  return (
    <Dialog open={openDialog.value} maxWidth="md">
      <DialogTitle>Update Goal</DialogTitle>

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
