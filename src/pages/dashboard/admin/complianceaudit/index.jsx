import { lazy, useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";

import { GridActionsCellItem } from "@mui/x-data-grid";

import { CONFIG } from "src/global-config";
import { useAdminListComplianceAudits } from "src/actions/admin";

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
  title: `ComplianceAudit data - Admin module - ${CONFIG.appName}`,
};

const AdminUpdateComplianceAuditModal = lazy(
  () =>
    import(
      "src/components/modals/admin/complianceaudit/updatecomplianceaudit-modal"
    ),
);

const AdminDeleteComplianceAuditModal = lazy(
  () =>
    import(
      "src/components/modals/admin/complianceaudit/deletecomplianceaudit-modal"
    ),
);

export default function AdminComplianceAuditAppPage() {
  const [selectedComplianceAudit, setSelectedComplianceAudit] = useState(null);

  const openEditDialog = useBoolean();

  const openDeleteDialog = useBoolean();

  const { setField, state } = useDataObjectContext();

  const { searchResults: options, searchLoading: loading } =
    useAdminListComplianceAudits();

  const OnEditClickHandler = (row) => {
    setSelectedComplianceAudit(row);
    openEditDialog.onTrue();
  };

  const OnDeleteClickHandler = (row) => {
    setSelectedComplianceAudit(row);
    openDeleteDialog.onTrue();
  };

  useEffect(() => {
    setField("name", "ComplianceAudit");
    setField("selectedApi", null);
    setField("defaultListRouteName", "listcomplianceAudits");

    setField("createModal", "AdminCreateComplianceAuditModal");

    setField("cruds", [
      {
        name: "GetComplianceAudit",
        method: "GET",
        color: "primary",
        componentName: "AdminGetComplianceAuditApiPage",
      },

      {
        name: "CreateComplianceAudit",
        method: "CREATE",
        color: "success",
        componentName: "AdminCreateComplianceAuditApiPage",
      },

      {
        name: "UpdateComplianceAudit",
        method: "UPDATE",
        color: "info",
        componentName: "AdminUpdateComplianceAuditApiPage",
      },

      {
        name: "DeleteComplianceAudit",
        method: "DELETE",
        color: "error",
        componentName: "AdminDeleteComplianceAuditApiPage",
      },

      {
        name: "ListComplianceAudits",
        method: "LIST",
        color: "primary",
        componentName: "AdminListComplianceAuditsApiPage",
      },
    ]);
  }, [setField]);

  const columns = [
    { field: "auditType", headerName: "auditType", flex: 1 },

    { field: "actorUserId", headerName: "actorUserId", flex: 1 },

    { field: "targetService", headerName: "targetService", flex: 1 },

    { field: "status", headerName: "status", flex: 1 },

    { field: "findings", headerName: "findings", flex: 1 },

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

      <AdminUpdateComplianceAuditModal
        openDialog={openEditDialog}
        selectedComplianceAudit={selectedComplianceAudit}
      />

      <AdminDeleteComplianceAuditModal
        openDialog={openDeleteDialog}
        selectedId={selectedComplianceAudit?.id}
      />
    </>
  );
}
