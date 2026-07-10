import type { DatasetField } from "@/types";
import type {
  SchemaSkillInput,
  SchemaSkillOutput,
  SkillDefinition,
} from "./types";

function isDatasetFieldName(
  fields: readonly DatasetField[],
  value: string,
): value is DatasetField["name"] {
  return fields.some((field) => field.name === value);
}

export const schemaSkill = {
  name: "schemaSkill",
  description: "Validate requested fields against the active dataset schema.",
  run(input: SchemaSkillInput) {
    const requestedFields =
      input.requestedFields ?? input.dataset.fields.map((field) => field.name);
    const validFieldNames = requestedFields.filter((fieldName) =>
      isDatasetFieldName(input.dataset.fields, fieldName),
    );
    const missingFieldNames = requestedFields.filter(
      (fieldName) => !isDatasetFieldName(input.dataset.fields, fieldName),
    );

    const output: SchemaSkillOutput = {
      datasetId: input.dataset.id,
      fields: input.dataset.fields,
      validFieldNames,
      missingFieldNames,
    };

    return {
      skillName: "schemaSkill",
      summary:
        missingFieldNames.length === 0
          ? `Validated ${validFieldNames.length} dataset fields.`
          : `Validated ${validFieldNames.length} fields and rejected ${missingFieldNames.length}.`,
      output,
    };
  },
} satisfies SkillDefinition<SchemaSkillInput, SchemaSkillOutput>;
