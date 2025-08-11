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

import adminAxios, { adminEndpoints } from "../../../../lib/admin-axios.js";

const UPDATE_TABLE_HEAD = [
  { id: "propertyName", label: "Property Name", width: "30%" },
  { id: "propertyValue", label: "Property Value", width: "70%" },
];

const InvitationSchema = zod.object({
  email: zod.string().nullable(),

  claimedByUserId: zod.string().nullable(),

  expiresAt: zod.string().nullable(),

  status: zod.string().nullable(),

  usedAt: zod.string().nullable(),

  note: zod.string().nullable(),
});

export default function AdminUpdateInvitationModal({
  openDialog,
  selectedInvitation,
}) {
  const [error, setError] = useState(null);

  const theme = useTheme();

  const requestParams = [
    { name: "email", value: selectedInvitation?.email ?? "", type: "String" },

    {
      name: "claimedByUserId",
      value: selectedInvitation?.claimedByUserId ?? "",
      type: "ID",
    },

    {
      name: "expiresAt",
      value: selectedInvitation?.expiresAt ?? "",
      type: "Date",
    },

    { name: "status", value: selectedInvitation?.status ?? "", type: "Enum" },

    { name: "usedAt", value: selectedInvitation?.usedAt ?? "", type: "Date" },

    { name: "note", value: selectedInvitation?.note ?? "", type: "String" },
  ];

  const defaultValues = {
    email: selectedInvitation?.email ?? "",

    claimedByUserId: selectedInvitation?.claimedByUserId ?? "",

    expiresAt: selectedInvitation?.expiresAt ?? "",

    status: selectedInvitation?.status ?? "",

    usedAt: selectedInvitation?.usedAt ?? "",

    note: selectedInvitation?.note ?? "",
  };

  const methods = useForm({
    resolver: zodResolver(InvitationSchema),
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
      if (selectedInvitation?.id) {
        const response = await adminAxios.patch(
          adminEndpoints.invitation.updateInvitation.replace(
            ":invitationId",
            selectedInvitation?.id,
          ),
          data,
        );
        setError(null);
        reset();
        console.info("RESPONSE", response);
        await mutate([adminEndpoints.invitation.listInvitations]);
        openDialog.onFalse();
      }
    } catch (ex) {
      console.error(ex);
      setError(ex);
    }
  });

  useEffect(() => {
    methods.reset({
      email: selectedInvitation?.email ?? "",

      claimedByUserId: selectedInvitation?.claimedByUserId ?? "",

      expiresAt: selectedInvitation?.expiresAt ?? "",

      status: selectedInvitation?.status ?? "",

      usedAt: selectedInvitation?.usedAt ?? "",

      note: selectedInvitation?.note ?? "",
    });
  }, [selectedInvitation]);

  if (!selectedInvitation) return null;

  return (
    <Dialog open={openDialog.value} maxWidth="md">
      <DialogTitle>Update Invitation</DialogTitle>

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
                : "An error occurred while creating the invitation."}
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
