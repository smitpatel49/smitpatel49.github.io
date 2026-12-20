import { CaseStudyPage, Block, Stats, DataTable, Steps, Bullets, DashboardLink } from '../components/CaseStudy'

export default function Page() {
  return (
    <CaseStudyPage slug='olist'
      lede='A historical Olist case study connecting delivery performance, financial exceptions and data coverage to a clear business decision.'
      summary={{
        problem: 'Assess delivery promises and payment differences without double counting orders, treating missing totals as zero or confusing data gaps with financial loss.',
        approach: 'Immutable source observations, contract-driven Python validation, independent item/payment aggregation, PostgreSQL marts and SQL-verified Power BI reporting.',
        result: '99,441 orders retained; 96,470 timing-eligible deliveries and 98,665 financially comparable orders, with all eight date warnings preserved.',
        decision: 'Prioritize delay-tail investigation and separate financial review queues, with coverage controls and a prospective measurement plan.',
        stack: ['Python', 'SQL', 'PostgreSQL', 'Power BI', 'Data quality', 'Business analysis'],
        data: {
          synthetic: 'original fictional fixtures exercise validation and failure cases; their results are separate from the historical Olist findings.',
          real: 'Olist Brazilian E-Commerce Public Dataset, recorded version 2, updated 1 October 2021; historical 2016–2018 orders. Four core source files form the analytical MVP.',
        },
      }}>
      <Block title='What the analysis establishes'>
        <Stats items={[
          { value: '99,441', label: 'Historical orders retained' },
          { value: '93.23%', label: 'On time: 89,936 of 96,470 timing-eligible deliveries' },
          { value: '303', label: 'Mismatches among 98,665 financially comparable orders' },
          { value: '8', label: 'Original delivery-date warnings preserved' },
        ]} />
        <p>The delivery and financial populations answer different questions. Timing requires delivered status and valid, chronologically consistent dates. On-time performance compares calendar dates; it does not measure elapsed working hours or staff effort.</p>
        <DataTable head={['Measure and population', 'Verified result']} rows={[
          ['Late deliveries / timing eligible', '6,534 / 96,470 (6.77%)'],
          ['At least 15 days late / late orders', '1,384 / 6,534 (21.18%)'],
          ['Late-only P90', '22 calendar days'],
          ['Mismatches / financially comparable', '303 / 98,665 (0.31%)'],
          ['Unknown item or payment totals / all orders', '776 / 99,441'],
        ]} />
        <p>These are historical descriptive results. They do not establish current Olist performance, a cause of delay, profit, financial loss or achieved savings.</p>
      </Block>

      <Block title='Eligibility and missing data remain explicit'>
        <p>Delivery timing excludes 2,971 orders: 2,963 non-delivered orders and eight delivered orders with missing dates. All eight warning records remain unchanged and outside timing; all eight remain financially complete.</p>
        <DataTable head={['Delivery / financial eligibility', 'Orders']} rows={[
          ['Timing eligible / financially complete', '96,469'],
          ['Timing eligible / financially incomplete', '1'],
          ['Timing ineligible / financially complete', '2,196'],
          ['Timing ineligible / financially incomplete', '775'],
          ['All orders', '99,441'],
        ]} />
        <p>The one timing-eligible order with missing payment stays in delivery analysis. The 776 unknown-total orders comprise 775 with unknown item totals and one with unknown payment. Missing money remains unknown. A financial mismatch requires both complete totals and an absolute difference greater than BRL 0.01; exactly ±0.01 is within tolerance.</p>
      </Block>

      <Block title='From source contract to business decision'>
        <Steps items={[
          { title: 'Acquire and preserve', text: 'Record the official source version, update date, archive/file hashes and immutable observations. Nine files were acquired; only orders, customers, items and payments are validated for the analytical MVP.' },
          { title: 'Validate', text: 'Check fields, keys and cross-file relationships. Reject every member of an unresolved duplicate group and retain source/rejected-child counts before calculating complete totals.' },
          { title: 'Model', text: 'Aggregate items and payments independently to the order grain before joining them. Payment installments describe a payment and never multiply its value.' },
          { title: 'Verify reporting', text: 'Reconcile filtered SQL counts with native Power BI DAX across six selections, including empty and reset cases. Keep warning coverage and the timing/financial cross-population visible.' },
          { title: 'Frame the decision', text: 'Document proposed review priorities, hypothetical owner roles, measurement needs and limitations. Distinguish an investigation justified by the data from an intervention effect that has not been measured.' },
        ]} />
      </Block>

      <Block title='Three proposed priorities'>
        <Bullets items={[
          'Investigate the long delivery-delay tail. Start with the 1,384 orders at least 15 days late and seek handoff, carrier and case records before selecting an intervention.',
          'Separate financial review queues. Investigate 303 comparable mismatches independently of 776 unknown-total orders; neither queue establishes losses or recoverable cash.',
          'Run coverage and eligibility controls in parallel. Retain all eight warnings, incomplete-total flags and audit counts so a cleaner headline cannot hide missing outcomes.',
        ]} />
        <p>A prospective pilot would need current operational evidence, a contemporaneous comparison and agreed workload, cost and customer guardrails. No pilot or business impact has been measured in this case study.</p>
      </Block>

      <Block title='Verification and reproducibility'>
        <p>The retained 28 November 2026 release records 93 passing tests, including 17 isolated database integration tests; a fresh database rebuild; four byte-identical reporting tables; and 156 native SQL/DAX comparisons across six selections. A separate native PBIP Refresh/save/reopen check passed on the tested Windows host. These are dated historical execution results.</p>
        <p>The public GitHub preparation separately passed 76 offline tests, with 17 database tests skipped. All six original synthetic fixture outcomes matched expectations, including two intentionally invalid inputs. The offline aggregate demo passed 79 browser checks during preparation. These results do not imply a new database or Power BI refresh when this page loads.</p>
        <DashboardLink href='/dashboards/olist.html' label='Olist aggregate evidence replay' note='Explore six retained purchase-month/state selections. Aggregate evidence only; no individual orders, live database queries or imported Power BI data.' />
        <p><a className='underline' href='https://github.com/smitpatel49/ecommerce-olist-analytics' target='_blank' rel='noreferrer'>View source code, synthetic tests and verification records on GitHub</a>. Read the <a className='underline' href='https://github.com/smitpatel49/ecommerce-olist-analytics/blob/main/docs/BUSINESS_DECISION_MEMO.md' target='_blank' rel='noreferrer'>business decision memo</a> for the proposed actions and measurement plan.</p>
      </Block>

      <Block title='Role, scope and limitations'>
        <Bullets items={[
          'Independent portfolio implementation developed with Codex assistance. Proposed owners are hypothetical roles; no stakeholder interviews, business approval or Olist deployment is claimed.',
          'Historical 2016–2018 observations do not describe current operations. Delivered-only comparisons can be selective; no reliable observation cutoff supports open-order aging.',
          'Customer state cannot identify carrier or seller responsibility. Reviews, seller/category extensions and the other five acquired source files remain outside the validated analytical MVP.',
          'Full costs, settlement/refund evidence and verified intervention outcomes are absent. Exceptions are investigation queues; no profit, savings, loss or causal effect is inferred.',
          'Raw inputs, record-level warning identities, credentials, populated reports, caches and backups remain private. Exact historical reproduction needs retained observations; the public no-account path is the aggregate replay and synthetic examples.',
        ]} />
      </Block>

      <Block title='Source attribution and data terms'>
        <p>Source: <a className='underline' href='https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce' target='_blank' rel='noreferrer'>Olist, Brazilian E-Commerce Public Dataset</a>, recorded version 2, updated 1 October 2021 and acquired 26 November 2026. Olist-derived aggregates and adapted analytical narrative retain <a className='underline' href='https://creativecommons.org/licenses/by-nc-sa/4.0/' target='_blank' rel='noreferrer'>CC BY-NC-SA 4.0</a> attribution, noncommercial and share-alike terms.</p>
        <p>Changes include validation, independent item/payment aggregation, eligibility rules, derived measures, grouped selections and analytical commentary. This independent project has no Olist or Kaggle affiliation or endorsement. See the <a className='underline' href='https://github.com/smitpatel49/ecommerce-olist-analytics/blob/main/DATA_NOTICE.md' target='_blank' rel='noreferrer'>source notice</a> and <a className='underline' href='https://github.com/smitpatel49/ecommerce-olist-analytics/blob/main/COPYRIGHT.md' target='_blank' rel='noreferrer'>code and fixture rights</a> for the distinct rights boundaries.</p>
      </Block>
    </CaseStudyPage>
  )
}
