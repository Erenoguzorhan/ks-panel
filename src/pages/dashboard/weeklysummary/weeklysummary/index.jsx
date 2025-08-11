import { lazy, useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";

import { GridActionsCellItem } from "@mui/x-data-grid";

import { CONFIG } from "src/global-config";
import { useWeeklySummaryListWeeklySummaries } from "src/actions/weeklySummary";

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

const metadata = {
  title: `WeeklySummary data - WeeklySummary module - ${CONFIG.appName}`,
};

const WeeklySummaryUpdateWeeklySummaryModal = lazy(
  () =>
    import(
      "src/components/modals/weeklysummary/weeklysummary/updateweeklysummary-modal"
    ),
);

const WeeklySummaryDeleteWeeklySummaryModal = lazy(
  () =>
    import(
      "src/components/modals/weeklysummary/weeklysummary/deleteweeklysummary-modal"
    ),
);

export default function WeeklySummaryWeeklySummaryAppPage() {
  const [selectedWeeklySummary, setSelectedWeeklySummary] = useState(null);

  const openEditDialog = useBoolean();

  const openDeleteDialog = useBoolean();

  const { setField, state } = useDataObjectContext();

  const { searchResults: options, searchLoading: loading } =
    useWeeklySummaryListWeeklySummaries();

  const OnEditClickHandler = (row) => {
    setSelectedWeeklySummary(row);
    openEditDialog.onTrue();
  };

  const OnDeleteClickHandler = (row) => {
    setSelectedWeeklySummary(row);
    openDeleteDialog.onTrue();
  };

  useEffect(() => {
    setField("name", "WeeklySummary");
    setField("selectedApi", null);
    setField("defaultListRouteName", "listweeklySummaries");

    setField("createModal", "WeeklySummaryCreateWeeklySummaryModal");

    setField("cruds", [
      {
        name: "GetWeeklySummary",
        method: "GET",
        color: "primary",
        componentName: "WeeklySummaryGetWeeklySummaryApiPage",
      },

      {
        name: "CreateWeeklySummary",
        method: "CREATE",
        color: "success",
        componentName: "WeeklySummaryCreateWeeklySummaryApiPage",
      },

      {
        name: "UpdateWeeklySummary",
        method: "UPDATE",
        color: "info",
        componentName: "WeeklySummaryUpdateWeeklySummaryApiPage",
      },

      {
        name: "DeleteWeeklySummary",
        method: "DELETE",
        color: "error",
        componentName: "WeeklySummaryDeleteWeeklySummaryApiPage",
      },

      {
        name: "ListWeeklySummaries",
        method: "LIST",
        color: "primary",
        componentName: "WeeklySummaryListWeeklySummariesApiPage",
      },
    ]);
  }, [setField]);

  const columns = [
    { field: "userId", headerName: "userId", flex: 1 },

    { field: "weekStartDate", headerName: "weekStartDate", flex: 1 },

    { field: "weekEndDate", headerName: "weekEndDate", flex: 1 },

    { field: "data", headerName: "data", flex: 1 },

    { field: "insights", headerName: "insights", flex: 1 },

    { field: "lang", headerName: "lang", flex: 1 },

    { field: "deliveredAt", headerName: "deliveredAt", flex: 1 },

    {
      field: "notificationEventId",
      headerName: "notificationEventId",
      flex: 1,
    },

    { field: "note", headerName: "note", flex: 1 },

    { field: "generatedBy", headerName: "generatedBy", flex: 1 },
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

      <WeeklySummaryUpdateWeeklySummaryModal
        openDialog={openEditDialog}
        selectedWeeklySummary={selectedWeeklySummary}
      />

      <WeeklySummaryDeleteWeeklySummaryModal
        openDialog={openDeleteDialog}
        selectedId={selectedWeeklySummary?.id}
      />
    </>
  );
}
