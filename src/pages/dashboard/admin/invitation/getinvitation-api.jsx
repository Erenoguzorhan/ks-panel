import { useState } from "react";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import {
  Button,
  TextField,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";

import { useAdminGetInvitation } from "src/actions/admin";

import { JsonResponse } from "../../../../components/json-response";
import { TableResponse } from "../../../../components/table-response";

export default function AdminGetInvitationApiPage() {
  const [view, setView] = useState("Table");

  const [inputInvitationId, setInputInvitationId] = useState("");
  const [submittedInvitationId, setSubmittedInvitationId] = useState(null);

  const { invitation, invitationLoading, invitationError } =
    useAdminGetInvitation(submittedInvitationId);

  const handleGetInvitation = () => {
    setSubmittedInvitationId(inputInvitationId);
  };

  return (
    <>
      <Box marginY="2rem">
        <Typography variant="h4" marginBottom="1.5rem">
          GET
        </Typography>

        <Box component="div" gap="1rem" display="flex" key="0">
          <Box minWidth="35%">
            <TextField
              size="small"
              variant="outlined"
              fullWidth
              label="invitationId"
              value={inputInvitationId}
              onChange={(e) => setInputInvitationId(e.target.value)}
            />
          </Box>
          <Button
            variant="outlined"
            onClick={handleGetInvitation}
            disabled={!inputInvitationId || invitationLoading}
          >
            GET
          </Button>
        </Box>
      </Box>

      <Divider />

      {!invitationLoading && (invitationError || invitation) && (
        <Box paddingTop="2rem">
          <Box
            display="flex"
            flexDirection="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="subtitle1">
              STATUS:{" "}
              <Typography
                component="span"
                variant="subtitle1"
                color={invitationError ? "error" : "success"}
                display="inline"
              >
                {invitationError ? invitationError.status : "200"}
              </Typography>
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 1 }}>
              <ToggleButtonGroup
                color="standard"
                value={view}
                exclusive
                onChange={(_, val) => val && setView(val)}
              >
                <ToggleButton value="Table" sx={{ paddingX: "2rem" }}>
                  Table
                </ToggleButton>
                <ToggleButton value="JSON" sx={{ paddingX: "2rem" }}>
                  JSON
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>
          </Box>
          <Box>
            {view === "Table" ? (
              <TableResponse content={invitation} error={invitationError} />
            ) : (
              <JsonResponse content={invitation || invitationError} />
            )}
          </Box>
        </Box>
      )}
    </>
  );
}
