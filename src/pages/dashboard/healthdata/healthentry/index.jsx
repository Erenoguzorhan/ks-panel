import { lazy, useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";

import { GridActionsCellItem } from "@mui/x-data-grid";

import { CONFIG } from "src/global-config";
import { useHealthDataListHealthEntries } from "src/actions/healthData";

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
  title: `HealthEntry data - HealthData module - ${CONFIG.appName}`,
};

const HealthDataUpdateHealthEntryModal = lazy(
  () =>
    import(
      "src/components/modals/healthdata/healthentry/updatehealthentry-modal"
    ),
);

const HealthDataDeleteHealthEntryModal = lazy(
  () =>
    import(
      "src/components/modals/healthdata/healthentry/deletehealthentry-modal"
    ),
);

export default function HealthDataHealthEntryAppPage() {
  const [selectedHealthEntry, setSelectedHealthEntry] = useState(null);

  const openEditDialog = useBoolean();

  const openDeleteDialog = useBoolean();

  const { setField, state } = useDataObjectContext();

  const { searchResults: options, searchLoading: loading } =
    useHealthDataListHealthEntries();

  const OnEditClickHandler = (row) => {
    setSelectedHealthEntry(row);
    openEditDialog.onTrue();
  };

  const OnDeleteClickHandler = (row) => {
    setSelectedHealthEntry(row);
    openDeleteDialog.onTrue();
  };

  useEffect(() => {
    setField("name", "HealthEntry");
    setField("selectedApi", null);
    setField("defaultListRouteName", "listhealthEntries");

    setField("createModal", "HealthDataCreateHealthEntryModal");

    setField("cruds", [
      {
        name: "GetHealthEntry",
        method: "GET",
        color: "primary",
        componentName: "HealthDataGetHealthEntryApiPage",
      },

      {
        name: "CreateHealthEntry",
        method: "CREATE",
        color: "success",
        componentName: "HealthDataCreateHealthEntryApiPage",
      },

      {
        name: "UpdateHealthEntry",
        method: "UPDATE",
        color: "info",
        componentName: "HealthDataUpdateHealthEntryApiPage",
      },

      {
        name: "DeleteHealthEntry",
        method: "DELETE",
        color: "error",
        componentName: "HealthDataDeleteHealthEntryApiPage",
      },

      {
        name: "ListHealthEntries",
        method: "LIST",
        color: "primary",
        componentName: "HealthDataListHealthEntriesApiPage",
      },
    ]);
  }, [setField]);

  const columns = [
    { field: "userId", headerName: "userId", flex: 1 },

    { field: "metricType", headerName: "metricType", flex: 1 },

    { field: "date", headerName: "date", flex: 1 },

    { field: "timestamp", headerName: "timestamp", flex: 1 },

    { field: "valueInteger", headerName: "valueInteger", flex: 1 },

    { field: "valueDouble", headerName: "valueDouble", flex: 1 },

    { field: "moodType", headerName: "moodType", flex: 1 },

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

      <HealthDataUpdateHealthEntryModal
        openDialog={openEditDialog}
        selectedHealthEntry={selectedHealthEntry}
      />

      <HealthDataDeleteHealthEntryModal
        openDialog={openDeleteDialog}
        selectedId={selectedHealthEntry?.id}
      />
    </>
  );
}
