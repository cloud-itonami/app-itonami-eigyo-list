import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-eigyo-list under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEigyoRecord = defineObject({
  apiName: "EigyoRecord",
  displayName: "Eigyo Record",
  pluralDisplayName: "Eigyo Records",
  description: "A single business entity declared in OpenStreetMap, representing who exists, what trade they conduct, and which facets they have publicly declared.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    osmUrl: str(),
    site: str(),
    hasEmail: bool(),
    hasPhone: bool(),
    observedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIsgyoClassification = defineObject({
  apiName: "IsgyoClassification",
  displayName: "Isgyo Classification",
  pluralDisplayName: "Isgyo Classifications",
  description: "An ISIC (International Standard Industrial Classification) code entry used to categorize business activity types.",
  primaryKeyPropertyApiName: "isicCode",
  titlePropertyApiName: "isicCode",
  implementsInterfaces: interfaceMapping,
  properties: {
    isicCode: str(),
    sectionLabel: str(),
    divisionLabel: str(),
    groupLabel: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintMatch = defineObject({
  apiName: "BlueprintMatch",
  displayName: "Blueprint Match",
  pluralDisplayName: "Blueprint Matchs",
  description: "A record of how an EigyoRecord aligns with a cloud-itonami blueprint, indicating relevance and match confidence.",
  primaryKeyPropertyApiName: "matchId",
  titlePropertyApiName: "matchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    matchId: str(),
    blueprintId: str(),
    matchScore: dbl(),
    isConfirmed: bool(),
    matchedAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReceiptEntry = defineObject({
  apiName: "ReceiptEntry",
  displayName: "Receipt Entry",
  pluralDisplayName: "Receipt Entrys",
  description: "A geographic receipt record keyed by ISO 3166-1 alpha-2 country code and city/district, used to organize the global directory by location.",
  primaryKeyPropertyApiName: "receiptKey",
  titlePropertyApiName: "receiptKey",
  implementsInterfaces: interfaceMapping,
  properties: {
    receiptKey: str(),
    countryCode: str(),
    cityName: str(),
    districtName: str(),
    recordCount: int(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResidentEntry = defineObject({
  apiName: "ResidentEntry",
  displayName: "Resident Entry",
  pluralDisplayName: "Resident Entrys",
  description: "A resident-level aggregation record used for the resident.cljk pipeline, grouping businesses by local administrative divisions.",
  primaryKeyPropertyApiName: "residentKey",
  titlePropertyApiName: "residentKey",
  implementsInterfaces: interfaceMapping,
  properties: {
    residentKey: str(),
    regionCode: str(),
    populationEstimate: int(),
    lastRefreshedAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellDefinition = defineObject({
  apiName: "CellDefinition",
  displayName: "Cell Definition",
  pluralDisplayName: "Cell Definitions",
  description: "A definition of a processing cell in the Clojure CLI pipeline, describing a unit of computation or data transformation.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    cellName: str(),
    inputSource: str(),
    outputTarget: str(),
    isActive: bool(),
    matchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkClassifiedByIsgyo = defineLink({
  apiName: "classifiedByIsgyo",
  one: {
    object: objEigyoRecord,
    metadata: {
      apiName: "classifiedRecords",
      displayName: "classifiedRecords",
      pluralDisplayName: "classifiedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIsgyoClassification,
    metadata: {
      apiName: "classification",
      displayName: "classification",
      pluralDisplayName: "classification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatchedToBlueprint = defineLink({
  apiName: "matchedToBlueprint",
  one: {
    object: objEigyoRecord,
    metadata: {
      apiName: "blueprintMatches",
      displayName: "blueprintMatches",
      pluralDisplayName: "blueprintMatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintMatch,
    metadata: {
      apiName: "matchedRecord",
      displayName: "matchedRecord",
      pluralDisplayName: "matchedRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIndexedUnderReceipt = defineLink({
  apiName: "indexedUnderReceipt",
  one: {
    object: objEigyoRecord,
    metadata: {
      apiName: "indexedRecords",
      displayName: "indexedRecords",
      pluralDisplayName: "indexedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReceiptEntry,
    metadata: {
      apiName: "receiptEntry",
      displayName: "receiptEntry",
      pluralDisplayName: "receiptEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAggregatedInResident = defineLink({
  apiName: "aggregatedInResident",
  one: {
    object: objEigyoRecord,
    metadata: {
      apiName: "residentEntries",
      displayName: "residentEntries",
      pluralDisplayName: "residentEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResidentEntry,
    metadata: {
      apiName: "aggregatedRecord",
      displayName: "aggregatedRecord",
      pluralDisplayName: "aggregatedRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessedByCell = defineLink({
  apiName: "processedByCell",
  one: {
    object: objBlueprintMatch,
    metadata: {
      apiName: "processingCells",
      displayName: "processingCells",
      pluralDisplayName: "processingCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellDefinition,
    metadata: {
      apiName: "processedMatch",
      displayName: "processedMatch",
      pluralDisplayName: "processedMatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "matchId",
});

export const actionRegisterEigyoRecord = defineCreateObjectAction({
  objectType: objEigyoRecord,
  apiName: "register-eigyo-record",
  displayName: "Register Eigyo Record",
  description: "Register a new business entity from an OpenStreetMap declaration into the directory, mapping its declared facets to the record schema.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    osmUrl: reqStr(),
    site: reqStr(),
    hasEmail: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyByIsic = defineCreateObjectAction({
  objectType: objEigyoRecord,
  apiName: "classify-by-isic",
  displayName: "Classify by ISIC",
  description: "Assign an ISIC classification to an EigyoRecord based on the OSM-declared industry tags, without inferring from name or URL.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    osmUrl: reqStr(),
    site: reqStr(),
    hasEmail: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMatchToBlueprint = defineCreateObjectAction({
  objectType: objBlueprintMatch,
  apiName: "match-to-blueprint",
  displayName: "Match to Blueprint",
  description: "Compute a blueprint match between an EigyoRecord and a cloud-itonami blueprint, producing a scored alignment record.",
  status: "active",
  parameterConfiguration: {
    matchId: reqStr(),
    blueprintId: reqStr(),
    matchScore: reqDbl(),
    isConfirmed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshReceiptEntry = defineCreateObjectAction({
  objectType: objReceiptEntry,
  apiName: "refresh-receipt-entry",
  displayName: "Refresh Receipt Entry",
  description: "Update the record count and metadata for a geographic receipt entry after new EigyoRecords have been indexed.",
  status: "active",
  parameterConfiguration: {
    receiptKey: reqStr(),
    countryCode: reqStr(),
    cityName: reqStr(),
    districtName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmBlueprintMatch = defineCreateObjectAction({
  objectType: objBlueprintMatch,
  apiName: "confirm-blueprint-match",
  displayName: "Confirm Blueprint Match",
  description: "Manually confirm a computed blueprint match, marking it as verified for downstream pipeline use.",
  status: "active",
  parameterConfiguration: {
    matchId: reqStr(),
    blueprintId: reqStr(),
    matchScore: reqDbl(),
    isConfirmed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateProcessingCell = defineCreateObjectAction({
  objectType: objCellDefinition,
  apiName: "activate-processing-cell",
  displayName: "Activate Processing Cell",
  description: "Toggle a processing cell definition to active or inactive state within the Clojure CLI pipeline.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    cellName: reqStr(),
    inputSource: reqStr(),
    outputTarget: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
