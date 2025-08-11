import { lazy, useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";

import { GridActionsCellItem } from "@mui/x-data-grid";

import { CONFIG } from "src/global-config";
import { useGoalsListGoals } from "src/actions/goals";

import { Iconify } from "src/components/iconify";

import { DashboardContent } from "../../../../layouts/dashboard/index.js";
import { useDataObjectContext } from "../../../../components/nav-section/data/context";
import {
  DataObjectApi,
  DataObjectList,
} from "../../../../components/data-object/index.js";
import { useBoolean } from "minimal-shared/hooks";

// ----------------------------------------------------------------------
// TODO: Add the feature to tell the user what crud route need to be created to use add,update and delete

const metadata = { title: `Goal data - Goals module - ${CONFIG.appName}` };

const GoalsUpdateGoalModal = lazy(
  () => import("src/components/modals/goals/goal/updategoal-modal"),
);

const GoalsDeleteGoalModal = lazy(
  () => import("src/components/modals/goals/goal/deletegoal-modal"),
);

export default function GoalsGoalAppPage() {
  const [selectedGoal, setSelectedGoal] = useState(null);

  const openEditDialog = useBoolean();

  const openDeleteDialog = useBoolean();

  const { setField, state } = useDataObjectContext();

  const { searchResults: options, searchLoading: loading } =
    useGoalsListGoals();

  const OnEditClickHandler = (row) => {
    setSelectedGoal(row);
    openEditDialog.onTrue();
  };

  const OnDeleteClickHandler = (row) => {
    setSelectedGoal(row);
    openDeleteDialog.onTrue();
  };

  useEffect(() => {
    setField("name", "Goal");
    setField("selectedApi", null);
    setField("defaultListRouteName", "listgoals");

    setField("createModal", "GoalsCreateGoalModal");

    setField("cruds", [
      {
        name: "GetGoal",
        method: "GET",
        color: "primary",
        componentName: "GoalsGetGoalApiPage",
      },

      {
        name: "CreateGoal",
        method: "CREATE",
        color: "success",
        componentName: "GoalsCreateGoalApiPage",
      },

      {
        name: "UpdateGoal",
        method: "UPDATE",
        color: "info",
        componentName: "GoalsUpdateGoalApiPage",
      },

      {
        name: "DeleteGoal",
        method: "DELETE",
        color: "error",
        componentName: "GoalsDeleteGoalApiPage",
      },

      {
        name: "ListGoals",
        method: "LIST",
        color: "primary",
        componentName: "GoalsListGoalsApiPage",
      },
    ]);
  }, [setField]);

  const columns = [
    { field: "userId", headerName: "userId", flex: 1 },

    { field: "metricType", headerName: "metricType", flex: 1 },

    { field: "targetValueInteger", headerName: "targetValueInteger", flex: 1 },

    { field: "targetValueDouble", headerName: "targetValueDouble", flex: 1 },

    { field: "moodType", headerName: "moodType", flex: 1 },

    { field: "progressInteger", headerName: "progressInteger", flex: 1 },

    { field: "progressDouble", headerName: "progressDouble", flex: 1 },

    { field: "progressDate", headerName: "progressDate", flex: 1 },

    { field: "startDate", headerName: "startDate", flex: 1 },

    { field: "endDate", headerName: "endDate", flex: 1 },

    { field: "lastEvaluatedAt", headerName: "lastEvaluatedAt", flex: 1 },

    { field: "note", headerName: "note", flex: 1 },
    {
      type: "actions",
      field: "actions",
      headerName: "Actions",
      width: 80,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      getActions: (params) => [
        <GridActionsCellItem
          showInMenu
          icon={<Iconify icon="solar:pen-bold" />}
          label="Update"
          onClick={() => OnEditClickHandler(params.row)}
        />,

        <GridActionsCellItem
          showInMenu
          icon={<Iconify icon="solar:trash-bin-trash-bold" />}
          label="Delete"
          onClick={() => OnDeleteClickHandler(params.row)}
          sx={{ color: "error.main" }}
        />,
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <DashboardContent maxWidth="xl">
        {state.display === "List" ? (
          <DataObjectList columns={columns} rows={options} />
        ) : (
          <DataObjectApi />
        )}
      </DashboardContent>

      <GoalsUpdateGoalModal
        openDialog={openEditDialog}
        selectedGoal={selectedGoal}
      />

      <GoalsDeleteGoalModal
        openDialog={openDeleteDialog}
        selectedId={selectedGoal?.id}
      />
    </>
  );
}
