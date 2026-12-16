import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEigyoRecord = defineObject({
  apiName: "EigyoRecord",
  displayName: "Business Record",
  pluralDisplayName: "Business Records",
  description: "A single business entity declared in OpenStreetMap, mapped to ISIC classification. Holds only presence flags for contact channels, never raw values.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    osmUrl: str(),
    site: str(),
    isicCode: str(),
    hasEmail: bool(),
    hasPhone: bool(),
    observedAt: ts(),
    runId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIshikiClassification = defineObject({
  apiName: "IshikiClassification",
  displayName: "ISIC Classification",
  pluralDisplayName: "ISIC Classifications",
  description: "An ISIC industry classification code with its label and hierarchy level, used to categorize business records.",
  primaryKeyPropertyApiName: "classificationId",
  titlePropertyApiName: "classificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    classificationId: str(),
    labelJa: str(),
    labelEn: str(),
    hierarchyLevel: int(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintMatch = defineObject({
  apiName: "BlueprintMatch",
  displayName: "Blueprint Match",
  pluralDisplayName: "Blueprint Matchs",
  description: "A record of how a business record aligns with a cloud-itonami-isic-NNNN blueprint, including match confidence and governance status.",
  primaryKeyPropertyApiName: "matchId",
  titlePropertyApiName: "matchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    matchId: str(),
    blueprintId: str(),
    matchConfidence: dbl(),
    reviewedAt: ts(),
    entityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShuzokuRegion = defineObject({
  apiName: "ShuzokuRegion",
  displayName: "Region",
  pluralDisplayName: "Regions",
  description: "A geographic region (country or sub-national area) used to scope business records and blueprint applicability.",
  primaryKeyPropertyApiName: "regionId",
  titlePropertyApiName: "regionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    regionId: str(),
    regionNameJa: str(),
    regionNameEn: str(),
    populationEstimate: int(),
    entityId: str(),
    matchId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShuushuuRun = defineObject({
  apiName: "ShuushuuRun",
  displayName: "Collection Run",
  pluralDisplayName: "Collection Runs",
  description: "A single execution of the OSM data collection pipeline, tracking scope, duration, and results.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    startedAt: ts(),
    completedAt: ts(),
    recordsCollected: int(),
    isicMappedCount: int(),
    runStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEigyoHasIshiki = defineLink({
  apiName: "eigyoHasIshiki",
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
    object: objIshikiClassification,
    metadata: {
      apiName: "classification",
      displayName: "classification",
      pluralDisplayName: "classification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEigyoHasBlueprintMatch = defineLink({
  apiName: "eigyoHasBlueprintMatch",
  one: {
    object: objEigyoRecord,
    metadata: {
      apiName: "matchedRecords",
      displayName: "matchedRecords",
      pluralDisplayName: "matchedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintMatch,
    metadata: {
      apiName: "match",
      displayName: "match",
      pluralDisplayName: "match",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEigyoInRegion = defineLink({
  apiName: "eigyoInRegion",
  one: {
    object: objEigyoRecord,
    metadata: {
      apiName: "residentRecords",
      displayName: "residentRecords",
      pluralDisplayName: "residentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShuzokuRegion,
    metadata: {
      apiName: "region",
      displayName: "region",
      pluralDisplayName: "region",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintMatchInRegion = defineLink({
  apiName: "blueprintMatchInRegion",
  one: {
    object: objBlueprintMatch,
    metadata: {
      apiName: "applicableMatches",
      displayName: "applicableMatches",
      pluralDisplayName: "applicableMatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShuzokuRegion,
    metadata: {
      apiName: "regionRef4",
      displayName: "regionRef4",
      pluralDisplayName: "regionRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "matchId",
});

export const linkShuushuuRunProduced = defineLink({
  apiName: "shuushuuRunProduced",
  one: {
    object: objShuushuuRun,
    metadata: {
      apiName: "collectedRecords",
      displayName: "collectedRecords",
      pluralDisplayName: "collectedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEigyoRecord,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "eigyoListToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "eigyoListGovernedRecords",
      displayName: "eigyoListGovernedRecords",
      pluralDisplayName: "eigyoListGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEigyoRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "eigyoListToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "eigyoListDomainItems",
      displayName: "eigyoListDomainItems",
      pluralDisplayName: "eigyoListDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEigyoRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterEigyoRecord = defineCreateObjectAction({
  objectType: objEigyoRecord,
  apiName: "register-eigyo-record",
  displayName: "Register Business Record",
  description: "Create a new business record from an OSM observation, enforcing that no contact values are stored.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    osmUrl: reqStr(),
    site: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMapIsicClassification = defineCreateObjectAction({
  objectType: objEigyoRecord,
  apiName: "map-isic-classification",
  displayName: "Map ISIC Classification",
  description: "Assign or update the ISIC classification for a business record based on OSM tag mapping.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    osmUrl: reqStr(),
    site: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviewBlueprintMatch = defineCreateObjectAction({
  objectType: objBlueprintMatch,
  apiName: "review-blueprint-match",
  displayName: "Review Blueprint Match",
  description: "Approve, reject, or expire a blueprint match after governance review.",
  status: "active",
  parameterConfiguration: {
    matchId: reqStr(),
    blueprintId: reqStr(),
    matchConfidence: reqDbl(),
    reviewedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateShuushuuRun = defineCreateObjectAction({
  objectType: objShuushuuRun,
  apiName: "initiate-shuushuu-run",
  displayName: "Initiate Collection Run",
  description: "Start a new OSM data collection run scoped to a region and ISIC code set.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    recordsCollected: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteShuushuuRun = defineCreateObjectAction({
  objectType: objShuushuuRun,
  apiName: "complete-shuushuu-run",
  displayName: "Complete Collection Run",
  description: "Mark a collection run as completed and record final counts.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    recordsCollected: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
