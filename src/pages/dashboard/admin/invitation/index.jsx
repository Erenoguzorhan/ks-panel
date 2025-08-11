import { lazy, useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";

import { GridActionsCellItem } from "@mui/x-data-grid";

import { CONFIG } from "src/global-config";
import { useAdminListInvitations } from "src/actions/admin";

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
  title: `Invitation data - Admin module - ${CONFIG.appName}`,
};

const AdminUpdateInvitationModal = lazy(
  () => import("src/components/modals/admin/invitation/updateinvitation-modal"),
);

const AdminDeleteInvitationModal = lazy(
  () => import("src/components/modals/admin/invitation/deleteinvitation-modal"),
);

export default function AdminInvitationAppPage() {
  const [selectedInvitation, setSelectedInvitation] = useState(null);

  const openEditDialog = useBoolean();

  const openDeleteDialog = useBoolean();

  const { setField, state } = useDataObjectContext();

  const { searchResults: options, searchLoading: loading } =
    useAdminListInvitations();

  const OnEditClickHandler = (row) => {
    setSelectedInvitation(row);
    openEditDialog.onTrue();
  };

  const OnDeleteClickHandler = (row) => {
    setSelectedInvitation(row);
    openDeleteDialog.onTrue();
  };

  useEffect(() => {
    setField("name", "Invitation");
    setField("selectedApi", null);
    setField("defaultListRouteName", "listinvitations");

    setField("createModal", "AdminCreateInvitationModal");

    setField("cruds", [
      {
        name: "GetInvitation",
        method: "GET",
        color: "primary",
        componentName: "AdminGetInvitationApiPage",
      },

      {
        name: "CreateInvitation",
        method: "CREATE",
        color: "success",
        componentName: "AdminCreateInvitationApiPage",
      },

      {
        name: "UpdateInvitation",
        method: "UPDATE",
        color: "info",
        componentName: "AdminUpdateInvitationApiPage",
      },

      {
        name: "DeleteInvitation",
        method: "DELETE",
        color: "error",
        componentName: "AdminDeleteInvitationApiPage",
      },

      {
        name: "ListInvitations",
        method: "LIST",
        color: "primary",
        componentName: "AdminListInvitationsApiPage",
      },
    ]);
  }, [setField]);

  const columns = [
    { field: "inviteCode", headerName: "inviteCode", flex: 1 },

    { field: "email", headerName: "email", flex: 1 },

    { field: "invitedByUserId", headerName: "invitedByUserId", flex: 1 },

    { field: "claimedByUserId", headerName: "claimedByUserId", flex: 1 },

    { field: "createdAtInvite", headerName: "createdAtInvite", flex: 1 },

    { field: "expiresAt", headerName: "expiresAt", flex: 1 },

    { field: "status", headerName: "status", flex: 1 },

    { field: "usedAt", headerName: "usedAt", flex: 1 },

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

      <AdminUpdateInvitationModal
        openDialog={openEditDialog}
        selectedInvitation={selectedInvitation}
      />

      <AdminDeleteInvitationModal
        openDialog={openDeleteDialog}
        selectedId={selectedInvitation?.id}
      />
    </>
  );
}
