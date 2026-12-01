// Toolkit section of the old home page: World-Check on top, then ten tool cards.
// A click on a picture opened an Elementor popup (texts below, HTML from the old popups, trusted);
// the names of the first row linked to the vendor sites.
export type ToolBlock = { h: string; link?: string } | { html: string };
// logoWidth: display width of the vendor logo when the old popup scaled it (otherwise its natural size)
export type Tool = { name: string; image: string; url?: string | null; popup: { logo: string; logoWidth?: number; blocks: ToolBlock[] } };

export const WORLD_CHECK: Tool = {
  "name": "World-Check",
  "image": "/images/gl/tools/frame-5.png",
  "popup": {
    "logo": "/images/gl/popups/refinitiv-logo.png",
    "blocks": [
      {
        "html": "<p>World-Check is a database of Politically Exposed Persons (PEPs) and heightened risk individuals and organisations used around the world to help to identify and manage financial, regulatory and reputational risk.</p><p>The world’s trusted and accurate Risk Intelligence source uses intensive research conducted by hundreds of qualified analysts using credible sources of information delivered to your business via partners and platforms. Used by law enforcement agencies, regulators, banks and corporations globally, regionally and locally, World-Check Risk Intelligence supports your Know Your Customer and Third-Party Risk compliance processes, helping you meet your regulatory obligations, make informed decisions, and help prevent your business from inadvertently being used to launder the proceeds of crime or association with corrupt business practices.</p><h6><b>WorldCheck will benefit you by allowing you to better:</b></h6><ul><li>Understand who your customers are</li><li>Understand the nature of hidden threats</li><li>Reveal links to associated individuals and entities</li><li>Highlight cases that require further scrutiny</li></ul><h6><b>Coverage includes:</b></h6><ul><li>Politically exposed persons (PEP), close associates, and family members.</li><li>State-owned entities and state-invested enterprises.</li><li>Global sanctions lists.</li><li>Narrative sanctions (sanctions ownership information).</li><li>Global regulatory and law enforcement lists.</li><li>Adverse media.</li><li>Iran economic interest (IEI).</li><li>UBO.</li><li>Sanctioned securities.</li><li>Vessels information.</li></ul><h6><b>Additional specific data sets available include:</b></h6><ul><li>Marijuana-related business.</li><li>Sanction Sets for payment screening.</li><li>US SAM.</li></ul>"
      }
    ]
  }
};

