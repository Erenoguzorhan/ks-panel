import { lazy, useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";

import { GridActionsCellItem } from "@mui/x-data-grid";

import { CONFIG } from "src/global-config";

import { Iconify } from "src/components/iconify";

import { DashboardContent } from "../../../../layouts/dashboard/index.js";
import { useDataObjectContext } from "../../../../components/nav-section/data/context";
import {
  DataObjectApi,
  DataObjectListNotProvided,
} from "../../../../components/data-object/index.js";
import { useBoolean } from "minimal-shared/hooks";

// ----------------------------------------------------------------------
// TODO: Add the feature to tell the user what crud route need to be created to use add,update and delete

const metadata = {
  title: `RegistrationPolicy data - Admin module - ${CONFIG.appName}`,
};

export default function AdminRegistrationPolicyAppPage() {
  const { setField, state } = useDataObjectContext();

  useEffect(() => {
    setField("name", "RegistrationPolicy");
    setField("selectedApi", null);
    setField("defaultListRouteName", "listregistrationPolicies");

    setField("createModal", null);

    setField("cruds", [
      {
        name: "GetRegistrationPolicy",
        method: "GET",
        color: "primary",
        componentName: "AdminGetRegistrationPolicyApiPage",
      },

      {
        name: "CreateRegistrationPolicy",
        method: "CREATE",
        color: "success",
        componentName: "AdminCreateRegistrationPolicyApiPage",
      },

      {
        name: "UpdateRegistrationPolicy",
        method: "UPDATE",
        color: "info",
        componentName: "AdminUpdateRegistrationPolicyApiPage",
      },

      {
        name: "DeleteRegistrationPolicy",
        method: "DELETE",
        color: "error",
        componentName: "AdminDeleteRegistrationPolicyApiPage",
      },
    ]);
  }, [setField]);

  const columns = [
    { field: "mode", headerName: "mode", flex: 1 },

    { field: "setByUserId", headerName: "setByUserId", flex: 1 },

    { field: "updatedAtPolicy", headerName: "updatedAtPolicy", flex: 1 },

    { field: "note", headerName: "note", flex: 1 },
    {
      type: "actions",
      field: "actions",
      headerName: "Actions",
      width: 80,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      getActions: (params) => [],
    },
  ];

  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <DashboardContent maxWidth="xl">
        {state.display === "List" ? (
          <DataObjectListNotProvided />
        ) : (
          <DataObjectApi />
        )}
      </DashboardContent>
    </>
  );
}
