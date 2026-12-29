import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { FONT_FAMILY_MONO } from "../../constants/api";
import type { KeyValueRow } from "../../types/api";

interface KeyValueEditorProps {
  rows: KeyValueRow[];
  keyPlaceholder: string;
  valuePlaceholder: string;
  addLabel: string;
  disabled?: boolean;
  onAdd: () => void;
  onUpdate: (id: string, changes: Partial<KeyValueRow>) => void;
  onRemove: (id: string) => void;
}

const monoFieldSx = {
  fontFamily: FONT_FAMILY_MONO,
  fontSize: "0.75rem",
  fontWeight: 500,
} as const;

const KeyValueEditor = ({
  rows,
  keyPlaceholder,
  valuePlaceholder,
  addLabel,
  disabled = false,
  onAdd,
  onUpdate,
  onRemove,
}: KeyValueEditorProps) => {
  return (
    <Stack spacing={2}>
      {rows.map((row) => (
        <Stack
          key={row.id}
          direction="row"
          spacing={2}
          sx={{ alignItems: "center" }}
        >
          <Checkbox
            checked={row.enabled}
            disabled={disabled}
            onChange={(event) =>
              onUpdate(row.id, { enabled: event.target.checked })
            }
            slotProps={{
              input: {
                "aria-label": `Enable ${keyPlaceholder}`,
              },
            }}
          />
          <TextField
            size="small"
            fullWidth
            disabled={disabled}
            placeholder={keyPlaceholder}
            value={row.key}
            onChange={(event) =>
              onUpdate(row.id, { key: event.target.value })
            }
            slotProps={{
              htmlInput: {
                "aria-label": `${keyPlaceholder} name`,
              },
              input: {
                sx: monoFieldSx,
              },
            }}
          />
          <TextField
            size="small"
            fullWidth
            disabled={disabled}
            placeholder={valuePlaceholder}
            value={row.value}
            onChange={(event) =>
              onUpdate(row.id, { value: event.target.value })
            }
            slotProps={{
              htmlInput: {
                "aria-label": `${valuePlaceholder} value`,
              },
              input: {
                sx: monoFieldSx,
              },
            }}
          />
          <IconButton
            size="small"
            disabled={disabled}
            aria-label={`Remove ${keyPlaceholder}`}
            onClick={() => onRemove(row.id)}
            sx={(theme) => ({
              width: 32,
              height: 32,
              borderRadius: "6px",
              color: "text.secondary",
              flexShrink: 0,
              "&:hover": {
                bgcolor: theme.designTokens.errorContainer,
                color: theme.designTokens.onErrorContainer,
              },
            })}
          >
            <DeleteOutlineOutlinedIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Stack>
      ))}

      <Button
        type="button"
        variant="outlined"
        size="small"
        disabled={disabled}
        onClick={onAdd}
        startIcon={<AddOutlinedIcon sx={{ fontSize: 18 }} />}
        sx={{ alignSelf: "flex-start", color: "primary.main", mt: 1 }}
      >
        {addLabel}
      </Button>
    </Stack>
  );
};

export default KeyValueEditor;
