import { lazy, useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";

import { GridActionsCellItem } from "@mui/x-data-grid";

import { CONFIG } from "src/global-config";
import { useAdminListUserRateLimits } from "src/actions/admin";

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
  title: `UserRateLimit data - Admin module - ${CONFIG.appName}`,
};

const AdminUpdateUserRateLimitModal = lazy(
  () =>
    import(
      "src/components/modals/admin/userratelimit/updateuserratelimit-modal"
    ),
);

const AdminDeleteUserRateLimitModal = lazy(
  () =>
    import(
      "src/components/modals/admin/userratelimit/deleteuserratelimit-modal"
    ),
);

export default function AdminUserRateLimitAppPage() {
  const [selectedUserRateLimit, setSelectedUserRateLimit] = useState(null);

  const openEditDialog = useBoolean();

  const openDeleteDialog = useBoolean();

  const { setField, state } = useDataObjectContext();

  const { searchResults: options, searchLoading: loading } =
    useAdminListUserRateLimits();

  const OnEditClickHandler = (row) => {
    setSelectedUserRateLimit(row);
    openEditDialog.onTrue();
  };

  const OnDeleteClickHandler = (row) => {
    setSelectedUserRateLimit(row);
    openDeleteDialog.onTrue();
  };

  useEffect(() => {
    setField("name", "UserRateLimit");
    setField("selectedApi", null);
    setField("defaultListRouteName", "listuserRateLimits");

    setField("createModal", "AdminCreateUserRateLimitModal");

    setField("cruds", [
      {
        name: "GetUserRateLimit",
        method: "GET",
        color: "primary",
        componentName: "AdminGetUserRateLimitApiPage",
      },

      {
        name: "CreateUserRateLimit",
        method: "CREATE",
        color: "success",
        componentName: "AdminCreateUserRateLimitApiPage",
      },

      {
        name: "UpdateUserRateLimit",
        method: "UPDATE",
        color: "info",
        componentName: "AdminUpdateUserRateLimitApiPage",
      },

      {
        name: "DeleteUserRateLimit",
        method: "DELETE",
        color: "error",
        componentName: "AdminDeleteUserRateLimitApiPage",
      },

      {
        name: "ListUserRateLimits",
        method: "LIST",
        color: "primary",
        componentName: "AdminListUserRateLimitsApiPage",
      },
    ]);
  }, [setField]);

  const columns = [
    { field: "userId", headerName: "userId", flex: 1 },

    { field: "rateLimitPerMinute", headerName: "rateLimitPerMinute", flex: 1 },

    { field: "rateLimitPerHour", headerName: "rateLimitPerHour", flex: 1 },

    { field: "rateLimitPerDay", headerName: "rateLimitPerDay", flex: 1 },

    {
      type: "boolean",
      field: "enforceCustomRateLimits",
      headerName: "enforceCustomRateLimits",
      width: 80,
      renderCell: (params) =>
        params.row.enforceCustomRateLimits ? (
          <Iconify
            icon="eva:checkmark-circle-2-fill"
            sx={{ color: "primary.main" }}
          />
        ) : (
          "-"
        ),
    },

    {
      field: "lastModifiedByUserId",
      headerName: "lastModifiedByUserId",
      flex: 1,
    },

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

      <AdminUpdateUserRateLimitModal
        openDialog={openEditDialog}
        selectedUserRateLimit={selectedUserRateLimit}
      />

      <AdminDeleteUserRateLimitModal
        openDialog={openDeleteDialog}
        selectedId={selectedUserRateLimit?.id}
      />
    </>
  );
}
