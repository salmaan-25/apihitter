import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { FONT_FAMILY_MONO } from "../../constants/api";
import type { HttpMethod, KeyValueRow } from "../../types/api";
import KeyValueEditor from "./KeyValueEditor";

interface BodySectionProps {
  method: HttpMethod;
  methodAllowsBody: boolean;
  body: string;
  bodyFields: KeyValueRow[];
  onBodyChange: (value: string) => void;
  onAddField: () => void;
  onUpdateField: (id: string, changes: Partial<KeyValueRow>) => void;
  onRemoveField: (id: string) => void;
}

const BodySection = ({
  method,
  methodAllowsBody,
  body,
  bodyFields,
  onBodyChange,
  onAddField,
  onUpdateField,
  onRemoveField,
}: BodySectionProps) => {
  return (
    <Stack spacing={3}>
      <div>
        <Typography
          component="label"
          htmlFor="json-body-input"
          sx={{
            display: "block",
            mb: 1,
            color: "text.secondary",
            fontSize: "0.75rem",
            fontWeight: 600,
            lineHeight: "16px",
            letterSpacing: "0.4px",
          }}
        >
          JSON Payload
        </Typography>
        <TextField
          id="json-body-input"
          multiline
          minRows={5}
          fullWidth
          disabled={!methodAllowsBody}
          placeholder='{"name": "Jane"}'
          value={body}
          onChange={(event) => onBodyChange(event.target.value)}
          slotProps={{
            input: {
              sx: {
                fontFamily: FONT_FAMILY_MONO,
                fontSize: "0.75rem",
                fontWeight: 500,
                lineHeight: 1.5,
              },
            },
          }}
        />
      </div>

      {!methodAllowsBody && (
        <Typography variant="body2" color="text.secondary">
          Body is disabled for {method}. Switch to POST, PUT, PATCH, or DELETE.
        </Typography>
      )}

      <KeyValueEditor
        rows={bodyFields}
        keyPlaceholder="field"
        valuePlaceholder="value"
        addLabel="Add body field"
        disabled={!methodAllowsBody}
        onAdd={onAddField}
        onUpdate={onUpdateField}
        onRemove={onRemoveField}
      />
    </Stack>
  );
};

export default BodySection;
