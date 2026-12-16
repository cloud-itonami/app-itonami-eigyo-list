export const REPO_FULL_NAME = "cloud-itonami/app-itonami-eigyo-list" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-eigyo-list-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.eigyolist" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEigyoList" as const;
export const ONTOLOGY_DISPLAY_NAME = "Eigyo List — Global Business Registry" as const;
export const ONTOLOGY_SUMMARY = "A registry of businesses declared in OpenStreetMap, mapped to ISIC codes and cross-referenced against cloud-itonami blueprints, without inferring industry from names or URLs." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "eigyoListToRepositoryAnchor",
    "fromObject": "EigyoRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "eigyoListToCanonicalParent",
    "fromObject": "EigyoRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/eigyo-list-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EigyoRecord": "entityId",
  "IshikiClassification": "classificationId",
  "BlueprintMatch": "matchId",
  "ShuzokuRegion": "regionId",
  "ShuushuuRun": "runId"
} as const;
export const ACTION_BINDINGS = {
  "register-eigyo-record": {
    "objectType": "EigyoRecord",
    "primaryKey": "entityId"
  },
  "map-isic-classification": {
    "objectType": "EigyoRecord",
    "primaryKey": "entityId"
  },
  "review-blueprint-match": {
    "objectType": "BlueprintMatch",
    "primaryKey": "matchId"
  },
  "initiate-shuushuu-run": {
    "objectType": "ShuushuuRun",
    "primaryKey": "runId"
  },
  "complete-shuushuu-run": {
    "objectType": "ShuushuuRun",
    "primaryKey": "runId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
