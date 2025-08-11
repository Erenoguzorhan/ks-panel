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
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import LoadingButton from "@mui/lab/LoadingButton";
import { mutate } from "swr";

import adminAxios, { adminEndpoints } from "../../../../lib/admin-axios.js";

const ADD_TABLE_HEAD = [
  { id: "propertyName", label: "Property Name", width: "30%" },
  { id: "propertyValue", label: "Property Value", width: "70%" },
];

const requestParams = [
  { name: "inviteCode", value: "", type: "String" },

  { name: "email", value: "", type: "String" },

  { name: "invitedByUserId", value: "", type: "ID" },

  { name: "claimedByUserId", value: "", type: "ID" },

  { name: "createdAtInvite", value: "", type: "Date" },

  { name: "expiresAt", value: "", type: "Date" },

  { name: "status", value: "", type: "Enum" },

  { name: "usedAt", value: "", type: "Date" },

  { name: "note", value: "", type: "String" },
];

const InvitationSchema = zod.object({
  inviteCode: zod.string().min(1, { message: "inviteCode is required" }),

  email: zod.string().min(1, { message: "email is required" }),

  invitedByUserId: zod
    .string()
    .min(1, { message: "invitedByUserId is required" }),

  claimedByUserId: zod.string().nullable(),

  createdAtInvite: zod
    .string()
    .min(1, { message: "createdAtInvite is required" }),

  expiresAt: zod.string().nullable(),

  status: zod.string().min(1, { message: "status is required" }),

  usedAt: zod.string().nullable(),

  note: zod.string().nullable(),
});

export default function AdminCreateInvitationModal({ openDialog }) {
  const [error, setError] = useState(null);

  const theme = useTheme();

  const defaultValues = {
    inviteCode: "",

    email: "",

    invitedByUserId: "",

    claimedByUserId: "",

    createdAtInvite: "",

    expiresAt: "",

    status: "",

    usedAt: "",

    note: "",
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
      const response = await adminAxios.post(
        adminEndpoints.invitation.createInvitation,
        data,
      );
      setError(null);
      reset();
      console.info("RESPONSE", response);
      await mutate([adminEndpoints.invitation.listInvitations]);
      openDialog.onFalse();
    } catch (ex) {
      console.error(ex);
      setError(ex);
    }
  });

  return (
    <Dialog open={openDialog.value} maxWidth="md">
      <DialogTitle>Create Invitation</DialogTitle>

      <Form methods={methods} onSubmit={onSubmit}>
        <DialogContent>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 600 }}>
              <TableHeadCustom headCells={ADD_TABLE_HEAD} />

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
