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

import { useAdminGetComplianceAudit } from "src/actions/admin";

import { JsonResponse } from "../../../../components/json-response";
import { TableResponse } from "../../../../components/table-response";

export default function AdminGetComplianceAuditApiPage() {
  const [view, setView] = useState("Table");

  const [inputComplianceAuditId, setInputComplianceAuditId] = useState("");
  const [submittedComplianceAuditId, setSubmittedComplianceAuditId] =
    useState(null);

  const { complianceaudit, complianceauditLoading, complianceauditError } =
    useAdminGetComplianceAudit(submittedComplianceAuditId);

  const handleGetComplianceaudit = () => {
    setSubmittedComplianceAuditId(inputComplianceAuditId);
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
              label="complianceAuditId"
              value={inputComplianceAuditId}
              onChange={(e) => setInputComplianceAuditId(e.target.value)}
            />
          </Box>
          <Button
            variant="outlined"
            onClick={handleGetComplianceaudit}
            disabled={!inputComplianceAuditId || complianceauditLoading}
          >
            GET
          </Button>
        </Box>
      </Box>

      <Divider />

      {!complianceauditLoading && (complianceauditError || complianceaudit) && (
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
                color={complianceauditError ? "error" : "success"}
                display="inline"
              >
                {complianceauditError ? complianceauditError.status : "200"}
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
              <TableResponse
                content={complianceaudit}
                error={complianceauditError}
              />
            ) : (
              <JsonResponse content={complianceaudit || complianceauditError} />
            )}
          </Box>
        </Box>
      )}
    </>
  );
}
