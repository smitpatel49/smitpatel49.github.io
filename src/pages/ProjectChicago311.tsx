import { CaseStudyPage, Block, Stats, DataTable, Steps, Bullets, DashboardLink } from '../components/CaseStudy'
import { chicagoNotice } from '../data/chicagoNotice'

export default function Page() {
  return (
    <CaseStudyPage slug='chicago-311'
      lede='A data and business analysis case study that makes the denominator, observation clock and outcome definition visible before drawing a conclusion.'
      summary={{
        problem: 'Build trustworthy service-demand reporting and a traceable proposed workflow without treating latest source statuses as historical events or staff effort.',
        approach: 'Immutable observations, strict validation, PostgreSQL marts, SQL/DAX reconciliation, process and requirements design, and a separate fictional queue.',
        result: '183,769 selected source requests; 135 filter scenarios and 5,652 SQL/DAX measure comparisons reconciled across three report models.',
        decision: 'Which data is eligible for each metric, which workflow controls deserve a measured pilot, and what must be validated before claiming benefits.',
        stack: ['Python', 'PostgreSQL', 'SQL', 'Power BI', 'Requirements traceability', 'UAT'],
        data: {
          synthetic: 'original fictional cases and explicit hypothetical effort assumptions; no City requests enter the workflow prototype.',
          real: '2025 creations for three selected Chicago 311 service types, observed in 36 batches on 12 December 2026.',
        },
      }}>
      <Block title='What the numbers actually represent'>
        <Stats items={[
          { value: '183,769', label: 'Selected raw and staged requests' },
          { value: '175,604', label: 'Timing-eligible requests; operational eligibility is assessed separately' },
          { value: '135', label: 'Verified SQL/DAX filter scenarios' },
          { value: '3,457', label: 'Wider observation warning records retained' },
        ]} />
        <p>The cohort covers Graffiti Removal Request, Street Light Out Complaint and Abandoned Vehicle Complaint created during 2025. It is a selected creation cohort observed later, not a historical lifecycle, atomic snapshot, total City demand or total City backlog.</p>
        <DataTable head={['Timing-eligible outcome', 'Original smoke', 'Wider cohort']} rows={[
          ['Completed (administrative)', 240, '173,046'],
          ['Canceled (administrative)', 9, 837],
          ['Open (observed)', 2, '1,721'],
          ['Total timing eligible', 251, '175,604'],
        ]} />
        <p>Completed and Canceled remain separate. Administrative closure does not verify work performed. The original smoke contains 257 raw/staged rows and four modification-before-closure warnings: three Completed, one Canceled. Those four and the wider 3,457 warnings are different observations and are never added.</p>
      </Block>

      <Block title='From business definitions to governed reporting'>
        <Steps items={[
          { title: 'Define', text: 'Document the source contract, status mapping, observation clocks, metric grains and denominators. Keep unknown inputs distinct from false and zero.' },
          { title: 'Acquire and validate', text: 'Retain immutable public CSV observations with query windows, counts, hashes and READY manifests. Failed transport or parsing never becomes a valid observation.' },
          { title: 'Model', text: 'Load isolated PostgreSQL schemas and reconcile raw, staged, operational, timing and threshold counts. Excluded records remain visible in the appropriate denominator.' },
          { title: 'Verify', text: 'Check Power BI against SQL under empty, conflicting, month, service-type, outcome and illustrative-policy filters. Leave unconfigured breach rates blank.' },
          { title: 'Design and test', text: 'Trace process gaps into a proposed future-state workflow, specification and acceptance cases, then exercise original fictional cases in a separate queue.' },
        ]} />
        <p>Three native data-only refresh/save/fresh-reopen checks passed during the independent environment rebuild. Actual Desktop DAX matched SQL in 37 smoke, 67 wider and 31 synthetic scenarios. The rebuild also passed 288 analytical tests, 20 workflow regression tests and 27 formal technical cases. These are technical execution results, not City stakeholder acceptance.</p>
      </Block>

      <Block title='A separate workflow with an audit trail'>
        <p>The original synthetic prototype models classification, ownership, optimistic versioning, retries, cancellation, reopening and independent verification. A resolution proposal and a verified completion are different events; reopening retains the prior episode.</p>
        <DataTable head={['Synthetic reporting grain', 'Completed', 'Canceled', 'Nonterminal']} rows={[
          ['Current cases (10 cases)', 2, 2, 6],
          ['Historical episodes (11 episodes)', 2, 3, 6],
        ]} />
        <p>The fixture has 39 events and 39 matched operations. Its UTC timestamps and sequence rules are separate from the source's floating-clock observations. No City rows are cloned into the queue and no City operational endpoints are called.</p>
      </Block>

      <Block title='The business case keeps benefits modeled'>
        <DataTable head={['Assumption case', 'First-year net modeled effort']} rows={[
          ['Low', '-134.125 hours'], ['Base', '-28.5 hours'], ['High', '+88.875 hours'],
        ]} />
        <p>The model assumes 500 requests per month and explicitly accounts for uptake, a ramp, time reduction, setup, training, QA and maintenance. Negative balances are retained. Only the high case reaches a nonnegative cumulative balance within the horizon, at month 6.</p>
        <p>These are hypothetical effort balances, not measured savings, cash ROI, staff reductions or causal effects. The next business decision would require measured touch time, adoption, quality and implementation effort. The saved workbook validates required inputs and shows n.a. for sensitivity reductions outside the selected baseline bounds.</p>
      </Block>

      <Block title='Explore the evidence'>
        <DashboardLink href='/dashboards/chicago-311.html' label='Chicago 311 evidence replay' note='Offline aggregate filters, original fictional command histories and low/base/high model results. It does not query the City or change a live queue.' />
        <p><a className='underline' href='https://github.com/smitpatel49/chicago-311-service-analytics' target='_blank' rel='noreferrer'>View the sanitized source and verification summaries on GitHub</a>.</p>
        <p>Raw observations, per-record exports, credentials, report caches, backups, local owner records and machine-specific private release files are excluded. Exact historical reproduction requires the retained observations; a new download is a new observation and can return different counts.</p>
      </Block>

      <Block title='Scope, role and limitations'>
        <Bullets items={[
          'Owner-guided independent portfolio implementation developed with Codex assistance. Genuine City stakeholder discovery was not performed; the workflow is proposed and synthetic.',
          'Floating source clocks support nominal calendar-day analysis; upstream DST meaning remains unresolved. The 36 observation batches are not atomic.',
          'No official SLA is configured. Illustrative policy thresholds are disconnected assumptions, and missing rates remain blank.',
          'Native Excel recalculation and optional workflow reset were not exercised. Prior owner self-review is scoped private local technical acceptance, not City endorsement or production approval.',
          'All published benefits remain modeled; this project does not establish achieved savings or a causal operational improvement.',
        ]} />
      </Block>

      <Block title='Official source and publisher notice'>
        <p>Source: <a className='underline' href='https://data.cityofchicago.org/Service-Requests/311-Service-Requests/v6vf-nfxy' target='_blank' rel='noreferrer'>City of Chicago, 311 Service Requests (v6vf-nfxy)</a>. The source is governed by the <a className='underline' href='https://www.chicago.gov/city/en/narr/foia/data_disclaimer.html' target='_blank' rel='noreferrer'>publisher terms</a>; no unrestricted data license or City endorsement is claimed.</p>
        <p className='text-xs opacity-80'>{chicagoNotice}</p>
      </Block>
    </CaseStudyPage>
  )
}