export const TOOLS: Tool[] = [
  {
    "name": "Chainalysis",
    "image": "/images/gl/tools/frame-9.png",
    "url": "https://www.chainalysis.com/",
    "popup": {
      "logo": "/images/gl/popups/chainalysis-logo.png",
      "blocks": [
        {
          "html": "<h6><b>Building trust in blockchains<br></b></h6><p>Chainalysis provides data, software, services, and research to government agencies, exchanges, financial institutions, and insurance and cybersecurity companies in over 60 countries. This data platform powers investigation, compliance, and risk management tools to solve some of the world’s most high-profile cybercriminal cases and safely grow consumer access to cryptocurrency.</p><h6><b>Compliance software to monitor transactions in real-time:</b></h6><ul><li>Intuitive dashboard</li><li>Actionable alerts </li><li>Real-time updates </li><li>Case management</li><li>User profile view</li><li>Transfer-level data</li><li>Granular data via API</li><li>Customisable parameters</li></ul>"
        },
        {
          "h": "Chainalysis products:"
        },
        {
          "h": "Chainalysis Business Data",
          "link": "https://www.chainalysis.com/"
        },
        {
          "html": "<p>Chainalysis Business Data provides an additional layer of customer intelligence to cryptocurrency businesses, helping them to understand customers better, tailor product offerings, and identify new revenue streams.</p>"
        },
        {
          "h": "Chainalysis KYT",
          "link": "https://www.chainalysis.com/"
        },
        {
          "html": "<p>Chainalysis KYT (Know Your Transaction) combines industry-leading blockchain intelligence, an easy-to-use interface, and a real-time API. It helps organisations reduce manual workflows, stay compliant with local and global regulations, and safely interact with emerging technologies such as DeFi.</p>"
        },
        {
          "h": "Chainalysis Kryptos",
          "link": "https://www.chainalysis.com/"
        },
        {
          "html": "<p>Navigate the cryptocurrency landscape and vet new opportunities. Chainalysis Kryptos provides in depth on-chain metrics of cryptocurrency businesses based on the industry's most trusted blockchain data.</p>"
        },
        {
          "h": "Chainalysis Market Intel",
          "link": "https://www.chainalysis.com/"
        },
        {
          "html": "<p>Chainalysis Market Intel leverages the transparency of the blockchain to provide real-world data and the unique insights needed to conduct cryptocurrency research and make investment decisions.</p>"
        },
        {
          "h": "Chainalysis Reactor",
          "link": "https://www.chainalysis.com/"
        },
        {
          "html": "<p>Explore. Investigate. Take Action. Reactor is the investigation software that connects cryptocurrency transactions to real-world entities. Examine criminal activity, such as the movement of stolen funds and legitimate activity like flash loans and NFT transfers.</p><h6>Supercharge your investigations</h6><p>Chainalysis’ professional services team conducts in-depth cryptocurrency analysis and investigations to deliver customized reporting and case response to clients across financial institutions, cryptocurrency businesses, government agencies, and other verticals.</p><p>The team has the expertise and data access to deliver exceptional analysis supporting a range of investigation scenarios, including exchange hacks, ransomware attacks, complex money laundering techniques, and more.</p>"
        }
      ]
    }
  },
  {
    "name": "HelloSign",
    "image": "/images/gl/tools/frame-10.png",
    "url": "https://www.hellosign.com/",
    "popup": {
      "logo": "/images/gl/popups/Spacing-Markers.png",
      "blocks": [
        {
          "html": "<h6><b>A Simple and Secure Way to Get Documents Signed</b></h6><p>HelloSign allows you to electronically request and add legally binding signatures to any document, from new hire agreements to loans, to NDAs. HelloSign is available in an intuitive web interface, a developer-friendly API, or as a Salesforce add-on.</p><ul><li>Get Documents Signed Fast</li></ul><p>With HelloSign, contracts are signed up to 80% faster than traditional paper-based contracts.</p><ul><li>Improved Completion Rates</li></ul><p>Built-in reminders and advanced signer options significantly improve document completion rates.</p><ul><li>Personalized Signature Requests</li></ul><p>Easily add your company logo, tagline, and custom messaging to stay on-brand with our business plans.</p><h6><b>Templates</b></h6><p>Documents that you send out frequently can be saved as reusable templates. Templates are excellent to speed up the signing process and streamline data entry.</p><h6><b>Audit Trail</b></h6><p>A non-editable Audit Trail is affixed to each signature request to ensure every action is thoroughly tracked and time-stamped. It provides proof of document access, review, and signature.</p><h6><b>Team Management</b></h6><p>Account admins have the power to manage document permissions and configure team settings from a centralized dashboard, keeping everything more organized and secure.</p>"
        },
        {
          "h": "Products:"
        },
        {
          "h": "HelloSign",
          "link": "https://www.hellosign.com/"
        },
        {
          "html": "<p>A robust set of eSignature features used by millions of customers around the world. Get your agreements signed fast and secure, with the features you want.</p><ul><li>Get Documents Signed Fast</li><li>Improved Completion Rates</li><li>Personalized Signature Requests</li></ul>"
        },
        {
          "h": "HELLOSIGN API",
          "link": "https://www.hellosign.com/"
        },
        {
          "html": "<p>Fast, Easy eSignature API Integration.</p><p>Integrate eSignatures into your application in days, not months. </p><ul><li>Fast, Reliable Implementation</li><li>Configurability Comes Standard</li><li>Collect eSignatures Securely</li></ul>"
        },
        {
          "h": "HELLOWORKS",
          "link": "https://www.hellosign.com/"
        },
        {
          "html": "<p>Ditch the PDF with mobile-friendly forms.</p><p>HelloWorks lets you turn PDFs into Mobile Friendly Forms and triple your completion rates.</p><p>HelloWorks is an eSignature solution designed for mobile.</p><ul><li>Improve completion rates</li></ul><p>Transform clunky PDFs into a simple, guided experience - no pinching, no zooming, no headache.</p><ul><li>Immediate access to data</li></ul><p>Easily download bulk form data in a CSV or use our API to directly import it into your system of choice for storage and analysis.</p><ul><li>Safe and secure</li></ul><p>Our eSignatures are SOCII and GDPR compliant, and come with court-admissible audit trails.</p>"
        },
        {
          "h": "HELLOFAX",
          "link": "https://www.hellosign.com/"
        },
        {
          "html": "<p>Send faxes without the fax machine.</p><h6><b>Send and Receive Faxes Online</b></h6><p>Incoming faxes go directly to the recipient's inbox and outgoing faxes are sent online, all from your computer. No fax machine needed! </p><h6><b>Keep your fax number</b></h6><p>Your customers can still send faxes to the same number the same way they always have. You can transfer your number to us and start receiving faxes electronically without any downtime or risk of losing any faxes. This service is available in the US and Canada.</p><ul><li>Confidential &amp; Secure</li></ul><p>Without paper there's no sensitive information left out in the open. All transmissions are encrypted for your security.</p><ul><li>Customizable</li></ul><p>Set up as many fax lines and users as needed, and route inbound faxes any way you like. Within minutes, everyone in your organization can send and receive faxes.</p><ul><li>Paperless</li></ul><p>When you receive a fax, we send it to you as a PDF. To send a fax, upload the file, enter the fax number and click Send. That's it. There's no paper involved.</p><ul><li>Access from Anywhere</li></ul><p>Send, retrieve and manage your faxes from the cloud. We're integrated with Google Drive, Dropbox, Box, OneDrive, and Evernote for your convenience.</p>"
        }
      ]
    }
  },
  {
    "name": "Dow Jones",
    "image": "/images/gl/tools/frame-6.png",
    "url": null,
    "popup": {
      "logo": "/images/gl/popups/Dow-Jones_Logo.png",
      "blocks": [
        {
          "html": "<p>Dow Jones powers businesses, governments and financial institutions with award-winning journalism, in-depth content archiving and indexing, robust data sets, and flexible information tools. Whether you want to uncover market advantage, integrate data into the workflow or manage risk, Dow Jones has a portfolio of solutions to meet your information needs.</p><p>At Dow Jones, consider that high-quality, well-maintained data is the lifeblood of effective screening engines and that the right combination of information and technology can deliver an efficient compliance program that doesn’t cut corners.</p><p>Built on the legacy of the world’s most trusted newsrooms, including The Wall Street Journal, the Dow Jones Risk &amp; Compliance division combines the expertise of a multilingual team of 450 researchers and analysts with industry-leading automation and artificial intelligence tools.</p><p>Dow Jones delivers reliable, actionable information and applications explicitly developed for compliance requirements and workflows related to anti-money laundering and counter-terrorism financing, sanctions, anti-bribery and corruption, and international trade compliance.</p>"
        },
        {
          "h": "Risk & Compliance Solutions"
        },
        {
          "h": "Financial Crime Compliance"
        },
        {
          "html": "<p>Conduct comprehensive due diligence on your customers and connected parties as part of a robust Know Your Customer (KYC) program, with tools for:</p><h6><strong>Customer due diligence and enhanced due diligence</strong></h6><ul><li>Beneficial ownership</li><li>Politically exposed persons (PEPs)</li><li>Sanctions</li><li>Adverse media coverage</li><li>Source of wealth</li><li>Specialist lists</li><li>Customized investigative research</li></ul><h6><strong>Ongoing monitoring of customers</strong></h6><ul><li>Politically exposed persons (PEPs)</li><li>Sanctions</li><li>Adverse media coverage</li><li>Event-driven investigative research</li></ul>"
        },
        {
          "h": "Third-Party Risk Management"
        },
        {
          "html": "<p>Verify the integrity of your supply chain and business partners by assessing risks, such as bribery, corruption and dealings with sanctioned parties. Explore solutions for:</p><h6><b>End-to-end third-party onboarding and ongoing monitoring</b></h6><p>Integrity checks and due diligence:</p><ul><li>Beneficial ownership</li><li>Politically Exposed Persons (PEPs)</li><li>Sanctions</li><li>Adverse media coverage</li><li>Other high-risk factors</li></ul>"
        },
        {
          "h": "Sanctions Compliance"
        },
        {
          "html": "<p>Even as international and national regimes shift rapidly, keep pace with sanctions developments and requirements. Dow Jones provide consolidated, timely sanctions screening solutions for:</p><ul><li>One-off and ongoing automated batch screening against global sanctions lists</li><li>Filterable lists and specialist watchlists for customised screening</li><li>Flexible parameters to enable effective management of screening results and alerts</li></ul>"
        },
        {
          "h": "Trade Compliance"
        },
        {
          "html": "<p>Increasingly, criminals use international trade to move illicit funds and goods across jurisdictions and exchange goods with sanctioned parties. Identify red flags with  tools to:</p><ul><li>Complete transaction-specific due diligence</li><li>Screen for sanctioned counterparties, locations, and vessels</li><li>Complete dual-use goods checks</li><li>Track the movement of goods and vessels in real-time</li></ul>"
        }
      ]
    }
  },
  {
    "name": "Stripe Radar",
    "image": "/images/gl/tools/frame-7.png",
    "url": "https://stripe.com/radar",
    "popup": {
      "logo": "/images/gl/popups/640px-Stripe_Logo_revised_2016.png",
      "blocks": [
        {
          "html": "<p>Stripe Radar provides real-time fraud protection and requires no additional development time. Fraud professionals can add Radar for Fraud Teams to customise protection and get deeper insights.</p><h6><b>Use ML that works.</b></h6><p>Radar helps detect and block fraud for any type of business using machine learning that trains on data across millions of global companies. It’s built into Stripe and requires no additional setup to get started.</p><h6><b>Stop blocking legitimate customers.</b></h6><p>Old ways of combating fraud were never designed for modern internet businesses and can lead to lower acceptance rates and lost revenue. Radar can help you distinguish fraudsters from customers and apply Dynamic 3D Secure to high-risk payments.</p><h6><b>Get protection that adapts to you.</b></h6><p>The machine learning infrastructure lets retrain models—including ones customised for your business—every day. Radar’s algorithms adapt quickly to shifting fraud patterns and your unique business.</p>"
        },
        {
          "h": "Smarter fraud protection with machine learning"
        },
        {
          "html": "<p>Effective systems should identify fraud without blocking legitimate payments. Read a primer on how machine learning can produce predictive fraud models from large data sets.</p>"
        },
        {
          "h": "Frictionless authentication with 3d secure"
        },
        {
          "html": "<p>Additional authentication can help separate customers from fraudsters. Please read the guide on how the new version of 3D Secure can reduce fraud without compromising user experience.</p><h6><b>Trained with hundreds of billions of data points.</b></h6><p>Stripe processes payments from 195 countries for every industry, company size, and business model. Even if a card is new to your business, there’s an 89% chance it’s been seen before on the Stripe network.</p><h6><b>Strength in numbers.</b></h6><p>By learning from millions of global businesses processing billions in payments each year, Radar can assign risk scores to every payment and automatically block many high-risk payments.</p><h6><b>Better ML outcomes with Stripe-scale data.</b></h6><p>Radar scans every payment using thousands of signals from across the Stripe network to help detect and prevent fraud—even before it hits your business.<br><b></b></p><h6><b>Better accuracy than third-party tools.</b></h6><p>Radar ingests data from every layer of the financial stack and integrates data from checkout flows, rich payments data, and info from card networks and banks to assess fraud risk.<br><b></b></p><h6><b>Data from financial partners.</b></h6><p>Stripe’s partnerships with Visa, Mastercard, American Express, and leading banks let use data like TC40s, SAFE reports, and early dispute notifications to help identify fraudulent charges before they’re disputed.<br><b></b></p><h6><b>Data from payments.</b></h6><p>Radar is fully integrated with the rest of Stripe, so systems can instantly use rich payment information like customer details, shipping and billing addresses, and other properties to improve machine learning performance.<br><b></b></p><h6><b>Data from checkout flows.</b></h6><p>Stripe’s checkout tools automatically incorporate certain buyer patterns from your website and mobile app to help detect abnormal payments. Radar uses these signals to map a comprehensive customer path that is highly predictive of fraud.<br><b></b></p><h6><b>Sophisticated signals engineered for impact.</b><br></h6><p>Radar is built for global internet businesses facing evolving fraud threats. It constantly tweaks algorithms, tests which attributes are most relevant and generates compound signals to help precisely identify and block fraud.<br><b></b></p><h6><b>Device fingerprints.</b><br></h6><p>Tie multiple signals into a single device profile.<br><b></b></p><h6><b>Historical snapshots.</b></h6><p>Spot recurring patterns across years of historical data.<br><b></b></p><h6><b>Proxy detection.</b></h6><p>Identify IP spoofing and proxy usage.<br><b></b></p><h6><b>Thousands more.</b><br></h6><p>Radar scores every transaction by combining multiple signals to help determine whether a payment is fraudulent.<br><b></b></p><h6><b>Radar for Fraud Teams.</b><br></h6><p>Powerful tools to support fraud-fighting professionals.</p><h6><b>Optimised customised reviews.</b><br></h6><p>Surface the most relevant data for more efficient and accurate manual reviews.</p><h6><b>Robust insights.</b><br></h6><p>See rich analytics on fraud performance and dispute rates.</p><h6><b>Custom rules.</b><br></h6><p>Set precise rules to flag, block, or dynamically apply 3D Secure to certain transactions.<br><b></b></p><h6><b>Block and allow lists.</b><br></h6><p>Sync existing lists of trusted or blocked users.<br><b></b></p><h6><b>Simple, transparent pricing.</b><br><b>Radar’s machine learning.</b><br></h6><p>Fraud protection is powered by billions of data points across the Stripe network. Stripe’s SCA logic is built-in, helping maximise exemptions and protect your conversion rates.</p>"
        }
      ]
    }
  },
  {
    "name": "Veriff",
    "image": "/images/gl/tools/frame-8.png",
    "url": null,
    "popup": {
      "logo": "/images/gl/popups/Group-80228.png",
      "blocks": [
        {
          "html": "<h6><strong>Complete Identity Verification and KYC platform</strong></h6><p>KYC requirements are unique to each business. Veriff’s tools customise the verification flow for business— optimising for the identity checks, supported regions, and documents required to keep business compliant and secure— all while fighting fraud and stopping bad actors. Then deploy with a single integration.</p><p>Veriff’s cutting-edge user experience makes onboarding simple, providing users real-time feedback to get verified on the first try without sacrificing identity fraud prevention.</p><p>AI-powered identity verification software from Veriff in web, iOS, and Android SDKs includes:</p><ul><li>Real-time end-user feedback</li><li>Barcode scanning</li><li>NFC Security</li><li>Device and network analytics</li><li>Document tampering and synthetic fraud detection</li><li>Biometric analysis and synthetic fraud detection</li><li>Biometric analysis and authentication</li></ul><p>Deploy Veriff’s full-stack AML and KYC solution for PEP and sanctions checks, adverse media screening, and ongoing monitoring on top of rigorous document verification. Veriff connects to thousands of databases and watchlists that are updated in real-time.</p><h6><b>Use faces for authentication and verification</b></h6><p>Whether a user is trying to log in, recover account access, or make a significant transaction, leverage facial biometric technology for identity access management and authentication to keep user accounts safe.</p><h6><b>Build trust online by fighting identity fraud</b></h6><p>Bad actors and fraudsters adapt at an exponential rate. What stops them today may not stop them tomorrow. Veriff and its exceptional fraud team work around the clock to stay ahead of fraudsters. We continue to invest in innovation to have leading identity fraud prevention technology.</p><ul><li>Stop known bad actors.</li></ul><p>Act on collected behavioural information to flag or block individuals with device and network fingerprinting.</p><ul><li>Flag repeat attempts.</li></ul><p>Velocity abuse technology identifies recurring attempts to verify identity and create new accounts, whether different people with the same device and network or the same person with fake IDs.</p><ul><li>Analyse fraud patterns.</li></ul><p>With a combination of machine learning and Veriff’s Fraud Team, discover fraud rings and repeat offenders by detecting patterns and similar behaviour to stay ahead of coordinated fraud attacks.</p><h6><b>Tailored to your Industry</b></h6><p>Identity verification is a requirement for companies across a range of industries. Veriff offers compliance, fraud prevention, and global scalability from the moment you integrate. Choose your industry to find out more.</p><ul><li>Mobility</li></ul><p>Keep your customers moving with quick and easy driving license verification.</p><ul><li>Financial services</li></ul><p>Helping you change the face of finance and keeping customers secure.</p><ul><li>Crypto</li></ul><p>Transparency is crucial for an emerging market, and Veriff can offer this.</p>"
        }
      ]
    }
  },
  {
    "name": "Au10tix",
    "image": "/images/gl/tools/frame-11.png",
    "url": null,
    "popup": {
      "logo": "/images/gl/popups/Group-80310-1.svg",
    "logoWidth": 236,
      "blocks": [
        {
          "h": "Maximise identity verification efficiency."
        },
        {
          "html": "<p>Au10tix offers cutting-edge automated identity verification and KYC processes driven by advanced machine learning algorithms. This solution is designed to streamline your verification procedures without sacrificing accuracy.</p>"
        },
        {
          "h": "Harness the power of facial biometrics."
        },
        {
          "html": "<p>Au10tix utilises state-of-the-art facial biometrics technology to enhance identity checks, providing robust security for businesses across various sectors. Say goodbye to cumbersome manual processes and hello to swift, reliable verification.</p>"
        },
        {
          "h": "Combat fraud with confidence."
        },
        {
          "html": "<p>Au10tix empowers businesses to combat fraud effectively by leveraging machine learning techniques that continuously adapt to emerging threats. Remember that your identity verification processes are fortified against evolving fraud tactics.</p>"
        }
      ]
    }
  },
  {
    "name": "AcuityTec",
    "image": "/images/gl/tools/frame-12.png",
    "url": null,
    "popup": {
      "logo": "/images/gl/popups/logo-fullcolor-1-1.svg",
    "logoWidth": 231,
      "blocks": [
        {
          "h": "Enhance fraud prevention effortlessly."
        },
        {
          "html": "<p>AcuityTec delivers comprehensive risk management and fraud prevention solutions tailored to the needs of modern businesses. From identity verification to IP geolocation, AcuityTec equips you with the tools to safeguard your operations easily.</p>"
        },
        {
          "h": "Customise protection to your needs."
        },
        {
          "html": "<p>With AcuityTec, fraud professionals can customise protection to suit their specific requirements, ensuring a tailored approach to risk management. Say goodbye to one-size-fits-all solutions and hello to a personalised defence against fraud.</p>"
        },
        {
          "h": "Boost security and compliance."
        },
        {
          "html": "<p>AcuityTec's suite of solutions enhances security and ensures compliance with regulatory standards. Rest easy knowing that your business is protected against fraud while maintaining regulatory compliance effortlessly.</p>"
        }
      ]
    }
  },
  {
    "name": "Sumsub",
    "image": "/images/gl/tools/frame-13.png",
    "url": null,
    "popup": {
      "logo": "/images/gl/popups/idk3DBrHea-1-1.svg",
    "logoWidth": 231,
      "blocks": [
        {
          "h": "Streamline compliance with ease."
        },
        {
          "html": "<p>Sumsub offers an all-in-one platform for KYC/AML, identity verification, and fraud prevention, revolutionising business compliance processes worldwide. Say goodbye to manual paperwork and hello to automated compliance solutions.</p>"
        },
        {
          "h": "Utilise AI for comprehensive verification."
        },
        {
          "html": "<p>Sumsub leverages the power of AI and machine learning to perform document analysis, biometric checks, and background verifications seamlessly. Enjoy rapid and accurate verification processes that meet legal compliance standards effortlessly.</p>"
        },
        {
          "h": "Stay ahead of emerging threats."
        },
        {
          "html": "<p>With Sumsub, businesses can stay ahead of emerging threats thanks to its adaptive machine-learning algorithms. Remember that your compliance and verification processes are continuously updated to combat evolving fraud tactics.</p>"
        }
      ]
    }
  },
  {
    "name": "Zoho CRM",
    "image": "/images/gl/tools/frame-14.png",
    "url": null,
    "popup": {
      "logo": "/images/gl/popups/image-28-1.png",
    "logoWidth": 231,
      "blocks": [
        {
          "h": "Empower your business with comprehensive CRM."
        },
        {
          "html": "<p>Zoho CRM offers a comprehensive tool suite to streamline sales, marketing, customer support, and inventory management. Say goodbye to scattered data and hello to a centralised platform that empowers your business to thrive.</p>"
        },
        {
          "h": "Flexible, affordable, and integrative."
        },
        {
          "html": "<p>Zoho CRM is renowned for its flexibility, affordability, and extensive integration capabilities. Whether a small startup or a large enterprise, Zoho CRM adapts to your needs and scales with your business effortlessly.</p>"
        },
        {
          "h": "Drive growth with actionable insights."
        },
        {
          "html": "<p>Zoho CRM provides actionable insights that empower businesses to make informed decisions and drive growth. Say goodbye to guesswork and hello to data-driven strategies that propel your business forward.</p>"
        }
      ]
    }
  },
  {
    "name": "Onfido",
    "image": "/images/gl/tools/frame-15.png",
    "url": null,
    "popup": {
      "logo": "/images/gl/popups/Onfido_idzpiwAhG5_6-1-1.svg",
    "logoWidth": 231,
      "blocks": [
        {
          "h": "Secure digital identity verification."
        },
        {
          "html": "<p>Onfido specialises in digital identity verification and authentication, utilising AI to securely analyse government-issued IDs and facial biometrics. Say goodbye to manual verification processes and hello to a streamlined, secure solution.</p>"
        },
        {
          "h": "Rapid, accurate identity checks."
        },
        {
          "html": "<p>With Onfido, businesses can perform rapid and accurate identity checks for online platforms, ensuring a seamless user experience while maintaining the highest security standards. Say goodbye to lengthy verification processes and hello to swift, secure authentication.</p>"
        },
        {
          "h": "Stay ahead of fraudsters."
        },
        {
          "html": "<p>Onfido's advanced AI algorithms help businesses stay ahead of fraudsters by continuously analysing and adapting to emerging threats. Remember that your identity verification processes are fortified against evolving fraud tactics.</p>"
        }
      ]
    }
  }
];
