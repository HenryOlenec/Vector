# Integrations — <Client>

> Per-project integration architecture + patterns. Document each integration this engagement touches. Firm-wide patterns are listed below as defaults; project-specific overrides go in the per-integration sections.

---

## Per-integration documentation

Add a section for each integration on this project. Skeleton:

### Integration: <Name>

- **Direction:** one-way (SF→ext / ext→SF) or bidirectional
- **Frequency:** real-time / near-real-time / batch (interval)
- **Volume:** records per <window>
- **Pattern:** (per the patterns below — API-Led / Event-Driven / Batch / Middleware / Point-to-Point)
- **Authentication:** OAuth 2.0 (which flow) / JWT / API key / Basic / Named Credentials with External Credentials
- **Endpoints:** <list>
- **Error handling:** retry strategy, logging destination, notification path
- **Rate limits / API quotas on the external system:** <values>
- **SLAs:** response time, availability
- **Compliance:** GDPR / HIPAA / PCI / SOX if any apply

---

## Choosing the right pattern

Five enterprise patterns. Pick one per integration; mixing patterns adds debt.

| Pattern | When | Tech |
|---|---|---|
| **API-Led Connectivity** | External system has strong API support + low latency requirements | Salesforce Platform Events, Flow External Services, MuleSoft |
| **Event-Driven** | Async + decoupled communication; external system subscribes to events | Platform Events, Streaming API |
| **Batch Data Processing** | Large data volumes processed periodically | Salesforce Bulk API, Data Loader |
| **Middleware-Based** | Data transformation, orchestration, or enrichment; multiple sources | MuleSoft, Kingswaysoft |
| **Point-to-Point** | Simple direct connection; minimal transformation; low latency | Apex HTTP Callouts, External Services, Named Credentials |

### Decision shortcut

| Question | Pattern |
|---|---|
| Instant updates required? | API-Led Connectivity |
| Respond to changes in real-time? | Event-Driven Architecture |
| High data volumes? | Batch Data Processing |
| Data transformation / orchestration required? | Middleware-Based |
| Simple, direct connection sufficient? | Point-to-Point |

---

## Authentication — SMBHD defaults

### Named Credentials + External Credentials

**Default for everything that integrates with SF.** Don't put endpoints or auth details directly in Apex.

- **Named Credentials** — endpoint + auth config; abstracts auth from code
- **External Credentials** — newer; further decouples sensitive credential data; use in tandem for security

### Client Credentials Flow (server-to-server)

**Default for SMBHD internal SF APIs** (where one SF org or service calls another with no user in the loop).

Setup pattern:
1. **Connected App** — Setup → App Manager → New Connected App
   - Enable OAuth Settings; set Callback URL (org domain works); OAuth scopes typically include "Perform requests at any time", "Access the Salesforce API Platform", "Manage user data via APIs"
   - Enable Client Credentials Flow; capture Client ID + Client Secret
   - Configure Client Credentials running user (post-save)
   - Pre-authorize admin-selected profiles / permission sets
2. **External Credential** — Setup → Named Credentials → External Credentials → New
   - Authentication Protocol: OAuth 2.0
   - Authentication Flow Type: Client Credentials with Client Secret
   - Identity Provider URL: `<Org domain>/services/oauth2/token`
   - Principal: paste Client ID + Client Secret
   - Grant access via perm set
3. **Named Credential** — Setup → Named Credentials → New
   - Endpoint URL: `<Org domain>` (e.g., `https://smbhd.my.salesforce.com`)
   - Select the External Credential
4. **Apex usage:**
   ```apex
   HttpRequest req = new HttpRequest();
   req.setEndpoint('callout:Internal_REST/internal/api/endpoint');
   req.setMethod('GET');
   Http http = new Http();
   HTTPResponse res = http.send(req);
   ```

### Other OAuth 2.0 flows

- **Authorization Code Flow** — user-in-the-loop integrations (e.g., user logs into external system; SF makes calls on their behalf)
- **JWT Bearer Flow** — server-to-server with private-key signing (alternative to Client Credentials; useful when external system requires JWT)
- **Refresh Token** — for long-lived integrations after initial Auth Code

### When NOT to use OAuth

- API keys for systems that don't support OAuth — store in Named Credentials as a custom header
- Basic Auth only for trusted internal systems with no OAuth option (rare; flag for Architect review)

---

## Error handling

- **Retry strategy** — exponential backoff for transient failures; cap retries; dead-letter after N attempts
- **Logging** — Nebula Logger by default (per [[architecture/coding-standards]] — Frameworks section). Project-specific extensions to logging documented per-integration above.
- **Notifications** — critical failures notify the pod's DM + the project's Architect. Define the "critical failure" threshold per-integration.

---

## Performance + scalability

- **Caching** — for read-heavy integrations, evaluate caching on the SF side to reduce API calls
- **Bulk + batch endpoints** — prefer bulk operations over many small calls
- **Concurrency / throttling** — respect the external system's limits; track quota usage
- **SLAs** — capture response-time SLAs per integration; align retry behavior to SLA expectations

---

## Compliance

When the integration touches regulated data:

| Regulation | Applies if |
|---|---|
| HIPAA | PHI flows through |
| GDPR | EU resident PII flows through |
| PCI | Cardholder data flows through |
| SOX | Financial records flow through |

Compliance check happens in the [[architecture/ai-strategy]] section + [[security/]] section. Integration design must reflect what the compliance constraints require (encryption at rest + in transit, audit logging, data residency, etc.).

---

## What NOT to do

- Don't put endpoints / credentials in Apex code
- Don't roll your own auth — use Named Credentials + Connected App
- Don't deploy production integrations without testing in a sandbox first
- Don't mix patterns mid-integration without good reason — pick one and stick with it
- Don't use SECURITY_ENFORCED for any SOQL in the integration code path (per coding-standards)

---

## Project-specific integration backlog

<!-- List integrations this engagement will touch:
- Integration A
- Integration B
-->
