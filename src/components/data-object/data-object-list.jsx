import { useState, lazy } from "react";
import { useBoolean } from "minimal-shared/hooks";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import {
  DataGrid,
  gridClasses,
  GridToolbarExport,
  GridToolbarContainer,
  GridToolbarQuickFilter,
  GridToolbarFilterButton,
  GridToolbarColumnsButton,
  GridToolbarDensitySelector,
} from "@mui/x-data-grid";

import { EmptyContent } from "src/components/empty-content";

import { Iconify } from "../iconify/index.js";
import { useDataObjectContext } from "../nav-section/data/context/index.js";

const HealthDataCreateHealthEntryModal = lazy(
  () =>
    import(
      "src/components/modals/healthdata/healthentry/createhealthentry-modal"
    ),
);

const GoalsCreateGoalModal = lazy(
  () => import("src/components/modals/goals/goal/creategoal-modal"),
);

const RemindersCreateReminderModal = lazy(
  () => import("src/components/modals/reminders/reminder/createreminder-modal"),
);

const WeeklySummaryCreateWeeklySummaryModal = lazy(
  () =>
    import(
      "src/components/modals/weeklysummary/weeklysummary/createweeklysummary-modal"
    ),
);

const LocalizationCreateUserLanguagePreferenceModal = lazy(
  () =>
    import(
      "src/components/modals/localization/userlanguagepreference/createuserlanguagepreference-modal"
    ),
);

const LocalizationCreateActiveLanguageModal = lazy(
  () =>
    import(
      "src/components/modals/localization/activelanguage/createactivelanguage-modal"
    ),
);

const LocalizationCreateLocalizationComplianceAuditModal = lazy(
  () =>
    import(
      "src/components/modals/localization/localizationcomplianceaudit/createlocalizationcomplianceaudit-modal"
    ),
);

const AdminCreateInvitationModal = lazy(
  () => import("src/components/modals/admin/invitation/createinvitation-modal"),
);

const AdminCreateUserRateLimitModal = lazy(
  () =>
    import(
      "src/components/modals/admin/userratelimit/createuserratelimit-modal"
    ),
);

const AdminCreateComplianceAuditModal = lazy(
  () =>
    import(
      "src/components/modals/admin/complianceaudit/createcomplianceaudit-modal"
    ),
);

const CreateModals = {
  HealthDataCreateHealthEntryModal,

  GoalsCreateGoalModal,

  RemindersCreateReminderModal,

  WeeklySummaryCreateWeeklySummaryModal,

  LocalizationCreateUserLanguagePreferenceModal,

  LocalizationCreateActiveLanguageModal,

  LocalizationCreateLocalizationComplianceAuditModal,

  AdminCreateInvitationModal,

  AdminCreateUserRateLimitModal,

  AdminCreateComplianceAuditModal,
};

export function DataObjectList({ columns, rows }) {
  const [filterButtonEl, setFilterButtonEl] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]);
  const { state } = useDataObjectContext();
  const openAddDialog = useBoolean();

  const getTogglableColumns = () => columns.map((column) => column.field);

  const CreateModal = CreateModals[state.createModal];
  return (
    <>
      <h2>{state.name} List</h2>

      <Divider />

      <DataGrid
        checkboxSelection
        disableRowSelectionOnClick
        columns={columns}
        rows={rows == null ? [] : rows}
        onRowSelectionModelChange={(newSelectionModel) => {
          setSelectedRows(newSelectionModel);
        }}
        initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
        pageSizeOptions={[5, 10, 20, 50, { value: -1, label: "All" }]}
        slots={{
          toolbar: CustomToolbar,
          noRowsOverlay: () => <EmptyContent />,
          noResultsOverlay: () => <EmptyContent title="No results found" />,
        }}
        slotProps={{
          panel: { anchorEl: filterButtonEl },
          toolbar: {
            setFilterButtonEl,
            showQuickFilter: true,
            dataObject: state.name,
            onAddClickHandler: openAddDialog.onTrue,
            createModal: CreateModal,
          },
          columnsManagement: { getTogglableColumns },
        }}
        sx={{
          [`& .${gridClasses.cell}`]: {
            alignItems: "center",
            display: "inline-flex",
          },
        }}
      />

      {CreateModal && <CreateModal openDialog={openAddDialog} />}
    </>
  );
}

function CustomToolbar({
  setFilterButtonEl,
  dataObject,
  onAddClickHandler,
  createModal,
}) {
  return (
    <GridToolbarContainer>
      <GridToolbarQuickFilter />
      <Box sx={{ flexGrow: 1 }} />
      <GridToolbarColumnsButton />
      <GridToolbarFilterButton ref={setFilterButtonEl} />
      <GridToolbarDensitySelector />
      <GridToolbarExport />
      {createModal && (
        <Button
          onClick={onAddClickHandler}
          startIcon={<Iconify icon="material-symbols:add" />}
        >
          Add {dataObject}
        </Button>
      )}
      {/* TODO: implement delete multi selected */}
      {/* <Button color="error" startIcon={<Iconify icon="icomoon-free:bin" />}>
                Delete
            </Button> */}
    </GridToolbarContainer>
  );
}
