// Texts of the home page of the old site (Elementor page 2370), English originals.
// German / Italian come from the TranslatePress dictionaries through t() (key = English text node).

export const SERVICES = [
  {
    title: 'KYC/Compliance Solutions',
    text: 'Comprehensive tools and services designed to streamline your Know Your Customer (KYC) processes and ensure adherence to regulatory compliance standards.',
  },
  {
    title: 'KYT (Know Your Transaction) Tools',
    text: 'Advanced analytics and monitoring solutions that provide real-time transaction insights, enabling enhanced due diligence and fraud detection.',
  },
  {
    title: 'Payment Solution Consultancy',
    text: 'Expert guidance on selecting and integrating the most effective payment solutions tailored to your business needs, ensuring secure and efficient transaction processing.',
  },
  {
    title: 'Legal Entity Registration Assistance',
    text: 'Professional support for registering legal entities, simplifying the process of establishing a legal business presence in desired jurisdictions.',
  },
  {
    title: 'Marketing Services',
    text: 'Strategic marketing solutions that elevate your brand, enhance customer engagement, and drive growth tailored to your specific market and business goals.',
  },
  {
    title: 'Audit Services',
    text: 'Comprehensive auditing services to evaluate financial statements, internal controls, and operational efficiencies, providing insights for informed decision-making.',
  },
  {
    title: 'Reporting and KPI Structuring',
    text: 'Customised reporting frameworks and key performance indicator (KPI) structuring to accurately measure business performance and drive strategic improvements.',
  },
  {
    title: 'HR & Outsourcing Services',
    text: 'Full-spectrum human resources and outsourcing services, from talent acquisition to outsourced staff management, designed to optimise operational efficiency and resource allocation.',
  },
];

export const VALUES = [
  { title: 'Sustainability', text: 'Optimized and customized AML and KYC procedures' },
  { title: 'Complexity', text: 'Full range of due diligence and risk management services' },
  { title: 'Awareness', text: 'Deep understanding of regulatory requirements and compliance.' },
];

export const KYC_SLIDES = ['761-551-1-2', '761-551-2-2', '761-551-3-1', '761-551-4-1', '761-551-5-2', '761-551-6-1'];

export const BENEFITS = [
  // width = text width on the old page (the columns had different paddings)
  { title: 'Fast Onboarding', text: "Quick introduction and focus on the client's business", width: 245 },
  { title: 'CRM Management', text: 'Competent business conduct in your CRM', width: 260 },
  { title: 'Dedicated Manager', text: 'Provision of personal manager services', width: 245 },
  { title: 'Crypto Checks', text: 'Compliance, Risk Assessment, Transaction Monitoring', width: 255 },
];

// FAQ answers: blocks of the accordion content (p = paragraph, gap = the empty &nbsp; paragraph,
// ul / ol = list, b = bold caption; the <br><br> after a text become a gap).
// A paragraph given as an array is one block made of separate text nodes (separate TranslatePress keys).
export type Block = { p: string | string[] } | { gap: true } | { ul: string[] } | { ol: string[] } | { b: string };

export const FAQ: { q: string; a: Block[] }[] = [
  {
    q: 'What does the onboarding process consist of?',
    a: [
      { p: 'To provide the best experience, we need to clarify with you such information:' },
      { gap: true },
      {
        ul: [
          'Company legal and brand name',
          'Type of your business (EMI, PSP, Crypto Exchange)',
          'Regulation type and jurisdiction',
          'CRM Platform provider',
          'AML and Compliance procedures and process description',
          'Software tools used to verify customers and transactions',
        ],
      },
      { p: 'The onboarding process takes up to 5 business days (in main EU jurisdictions).' },
    ],
  },
  {
    q: 'What is compliance, and what is it for?',
    a: [
      {
        p: [
          'Сompliance is a grouping of requirements that organizations with authority to process transactions must adhere to for their protection and customers.',
          'The right to process transactions worth millions (or billions) of dollars must be accompanied by a responsibility to ensure that companies protect themselves and those on whose behalf they process payments from fraud and questionable practices.',
        ],
      },
      { gap: true },
      { b: 'COMPLIANCE REQUIREMENTS:' },
      { gap: true },
      { ol: ['PCI-DSS Level 1', 'KYC', 'AML Programs'] },
    ],
  },
  {
    q: 'What are AML policy and procedures?',
    a: [
      {
        p: 'The Anti Money Laundering policies and procedures are the scopes of terms and actions any company working on the market should accomplish to prevent its partners and transactions from being suspected as money laundry.',
      },
      { gap: true },
      {
        p: 'Green Leaf is looking for highly qualified professionals who perform due diligence to prevent and combat the threat of money laundering. The implemented electronic system documents and verifies the identity of customers, track all transactions and maintains detailed records.',
      },
      { gap: true },
      {
        p: 'Specialists selected by Green Leaf for its customers carefully monitor suspicious and large-scale activities and transactions and promptly report these activities to client companies. The international legal framework provides legal protection for providers of such information to maintain the integrity of monitoring systems and business security.',
      },
    ],
  },
  {
    q: 'What is Due Diligence?',
    a: [
      {
        p: "Due Diligence is a comprehensive study of the company's activities, a complete check of its financial condition and market position, identification and assessment of its risks.",
      },
      { gap: true },
      {
        p: "Due Diligence is an effective method of identifying and reducing risks to obtain high-quality protection of the parties' interests in the transaction. Green Leaf will find specialists for you who will conduct a thorough analysis of internal documentation tax and financial statements, taking into account the requirements of the law and current law enforcement practice.",
      },
      { gap: true },
      { p: 'Experts will provide a practical methodology for conducting Due Diligence services based on conducting various types of this procedure.' },
    ],
  },
  {
    q: 'KYC checks. What is it, and why?',
    a: [
      { p: 'KYC (Know Your Client) - is a mandatory identity verification process required to open or exchange an account.' },
      { p: 'KYC aims to protect financial institutions from illegal and fraudulent use of the services they provide.' },
      { p: 'KYC helps prevent crime. Therefore, you can request customer details during the registration process, even before making financial transactions.' },
      { gap: true },
      { b: 'WHY DO YOU NEED KYC:' },
      { gap: true },
      {
        ul: [
          "To identify and understand the essence of the counterparty's activities.",
          'To determine the cooperation with the financial institution and with what instruments.',
          "To the security service - to determine the degree of risk of the client's involvement in illegal activities.",
          'To determine the type and number of transactions for a specific client.',
          'To track unusual customer transactions.',
        ],
      },
      {
        p: "Any licensed financial institution is required to conduct KYC verification. It is an essential element in the struggle against money laundering and other financial crimes. After verification, it will become easier to track clients' money transactions and identify violations.",
      },
    ],
  },
];

export const FAMILY = [
  'We work with many companies in the FinTech industry. We love what we do and do our best to get as many great, reliable, and sustainable partners as we can.',
  'We are building not just a connection network but a business family of people and projects who want to grow together and keep the industry clean and satisfying for both customers and providers.',
  'And we clearly understand that one of the hardest parts of building the business in FinTech (and not only) is finding trusted, reliable partners to help each other grow.',
  'As you are coming to our business family, we will be glad to share with you not only our services, expertise, and work but our connections too.',
];
