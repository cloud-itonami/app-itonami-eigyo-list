export const REPO_FULL_NAME = "cloud-itonami/app-itonami-eigyo-list" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-eigyo-list-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.eigyolist" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEigyoList" as const;
export const ONTOLOGY_DISPLAY_NAME = "Eigyo List — Global Business Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the global business directory assembled from OpenStreetMap declarations, matched against ISIC codes and cloud-itonami blueprints, serving as a targeting index rather than a contact databa" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "IsgyoClassification": "isicCode",
  "BlueprintMatch": "matchId",
  "ReceiptEntry": "receiptKey",
  "ResidentEntry": "residentKey",
  "CellDefinition": "cellId"
} as const;
export const ACTION_BINDINGS = {
  "register-eigyo-record": {
    "objectType": "EigyoRecord",
    "primaryKey": "entityId"
  },
  "classify-by-isic": {
    "objectType": "EigyoRecord",
    "primaryKey": "entityId"
  },
  "match-to-blueprint": {
    "objectType": "BlueprintMatch",
    "primaryKey": "matchId"
  },
  "refresh-receipt-entry": {
    "objectType": "ReceiptEntry",
    "primaryKey": "receiptKey"
  },
  "confirm-blueprint-match": {
    "objectType": "BlueprintMatch",
    "primaryKey": "matchId"
  },
  "activate-processing-cell": {
    "objectType": "CellDefinition",
    "primaryKey": "cellId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
