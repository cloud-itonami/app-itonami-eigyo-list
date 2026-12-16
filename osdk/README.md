<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-eigyo-list — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-eigyo-list-v1`
- **Display Name**: Eigyo List — Global Business Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `eigyoListToRepositoryAnchor` -> `gov.RepositoryAnchor`, `eigyoListToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `EigyoRecord` (PK: `entityId`) — A single business entity declared in OpenStreetMap, mapped to ISIC classification. Holds only presence flags for contact channels, never raw values.
- `IshikiClassification` (PK: `classificationId`) — An ISIC industry classification code with its label and hierarchy level, used to categorize business records.
- `BlueprintMatch` (PK: `matchId`) — A record of how a business record aligns with a cloud-itonami-isic-NNNN blueprint, including match confidence and governance status.
- `ShuzokuRegion` (PK: `regionId`) — A geographic region (country or sub-national area) used to scope business records and blueprint applicability.
- `ShuushuuRun` (PK: `runId`) — A single execution of the OSM data collection pipeline, tracking scope, duration, and results.
