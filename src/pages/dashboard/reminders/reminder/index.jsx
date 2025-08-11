import { lazy, useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";

import { GridActionsCellItem } from "@mui/x-data-grid";

import { CONFIG } from "src/global-config";
import { useRemindersListReminders } from "src/actions/reminders";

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
  title: `Reminder data - Reminders module - ${CONFIG.appName}`,
};

const RemindersUpdateReminderModal = lazy(
  () => import("src/components/modals/reminders/reminder/updatereminder-modal"),
);

const RemindersDeleteReminderModal = lazy(
  () => import("src/components/modals/reminders/reminder/deletereminder-modal"),
);

export default function RemindersReminderAppPage() {
  const [selectedReminder, setSelectedReminder] = useState(null);

  const openEditDialog = useBoolean();

  const openDeleteDialog = useBoolean();

  const { setField, state } = useDataObjectContext();

  const { searchResults: options, searchLoading: loading } =
    useRemindersListReminders();

  const OnEditClickHandler = (row) => {
    setSelectedReminder(row);
    openEditDialog.onTrue();
  };

  const OnDeleteClickHandler = (row) => {
    setSelectedReminder(row);
    openDeleteDialog.onTrue();
  };

  useEffect(() => {
    setField("name", "Reminder");
    setField("selectedApi", null);
    setField("defaultListRouteName", "listreminders");

    setField("createModal", "RemindersCreateReminderModal");

    setField("cruds", [
      {
        name: "GetReminder",
        method: "GET",
        color: "primary",
        componentName: "RemindersGetReminderApiPage",
      },

      {
        name: "CreateReminder",
        method: "CREATE",
        color: "success",
        componentName: "RemindersCreateReminderApiPage",
      },

      {
        name: "UpdateReminder",
        method: "UPDATE",
        color: "info",
        componentName: "RemindersUpdateReminderApiPage",
      },

      {
        name: "DeleteReminder",
        method: "DELETE",
        color: "error",
        componentName: "RemindersDeleteReminderApiPage",
      },

      {
        name: "ListReminders",
        method: "LIST",
        color: "primary",
        componentName: "RemindersListRemindersApiPage",
      },
    ]);
  }, [setField]);

  const columns = [
    { field: "userId", headerName: "userId", flex: 1 },

    { field: "metricType", headerName: "metricType", flex: 1 },

    { field: "message", headerName: "message", flex: 1 },

    { field: "scheduleType", headerName: "scheduleType", flex: 1 },

    { field: "scheduleTime", headerName: "scheduleTime", flex: 1 },

    { field: "daysOfWeek", headerName: "daysOfWeek", flex: 1 },

    { field: "timezone", headerName: "timezone", flex: 1 },

    { field: "nextDeliveryAt", headerName: "nextDeliveryAt", flex: 1 },

    { field: "lastDeliveredAt", headerName: "lastDeliveredAt", flex: 1 },

    {
      type: "boolean",
      field: "cancelled",
      headerName: "cancelled",
      width: 80,
      renderCell: (params) =>
        params.row.cancelled ? (
          <Iconify
            icon="eva:checkmark-circle-2-fill"
            sx={{ color: "primary.main" }}
          />
        ) : (
          "-"
        ),
    },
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

      <RemindersUpdateReminderModal
        openDialog={openEditDialog}
        selectedReminder={selectedReminder}
      />

      <RemindersDeleteReminderModal
        openDialog={openDeleteDialog}
        selectedId={selectedReminder?.id}
      />
    </>
  );
}
