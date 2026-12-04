// Add supplied photos, figures, captions, and project details here.
// Local image paths should start with assets/. Empty fields are not displayed.
const portfolioContent = {
  // Web3Forms public access key for the form created with dipayansahabd@gmail.com.
  // This public form key was supplied by the portfolio owner.
  contact: {accessKey: 'de35e2b5-b8cd-4555-9a43-cba54d1a263d'},
  portrait: null, // Example: {src: 'assets/portrait.jpg', alt: 'Dipayan Saha'}
  // Replace these temporary photos with your own paths and captions.
  slideshow: [
    {src: 'assets/conference_photos/dac_2025_enhanced.jpg', alt: 'Dipayan Saha speaking at a podium at the Design Automation Conference 2025, beside a projected slide titled "Our Proposed SV-LLM and DeepChip"', title: 'DAC 2025', caption: 'Presenting SV-LLM and DeepChip', placeholder: false},
    {src: 'assets/conference_photos/presentation_llm_architectures_enhanced_v3.jpg', alt: 'Dipayan Saha speaking at a podium beside a projected slide titled "LLM Model Architectures" that explains the transformer architecture', title: 'Conference talk', caption: 'Presenting LLM model architectures', placeholder: false, objectPosition: '50% 65%'},
    {src: 'assets/conference_photos/demo_svllm_host_2025.jpeg', alt: 'Dipayan Saha demonstrating SV-LLM on a laptop to a visitor, in front of the poster "SV-LLM: An Agentic LLM-Driven Framework for Hardware Security Verification"', title: 'HOST 2025', caption: 'Live demo of SV-LLM', placeholder: false, objectPosition: '62% 40%'}
  ],
  awardMoments: [
    {
      src: 'assets/slideshow/host_competition_winning.jpg',
      alt: 'Group photograph from the HOST Microelectronics Security Challenge award celebration',
      title: 'HOST Microelectronics Security Challenge',
      caption: 'Winner, IP Security Track',
      year: '2022'
    }
  ],
  // Add personal conference/collaboration photographs here as they are supplied.
  aboutMoments: [
    {src: 'assets/slideshow/host_competition_winning.jpg', alt: 'Group photograph from the HOST Microelectronics Security Challenge award celebration', caption: 'HOST Microelectronics Security Challenge: Winner, IP Security Track', date: '2022'}
  ],
  gallery: [], // Entries: {src, alt, caption, date}; shown only when photos exist.
  // Ph.D. graduation photos that rotate beside the doctoral heading on Education.
  doctoralPhotos: [
    {src: 'assets/graduation/phd-lakeside.jpg', alt: 'Dipayan Saha in doctoral regalia beside a lake on the University of Florida campus', caption: 'Ph.D. graduation, University of Florida'},
    {src: 'assets/graduation/phd-malachowsky-hall.jpg', alt: 'Dipayan Saha in doctoral regalia, arms crossed, in front of Malachowsky Hall', caption: 'Ph.D. graduation, University of Florida', objectPosition: '75% 60%'},
    {src: 'assets/graduation/phd-stadium.jpg', alt: 'Dipayan Saha in doctoral regalia, arms crossed, in front of Ben Hill Griffin Stadium', caption: 'Ph.D. graduation, University of Florida', objectPosition: '50% 68%'}
  ],
  // News is newest first; the home page shows the six newest. Partial dates keep the precision of the source.
  // Year-only updates follow precisely dated milestones within the same year.
  news: [
    {
      "date": "2026-11-30",
      "dateLabel": "November 2026",
      "tag": "Upcoming webinar",
      "text": "I'll be presenting “Automating and Scaling Formal Security Verification in the Agentic Era” with Hasan Al-Shaikh at a MEST Center webinar on 13 January 2027. Interested in joining? Registration is free.",
      "links": [
        {
          "label": "Register",
          "href": "https://mestcenter.org/training/automating-and-scaling-formal-security-verification-in-the-agentic-era/"
        }
      ]
    },
    {
      "date": "2026-11",
      "dateLabel": "November 2026",
      "tag": "Paper",
      "text": "Our paper SecID, an LLM-guided framework for threat-aware secondary security asset identification, has been accepted at DATE 2027.",
      "links": [
        {
          "label": "SecID",
          "href": "#/publications/secid"
        }
      ]
    },
    {
      "date": "2026-09",
      "dateLabel": "September 2026",
      "tag": "Invited talk",
      "text": "Gave an invited talk at IEEE BECITHCON 2026 on how hardware vulnerabilities threaten medical electronic systems: “Trust Starts with Hardware.”",
      "links": [
        {
          "label": "Talks",
          "href": "#/talks"
        }
      ]
    },
    {
      "date": "2026-03",
      "dateLabel": "March 2026",
      "tag": "Patent",
      "text": "Our patent application on using AI to automatically correct circuit verification code has been published (US 2026/0080138 A1).",
      "links": [
        {
          "label": "Patent application",
          "href": "#/publications/circuit-verification-code"
        }
      ]
    }
  ],
  // Bibliography follows the supplied CV, excluding the upcoming book chapter. Add descriptions,
  // full author lists, exact dates, and figures as they are supplied/verified.
  // Each item supports: sections: [{title, paragraphs: [], figures: []}], figures: [].
  publicationRecord: 'November 2026 CV update',
  publications: [
    {
      "slug": "secid",
      "year": 2027,
      "type": "conference",
      "title": "SecID: An LLM-Guided Framework for Threat-Aware Secondary Asset Identification with Quantitative RTL Analysis",
      "venue": "IEEE/ACM Design, Automation and Test in Europe Conference (DATE)",
      "authors": [
        "Md. Ajoad Hasan",
        "Dipayan Saha",
        "Upoma Das",
        "Sujan Kumar Saha",
        "Mark Tehranipoor",
        "Farimah Farahmandi"
      ],
      "status": "Accepted",
      "statusNote": "Accepted at DATE 2027.",
      "summary": "A multi-agent framework combining deterministic RTL analysis, bounded dynamic evaluation, and LLM reasoning to identify threat-specific secondary security assets.",
      "abstract": "The growing complexity of modern hardware designs is making security assurance increasingly difficult. One of the foundational steps in pre-silicon security verification is identifying security assets. While primary assets are often evident from design functionality, the internal signals that can facilitate their compromise are much less apparent. Complex data- and control-flow dependencies create many such internal security-critical locations, whose exploitation depends on the threat-specific attack mechanism—these are the secondary assets. To precisely identify these, we propose SecID, a multi-agent framework that combines deterministic RTL analysis with bounded dynamic evaluation and LLM reasoning to identify threat-specific secondary assets. Each asset decision is supported by functional influence, threat features, and explicit attack mechanisms. We demonstrate SecID on seven open-source SoC and IP designs, including openMSP430, NEORV32, and CV32E40P. The experimental results are corroborated through comparison with prior work, fault simulation, and formal analysis, and further evaluated through pipeline- and final-stage ablation, threshold-sensitivity studies, and final stage repeatability analysis. Together, these evaluations show that SecID can identify highly threat-relevant secondary assets with respect to a given primary asset, providing a scalable path toward hardware-security verification.",
      "themes": [
        "Security assets",
        "Large language models"
      ],
      "previewFigure": {
        "src": "assets/frameworks/secid_workflow.png",
        "alt": "SecID framework: from the primary asset, its CIA objective, and the RTL, five stages run in sequence: initial candidate generation from a program dependence graph, functional-influence pruning, threat-feature extraction, attack-mechanism generation, and evidence-guided LLM reasoning that yields the final secondary assets",
        "caption": "SecID framework"
      },
      "figures": [
        {
          "src": "assets/frameworks/secid_workflow.png",
          "alt": "SecID framework: from the primary asset, its CIA objective, and the RTL, five stages run in sequence: initial candidate generation from a program dependence graph, functional-influence pruning, threat-feature extraction, attack-mechanism generation, and evidence-guided LLM reasoning that yields the final secondary assets",
          "caption": "SecID framework"
        }
      ]
    },
    {
      "slug": "sv-llm",
      "year": 2025,
      "type": "preprint",
      "title": "SV-LLM: An Agentic Approach for SoC Security Verification using Large Language Models",
      "venue": "arXiv, cs.CR / cs.AI / cs.MA",
      "date": "2025-06-25",
      "dateLabel": "25 June 2025",
      "dateKind": "First submitted",
      "url": "https://arxiv.org/abs/2506.20415",
      "doi": "10.48550/arXiv.2506.20415",
      "authors": [
        "Dipayan Saha",
        "Shams Tarek",
        "Hasan Al Shaikh",
        "Khan Thamid Hasan",
        "Pavan Sai Nalluri",
        "Md. Ajoad Hasan",
        "Nashmin Alam",
        "Jingbo Zhou",
        "Sujan Kumar Saha",
        "Mark Tehranipoor",
        "Farimah Farahmandi"
      ],
      "project": "sv-llm",
      "summary": "A multi-agent approach connecting security question answering, asset identification, threat modeling, and verification generation for SoCs.",
      "abstract": "Ensuring the security of complex system-on-chips (SoCs) designs is a critical imperative, yet traditional verification techniques struggle to keep pace due to significant challenges in automation, scalability, comprehensiveness, and adaptability. The advent of large language models (LLMs), with their remarkable capabilities in natural language understanding, code generation, and advanced reasoning, presents a new paradigm for tackling these issues. Moving beyond monolithic models, an agentic approach allows for the creation of multi-agent systems where specialized LLMs collaborate to solve complex problems more effectively. Recognizing this opportunity, we introduce SV-LLM, a novel multi-agent assistant system designed to automate and enhance SoC security verification. By integrating specialized agents for tasks like verification question answering, security asset identification, threat modeling, test plan and property generation, vulnerability detection, and simulation-based bug validation, SV-LLM streamlines the workflow. To optimize their performance in these diverse tasks, agents leverage different learning paradigms, such as in-context learning, fine-tuning, and retrieval-augmented generation (RAG). The system aims to reduce manual intervention, improve accuracy, and accelerate security analysis, supporting proactive identification and mitigation of risks early in the design cycle. We demonstrate its potential to transform hardware security practices through illustrative case studies and experiments that showcase its applicability and efficacy.",
      "abstractSource": "https://arxiv.org/abs/2506.20415",
      "themes": [
        "Agentic AI",
        "Hardware security"
      ],
      "previewFigure": {
        "src": "assets/frameworks/svllm.png",
        "alt": "SV-LLM framework: a supervisor and orchestrator coordinate specialized agents for security properties, verification chat, security assets, threat modeling, vulnerability detection, and simulation-based bug validation",
        "caption": "SV-LLM framework"
      },
      "figures": [
        {
          "src": "assets/frameworks/svllm.png",
          "alt": "SV-LLM framework: a supervisor and orchestrator coordinate specialized agents for security properties, verification chat, security assets, threat modeling, vulnerability detection, and simulation-based bug validation",
          "caption": "SV-LLM framework"
        }
      ]
    },
    {
      "slug": "threatlens",
      "year": 2025,
      "type": "conference",
      "title": "ThreatLens: LLM-guided Threat Modeling and Test Plan Generation for Hardware Security Verification",
      "venue": "IEEE VLSI Test Symposium (VTS)",
      "url": "https://doi.org/10.1109/VTS65138.2025.11022932",
      "doi": "10.1109/VTS65138.2025.11022932",
      "authors": [
        "Dipayan Saha",
        "Hasan Al Shaikh",
        "Shams Tarek",
        "Farimah Farahmandi"
      ],
      "project": "threatlens",
      "citation": "43rd IEEE VLSI Test Symposium; pages 1-5; Arizona, USA",
      "summary": "Language model guided threat modeling and interactive security test plan generation for hardware verification.",
      "abstract": "Current hardware security verification processes predominantly rely on manual threat modeling and test plan generation, which are labor-intensive, error-prone, and struggle to scale with increasing design complexity and evolving attack methodologies. To address these challenges, we propose ThreatLens, an LLM-driven multi-agent framework that automates security threat modeling and test plan generation for hardware security verification. ThreatLens integrates retrieval-augmented generation (RAG) to extract relevant security knowledge, LLM-powered reasoning for threat assessment, and interactive user feedback to ensure the generation of practical test plans. By automating these processes, the framework reduces the manual verification effort, enhances coverage, and ensures a structured, adaptable approach to security verification. We evaluated our framework on the NEORV32 SoC, demonstrating its capability to automate security verification through structured test plans and validating its effectiveness in real-world scenarios.",
      "abstractSource": "https://arxiv.org/abs/2505.06821",
      "themes": [
        "Threat modeling",
        "Large language models"
      ]
    },
    {
      "slug": "bugwhisperer",
      "year": 2025,
      "type": "conference",
      "title": "BugWhisperer: Fine-Tuning LLMs for SoC Hardware Vulnerability Detection",
      "venue": "IEEE VLSI Test Symposium (VTS)",
      "url": "https://doi.org/10.1109/VTS65138.2025.11022958",
      "doi": "10.1109/VTS65138.2025.11022958",
      "authors": [
        "Shams Tarek",
        "Dipayan Saha",
        "Sujan Kumar Saha",
        "Farimah Farahmandi"
      ],
      "project": "bugwhisperer",
      "citation": "43rd IEEE VLSI Test Symposium; pages 1-5; Arizona, USA",
      "summary": "Fine-tuned language models for identifying hardware security vulnerabilities in Verilog RTL.",
      "abstract": "The current landscape of system-on-chips (SoCs) security verification faces challenges due to manual, labor-intensive, and inflexible methodologies. These issues limit the scalability and effectiveness of security protocols, making bug detection at the Register-Transfer Level (RTL) difficult. This paper proposes a new framework named BugWhisperer that utilizes a specialized, fine-tuned Large Language Model (LLM) to address these challenges. By enhancing the LLM's hardware security knowledge and leveraging its capabilities for text inference and knowledge transfer, this approach automates and improves the adaptability and reusability of the verification process. We introduce an open-source, fine-tuned LLM specifically designed for detecting security vulnerabilities in SoC designs. Our findings demonstrate that this tailored LLM effectively enhances the efficiency and flexibility of the security verification process. Additionally, we introduce a comprehensive hardware vulnerability database that supports this work and will further assist the research community in enhancing the security verification process.",
      "abstractSource": "https://eprint.iacr.org/2025/546",
      "themes": [
        "Vulnerability detection",
        "Model fine-tuning"
      ]
    },
    {
      "slug": "pd-psc",
      "year": 2025,
      "type": "conference",
      "title": "Physical Design-Aware Power Side-Channel Leakage Assessment Framework using Deep Learning",
      "venue": "IEEE International Symposium on Circuits and Systems (ISCAS)",
      "url": "https://doi.org/10.1109/ISCAS56072.2025.11043283",
      "doi": "10.1109/ISCAS56072.2025.11043283",
      "project": "power-side-channel",
      "authors": [
        "Dipayan Saha",
        "Jingbo Zhou",
        "Farimah Farahmandi"
      ],
      "citation": "Pages 1-5; London, United Kingdom",
      "summary": "A deep learning framework for assessing physical design-aware power side-channel leakage.",
      "abstract": "Power side-channel (PSC) vulnerabilities present formidable challenges to the security of ubiquitous microelectronic devices in mission-critical infrastructure. Existing side-channel assessment techniques mostly focus on post-silicon stages by analyzing power profiles of fabricated devices, suffering from low flexibility and prohibitively high cost while deploying security countermeasures. While pre-silicon PSC assessments offer flexibility and low cost, the true nature of the power signatures cannot be fully captured through RTL or gate-level design. Although physical design-level analysis provides precise power traces, collecting data is time and resource-consuming at the layout level. To address this challenge, we propose, for the first time, a fast and efficient physical design-level PSC assessment framework using a graph neural network (GNN). This framework predicts dynamic power traces for new layouts, using them to assess physical design security through metrics evaluation. Our experiments on AES-GF layout implementations achieve a tremendous 133 times speedup compared to conventional simulation-based flow without sacrificing substantial accuracy.",
      "abstractSource": "https://eprint.iacr.org/2025/541",
      "themes": [
        "Side-channel analysis",
        "Physical design"
      ],
      "previewFigure": {
        "src": "assets/frameworks/pdpsc.png",
        "alt": "PD-PSC framework: layout database formation and feature extraction support GNN-based dynamic power prediction and power side-channel leakage assessment",
        "caption": "PD-PSC framework"
      },
      "figures": [
        {
          "src": "assets/frameworks/pdpsc.png",
          "alt": "PD-PSC framework: layout database formation and feature extraction support GNN-based dynamic power prediction and power side-channel leakage assessment",
          "caption": "PD-PSC framework"
        }
      ]
    },
    {
      "slug": "hdl-vulnerability-detection",
      "year": 2025,
      "type": "conference",
      "title": "Enhancing Hardware Security: Detecting Vulnerabilities in HDL Codes Using Fine-Tuned Large Language Model",
      "venue": "Government Microcircuit Applications and Critical Technology Conference (GOMACTech)",
      "url": "https://gomactech.net/assets/pdf/2025_GOMACTech_Program.pdf",
      "urlLabel": "Conference program",
      "authors": [
        "Dipayan Saha",
        "Sujan Kumar Saha",
        "Jingbo Zhou",
        "Mark Tehranipoor",
        "Farimah Farahmandi"
      ],
      "citation": "Pages 1-5; California, USA",
      "summary": "Fine-tuning language models with hardware security information to detect vulnerabilities in HDL designs.",
      "themes": [
        "Hardware security",
        "Vulnerability detection"
      ]
    },
    {
      "slug": "socurellm",
      "year": 2025,
      "type": "conference",
      "title": "SoCureLLM: An LLM-Driven Approach for Large-Scale System-on-Chip Security Verification and Policy Generation",
      "venue": "IEEE International Symposium on Hardware Oriented Security and Trust (HOST)",
      "url": "https://doi.org/10.1109/HOST64725.2025.11050068",
      "doi": "10.1109/HOST64725.2025.11050068",
      "project": "socurellm",
      "authors": [
        "Shams Tarek",
        "Dipayan Saha",
        "Sujan Kumar Saha",
        "Mark Tehranipoor",
        "Farimah Farahmandi"
      ],
      "citation": "Pages 335-345; California, USA",
      "summary": "Language model driven security policy generation and verification across system-on-chip blocks.",
      "abstract": "Contemporary methods for hardware security verification struggle with adaptability, scalability, and availability due to the increasing complexity of the modern system-on-chips (SoCs). Large language models (LLMs) have emerged as a viable approach to address these shortcomings in security verification because of their natural language understanding, advanced reasoning, and knowledge transfer capabilities. However, their application to large designs is limited by inherent token limitation and memorization constraints. In this paper, we introduce SoCureLLM, an LLM-based framework that excels in identifying security vulnerabilities within SoC designs and creating a comprehensive security policy database. Our framework is adaptable and adept at processing varied, large-scale designs, overcoming the abovementioned issues of LLM. In evaluations, SoCureLLM detected 76.47% of security bugs across three vulnerable RISC-V SoCs, outperforming the state-of-the-art security verification methods. Furthermore, assessing three additional large-scale RISC-V SoC designs against various threat models led to the formulation of 84 novel security policies, enriching the security policy database. Previously requiring extensive manual effort to craft, these newly generated security policies can be used as guidelines for developing secured SoC designs.",
      "abstractSource": "https://eprint.iacr.org/2024/983",
      "themes": [
        "SoC security",
        "Large language models"
      ],
      "previewFigure": {
        "src": "assets/frameworks/socurellm.jpg",
        "alt": "SoCureLLM framework: design partitioning, context generation, security-policy violation detection, generation of new security policies, and checking of generated policies",
        "caption": "SoCureLLM framework"
      },
      "figures": [
        {
          "src": "assets/frameworks/socurellm.jpg",
          "alt": "SoCureLLM framework: design partitioning, context generation, security-policy violation detection, generation of new security policies, and checking of generated policies",
          "caption": "SoCureLLM framework"
        }
      ]
    },
    {
      "slug": "trusting-the-machine",
      "year": 2025,
      "type": "conference",
      "title": "Trusting the Machine: How Secure is LLM-Generated RTL Code?",
      "venue": "ACM/IEEE International Symposium on Machine Learning for CAD (MLCAD)",
      "url": "https://ieeexplore.ieee.org/abstract/document/11189213",
      "authors": [
        "Zahin Ibnat",
        "P. E. Calzada",
        "Dipayan Saha",
        "Hasan Al Shaikh",
        "Sujan Kumar Saha",
        "Farimah Farahmandi",
        "Mark Tehranipoor"
      ],
      "citation": "7th ACM/IEEE International Symposium on Machine Learning for CAD; Santa Cruz, California, USA",
      "summary": "An examination of security vulnerabilities in RTL code generated by large language models.",
      "abstract": "With the desire for hardware design automation, large language models (LLMs) are being increasingly incorporated into the IC design flow to assist in register transfer level (RTL) generation, IP development acceleration, reduction of time-to-market (TTM), and satisfying the demands of modern applications such as AI accelerators. However, they do not incorporate security considerations when generating the designs. Our initial investigation reveals that RTL code created by leading LLMs such as OpenAI’s ChatGPT [1], Google DeepMind’s Gemini [2], and xAI’s Grok [3] can exhibit important security flaws, such as improper handling of registers, nonsecure datapaths, and missing access controls, that may lead to information leakage or system malfunction in security-critical applications. Of 42 LLM- generated designs on 7 different models, 74% of the designs contained at least one security vulnerability that compromises the confidentiality, integrity, and availability of these designs. Although AI-driven automation presents a significant benefits in hardware design flows, our study indicates that RTL designs are not secure and specific mechanisms should be taken to mitigate vulnerabilities while using the benefits of LLMs. From this paper’s security investigation, we can sufficiently suggest that using CWE-guided prompting, formal property checks, and FSM-level structural validation can help mitigate vulnerabilities during LLM-guided RTL generation.",
      "abstractSource": "https://openreview.net/pdf/5f66d44314509b42f369a601cf2acc40d8254685.pdf",
      "abstractSourceLabel": "Manuscript version",
      "themes": [
        "RTL generation",
        "Hardware security"
      ]
    },
    {
      "slug": "llm-soc-security",
      "year": 2024,
      "type": "journal",
      "title": "LLM for SoC Security: A Paradigm Shift",
      "venue": "IEEE Access",
      "citation": "Volume 12, pages 155498-155521",
      "url": "https://doi.org/10.1109/ACCESS.2024.3427369",
      "doi": "10.1109/ACCESS.2024.3427369",
      "authors": [
        "Dipayan Saha",
        "Shams Tarek",
        "Katayoon Yahyaei",
        "Sujan Kumar Saha",
        "Jingbo Zhou",
        "Mark Tehranipoor",
        "Farimah Farahmandi"
      ],
      "summary": "An exploration of language models for SoC security verification, including applications, case studies, and open challenges.",
      "abstract": "As the ubiquity and complexity of system-on-chip (SoC) designs increase across electronic devices, the task of incorporating security into an SoC design flow poses significant challenges. Existing security solutions are inadequate to provide effective verification of modern SoC designs due to their limitations in scalability, comprehensiveness, and adaptability. On the other hand, Large Language Models (LLMs) are celebrated for their remarkable success in natural language understanding, advanced reasoning, and program synthesis tasks. Recognizing an opportunity, our research delves into leveraging the emergent capabilities of Generative Pre-trained Transformers (GPTs) to address the existing gaps in SoC security, aiming for a more efficient, scalable, and adaptable methodology. By integrating LLMs into the SoC security verification paradigm, we open a new frontier of possibilities and challenges to ensure the security of increasingly complex SoCs. This paper offers an in-depth analysis of existing works, showcases practical case studies, demonstrates comprehensive experiments, and provides useful promoting guidelines. We also present the achievements, prospects, and challenges of employing LLM in different SoC security verification tasks.",
      "abstractSource": "https://arxiv.org/abs/2310.06046",
      "themes": [
        "SoC security",
        "Large language models"
      ]
    },
    {
      "slug": "vulnerable-hardware-database",
      "year": 2024,
      "type": "conference",
      "title": "Empowering Hardware Security with LLM: The Development of a Vulnerable Hardware Database",
      "venue": "IEEE International Symposium on Hardware Oriented Security and Trust (HOST)",
      "url": "https://doi.org/10.1109/HOST55342.2024.10545393",
      "doi": "10.1109/HOST55342.2024.10545393",
      "authors": [
        "Dipayan Saha",
        "Katayoon Yahyaei",
        "Sujan Kumar Saha",
        "Mark Tehranipoor",
        "Farimah Farahmandi"
      ],
      "citation": "Pages 233-243; Virginia, USA",
      "summary": "A vulnerable hardware database supporting language model based hardware security research.",
      "abstract": "The scarcity of comprehensive databases and bench-marks in hardware design specifically tailored for security tasks is a significant challenge in the community. Such databases are crucial for developing machine learning-based methods and benchmarking, providing a foundation for evaluating and improving hardware security solutions. However, manually creating these extensive datasets is impractical due to the significant time and effort required. Given the proficiency of large language models (LLM) in natural language processing, coding, and advanced reasoning tasks, using LLM as an artificial intelligence (AI) agent presents a viable option to efficiently create such extensive datasets. In this light, this paper introduces Vul-FSM, a database of 10,000 vulnerable finite state machine (FSM) designs incorporating 16 distinct security weaknesses and vulnerabilities generated using the proposed SecRT-LLM framework. The framework combines the in-context learning capability of LLM, the guidance of developed prompting strategies, and the scrutiny of fidelity-check to not only insert but also detect hardware vulnerabilities and weaknesses. To demonstrate the efficacy of SecRT-LLM, we present an exhaustive analysis, highlighting the proficiency of GPT models in vulnerability insertion, detection, and mitigation. Our proposed SecRT-LLM framework, using gpt-3.5-turbo, demonstrates strong effectiveness, achieving macroaverage pass rates of 81.98% and 80.30% on the first attempt and 97.37% and 99.07% within five attempts for vulnerability insertion and detection, respectively.",
      "abstractSource": "https://ieeexplore.ieee.org/abstract/document/10545393",
      "themes": [
        "Vulnerability benchmarks",
        "Hardware security"
      ]
    },
    {
      "slug": "dl-scads",
      "year": 2024,
      "type": "conference",
      "title": "DL-SCADS: Deep Learning-Based Post-Silicon Side-Channel Analysis Using Decomposed Signal",
      "venue": "Asilomar Conference on Signals, Systems, and Computers",
      "url": "https://doi.org/10.1109/IEEECONF60004.2024.10942736",
      "doi": "10.1109/IEEECONF60004.2024.10942736",
      "authors": [
        "Dipayan Saha",
        "Farimah Farahmandi"
      ],
      "citation": "Pages 1787-1791; California, USA",
      "summary": "Deep learning based analysis of post-silicon side-channel signals.",
      "abstract": "Side-channel analysis (SCA) does not aim at the algorithm's weaknesses but rather its implementations. The rise of machine learning (ML) and deep learning (DL) is giving adversaries advanced capabilities to perform stealthy attacks. In this paper, we propose DL-SCADS, a DL-based approach along with signal decomposition techniques to leverage the power of secret key extraction from post-silicon EM/power side-channel traces. We integrate previously proven effective ideas of model ensembling and automated hyperparameter tuning with signal decomposition to develop an efficient and robust side-channel attack. Extensive experiments are performed on Advanced Encryption Standard (AES) and Post-Quantum Cryptography (PQC) to demonstrate the efficacy of our approach. The evaluation of the performance of the side-channel attack employing various decomposition techniques and comparison with the proposed approach in a range of datasets are also tabulated.",
      "abstractSource": "https://eprint.iacr.org/2025/011",
      "themes": [
        "Side-channel analysis",
        "Deep learning"
      ]
    },
    {
      "slug": "llm4sec",
      "year": 2024,
      "type": "conference",
      "title": "LLM4Sec: Embracing Large Language Model for System-on-Chip Security",
      "venue": "Government Microcircuit Applications and Critical Technology Conference (GOMACTech)",
      "url": "https://gomactech.net/assets/pdf/GOMAC_2024_COV_TXT.pdf",
      "urlLabel": "Conference program",
      "authors": [
        "Dipayan Saha"
      ],
      "authorsEtAl": true,
      "summary": "An LLM-integrated framework exploring language models for system-on-chip security.",
      "abstract": "The widespread use of System-on-Chip (SoC) in modern electronic devices has highlighted the challenges of incorporating security. Existing SoC security analysis methods and secure design approaches have limitations in scalability, adaptability, and coverage, suggesting a need for better security approaches. Concurrently, the rise of Large Language Models (LLMs) is marking a transformative era of applications. Given the complexity and diversity of SoC security issues, the proven capabilities of LLMs, and the promise of integrating LLMs into the SoC security paradigm, we propose LLM4Sec, an LLM-integrated SoC security framework. This framework shows how LLM, specifically GPT-3.5, can be adeptly used for SoC security tasks, including vulnerability insertion, detection, threat recognition, and mitigation, with the help of in-context learning and effective prompting techniques. Our experimental findings indicate that the framework is capable of performing these complicated SoC security tasks, achieving notable accuracy through natural language descriptions.",
      "abstractSource": "https://gomactech.net/assets/pdf/GOMAC_2024_COV_TXT.pdf#page=24",
      "abstractSourceLabel": "Conference abstract",
      "themes": [
        "SoC security",
        "Large language models"
      ]
    },
    {
      "slug": "secure-physical-design",
      "year": 2022,
      "type": "preprint",
      "title": "Secure Physical Design",
      "venue": "IACR Cryptology ePrint Archive, Paper 2022/891",
      "date": "2022-07-08",
      "dateLabel": "8 July 2022",
      "dateKind": "Archive approval",
      "url": "https://eprint.iacr.org/2022/891",
      "authors": [
        "Sukanta Dey",
        "Jungmin Park",
        "Nitin Pundir",
        "Dipayan Saha",
        "Amit Mazumder Shuvo",
        "Dhwani Mehta",
        "Navid Asadi",
        "Fahim Rahman",
        "Farimah Farahmandi",
        "Mark Tehranipoor"
      ],
      "summary": "A roadmap for integrating security considerations into physical design and the RTL-to-layout flow.",
      "abstract": "An integrated circuit is subject to a number of attacks including information leakage, side-channel attacks, fault-injection, malicious change, reverse engineering, and piracy. Majority of these attacks take advantage of physical placement and routing of cells and interconnects. Several measures have already been proposed to deal with security issues of the high level functional design and logic synthesis. However, to ensure end-to-end trustworthy IC design flow, it is necessary to have security sign-off during physical design flow. This paper presents a secure physical design roadmap to enable end-to-end trustworthy IC design flow. The paper also discusses utilization of AI/ML to establish security at the layout level. Major research challenges in obtaining a secure physical design are also discussed.",
      "abstractSource": "https://eprint.iacr.org/2022/891",
      "themes": [
        "Physical design",
        "Hardware security"
      ]
    },
    {
      "slug": "pqc-sep",
      "year": 2022,
      "type": "preprint",
      "title": "PQC-SEP: Power Side-channel Evaluation Platform for Post-Quantum Cryptography Algorithms",
      "venue": "IACR Cryptology ePrint Archive, Paper 2022/527",
      "date": "2022-05-10",
      "dateLabel": "10 May 2022",
      "dateKind": "Submitted",
      "url": "https://eprint.iacr.org/2022/527",
      "authors": [
        "Jungmin Park",
        "N. Nalla Anandakumar",
        "Dipayan Saha",
        "Dhwani Mehta",
        "Nitin Pundir",
        "Fahim Rahman",
        "Farimah Farahmandi",
        "Mark M. Tehranipoor"
      ],
      "summary": "A platform for evaluating power side-channel leakage in hardware implementations of post-quantum cryptographic algorithms.",
      "abstract": "Research in post-quantum cryptography (PQC) aims to develop cryptographic algorithms that can withstand classical and quantum attacks. The recent advance in the PQC field has gradually switched from the theory to the implementation of cryptographic algorithms on hardware platforms. In addition, the PQC standardization process of the National Institute of Standards and Technology (NIST) is currently in its third round. It specifies ease of protection against side-channel analysis (SCA) as an essential selection criterion. Following this trend, in this paper, we evaluate side-channel leakages of existing PQC implementations using PQC-SEP, a completely automated side-channel evaluation platform at both pre-and post-silicon levels. It automatically estimates the amount of side-channel leakage in the power profile of a PQC design at early design stages, i.e., RTL, gate level, and physical layout level. It also efficiently validates side-channel leakages at the post-silicon level against artificial intelligence (AI) based SCA models and traditional SCA models. Further, we delineate challenges and approaches for future research directions.",
      "abstractSource": "https://eprint.iacr.org/2022/527",
      "themes": [
        "Post-quantum cryptography",
        "Side-channel analysis"
      ]
    },
    {
      "slug": "advertisement-likeability",
      "year": 2021,
      "type": "journal",
      "title": "Prediction of instantaneous likeability of advertisements using deep learning",
      "venue": "Cognitive Computation and Systems",
      "citation": "Volume 3, issue 3, pages 263-275",
      "url": "https://doi.org/10.1049/ccs2.12022",
      "doi": "10.1049/ccs2.12022",
      "authors": [
        "Dipayan Saha",
        "S. M. Mahbubur Rahman",
        "Mohammad Tariqul Islam",
        "M. Omair Ahmad",
        "M. N. S. Swamy"
      ],
      "summary": "Deep learning methods for predicting how advertisement likeability changes over time.",
      "abstract": "The degree to which advertisements are successful is of prime concern for vendors in highly competitive global markets. Given the astounding growth of multimedia content on the internet, online marketing has become another form of advertising. Researchers consider advertisement likeability a major predictor of effective market penetration. An algorithm is presented to predict how much an advertisement clip will be liked with the aid of an end-to-end audiovisual feature extraction process using cognitive computing technology. Specifically, the usefulness of different spatial and time-domain deep-learning architectures such as convolutional neural and long short-term memory networks is investigated to predict the frame-by-frame instantaneous and root mean square likeability of advertisement clips. A data set named the ‘BUET Advertisement Likeness Data Set’, containing annotations of frame-wise likeability scores for various categories of advertisements, is also introduced. Experiments with the developed database show that the proposed algorithm performs better than existing methods in terms of commonly used performance indices at the expense of slightly increased computational complexity.",
      "abstractSource": "https://ietresearch.onlinelibrary.wiley.com/doi/10.1049/ccs2.12022",
      "themes": [
        "Affective computing",
        "Deep learning"
      ]
    },
    {
      "slug": "capsule-nilm",
      "year": 2020,
      "type": "journal",
      "title": "Comprehensive NILM Framework: Device Type Classification and Device Activity Status Monitoring Using Capsule Network",
      "venue": "IEEE Access",
      "citation": "Volume 8, pages 179995-180009",
      "url": "https://doi.org/10.1109/ACCESS.2020.3027664",
      "doi": "10.1109/ACCESS.2020.3027664",
      "authors": [
        "Dipayan Saha",
        "Arnab Bhattacharjee",
        "Dhiman Chowdhury",
        "Eklas Hossain",
        "Md. Moinul Islam"
      ],
      "summary": "Capsule networks for appliance type classification and activity monitoring from energy measurements.",
      "abstract": "Non-intrusive load monitoring (NILM) discerns the individual electrical appliances of a residential or commercial building by disaggregating the accumulated energy consumption data without accessing to the individual components applying a single-point sensor. The fundamental concept is to decompose the aggregate load into a family of appliances that can explain its characteristics. In the age of smart grid networks and sophisticated energy management infrastructures, NILM can be considered as a significant tool pertaining to smart and inexpensive energy metering technique. In this article, a novel NILM solution based on capsule network is proposed, where convolutional neural network (CNN) is employed to extract potential features from a set of non-overlapping energy measurement data segments and the capsule architecture is designed to predict class probabilities of the individual segments. Then, a decision making algorithm is proposed to compute the final classification based on the predicted class probabilities of the segments. The presented research design comprises two unique NILM applications - device type classification from individual sensor recordings stored in COOLL and PLAID public databases, and device activity status monitoring at any particular time instant from aggregated energy consumption data recorded in UK-DALE database. Additionally, substantial experimental investigations have been carried out for device type classification accounting on various types of train and test set distributions as well as individual instrument and house classifications. The presented framework analyzes different parameters and metrics in depth to corroborate the efficacious performance evaluations for real-time applications. Relevant performance comparisons with existing works in literature validate the sustainability of the proposed solution.",
      "abstractSource": "https://experts.boisestate.edu/en/publications/comprehensive-nilm-framework-device-type-classification-and-devic/",
      "themes": [
        "Load monitoring",
        "Capsule networks"
      ]
    },
    {
      "slug": "eye-gaze-video",
      "year": 2019,
      "type": "conference",
      "title": "Eye Gaze Controlled Immersive Video Navigation System for Disabled People",
      "venue": "IEEE Region 10 Humanitarian Technology Conference (R10-HTC)",
      "url": "https://doi.org/10.1109/R10-HTC47129.2019.9042470",
      "doi": "10.1109/R10-HTC47129.2019.9042470",
      "authors": [
        "Dipayan Saha",
        "A. Q. M. S. Sayyed",
        "A. F. M. Saif",
        "Celia Shahnaz",
        "S. A. Fattah"
      ],
      "citation": "Depok City, Indonesia",
      "summary": "An assistive system using eye gaze to navigate immersive video.",
      "abstract": "In recent past, the world has witnessed astounding growth of immersive video technology because of its unique features like self directed control of view and the feeling of presence. Day by day immersive video technology is ushering its dominance in almost everywhere, specially in education, sports, digital marketing and film making. Everyday such applications of immersive video technology are being experienced by numerous people all over the world but there are still many unfortunate people who have no access to such emerging field because of their lack of control over body except eye. An eye gaze controlled immersive video navigating system can act as an assistive device for such disabled people. With the help of such system, these people can participate in the immersive video based learning programs and also get introduced to other immersive video technologies developed for entertainment purpose. The paper presents such two individual systems developed on different eye gaze direction detection algorithms. Both subjective and objective experiments show that systems implemented in this paper can facilitate disable persons with effective and efficient experience of immersive video.",
      "abstractSource": "https://www.researchgate.net/publication/338410199_Eye_Gaze_Controlled_Immersive_Video_Navigation_System_for_Disabled_People",
      "themes": [
        "Assistive technology",
        "Eye tracking"
      ]
    },
    {
      "slug": "malaria-detection",
      "year": 2019,
      "type": "conference",
      "title": "Effectiveness of Convolutional and Capsule Network in Malaria Parasite Detection",
      "venue": "IEEE International Conference on Signal Processing, Information, Communication & Systems (SPICSCON)",
      "url": "https://doi.org/10.1109/SPICSCON48833.2019.9065074",
      "doi": "10.1109/SPICSCON48833.2019.9065074",
      "award": "Best Paper Award",
      "authors": [
        "A. Q. M. S. Sayyed",
        "Dipayan Saha",
        "A. R. Hossain",
        "Celia Shahnaz"
      ],
      "citation": "Dhaka, Bangladesh",
      "summary": "A comparison of convolutional and capsule network approaches to malaria parasite detection.",
      "themes": [
        "Medical imaging",
        "Deep learning"
      ]
    },
    {
      "slug": "eye-gaze-robot",
      "year": 2018,
      "type": "conference",
      "title": "Deep Learning-Based Eye Gaze Controlled Robotic Car",
      "venue": "IEEE Region 10 Humanitarian Technology Conference (R10-HTC)",
      "url": "https://doi.org/10.1109/R10-HTC.2018.8629836",
      "doi": "10.1109/R10-HTC.2018.8629836",
      "authors": [
        "Dipayan Saha"
      ],
      "authorsEtAl": true,
      "citation": "Pages 1-6; Malambe, Sri Lanka",
      "summary": "Eye gaze estimation with deep learning, demonstrated through control of a robotic car.",
      "themes": [
        "Assistive technology",
        "Eye tracking"
      ]
    },
    {
      "slug": "mixed-noise-reduction",
      "year": 2018,
      "type": "conference",
      "title": "A Variational Step for Reduction of Mixed Gaussian-Impulse Noise from Images",
      "venue": "International Conference on Electrical and Computer Engineering (ICECE)",
      "url": "https://doi.org/10.1109/ICECE.2018.8636754",
      "doi": "10.1109/ICECE.2018.8636754",
      "authors": [
        "Mohammad Tariqul Islam",
        "Dipayan Saha",
        "S. M. Mahbubur Rahman",
        "M. Omair Ahmad",
        "M. N. S. Swamy"
      ],
      "citation": "Pages 97-100; Dhaka, Bangladesh",
      "summary": "A variational image-denoising method addressing mixed Gaussian and impulse noise.",
      "abstract": "Reduction of mixed noise is an ill posed problem for the occurrence of contrasting distributions of noise in the image. The mixed noise that is usually encountered is the simultaneous presence of additive white Gaussian noise (AWGN) and impulse noise (IN). A standard approach to denoise an image with such corruption is to apply a rank order filter (ROF) followed by an efficient linear filter to remove the residual noise. However, ROF cannot completely remove the heavy tail of the noise distribution originating from the IN and thus the denoising performance can be suboptimal. In this paper, we present a variational step to remove the heavy tail of the noise distribution. Through experiments, it is shown that this approach can significantly improve the denoising performance of mixed AWGN-IN using well-established methods.",
      "abstractSource": "https://arxiv.org/abs/1811.00244",
      "themes": [
        "Image processing",
        "Noise reduction"
      ]
    },
    {
      "slug": "verichat",
      "year": 2026,
      "type": "conference",
      "title": "VeriChat: An Agentic Conversational AI Assistant for Hardware Security Verification",
      "venue": "IEEE International Conference on Omni-Layer Intelligent Systems (COINS)",
      "url": "https://doi.org/10.1109/COINS69995.2026.11715649",
      "project": "verichat",
      "authors": [
        "Dipayan Saha",
        "Shams Tarek",
        "Khan Thamid Hasan",
        "Sujan Kumar Saha",
        "Mark Tehranipoor",
        "Farimah Farahmandi"
      ],
      "doi": "10.1109/COINS69995.2026.11715649",
      "status": "Accepted",
      "statusNote": "Accepted, as listed in the supplied CV.",
      "summary": "A retrieval-augmented conversational assistant for hardware security verification.",
      "abstract": "Hardware security verification is a multi-stage process in which engineers must navigate complex design analyses, threat considerations, and verification strategies. They often need security-focused guidance, yet current verification environments provide little structured support for such assistance. Although conversational AI could offer such on-demand assistance, directly using general-purpose chatbots like ChatGPT or Gemini is risky due to their tendency to hallucinate and their reliance on static, outdated knowledge. We present VeriChat, a domain-specialized conversational assistant designed to support, rather than replace, existing verification workflows by providing context-aware security guidance. VeriChat employs a retrieval-augmented, multi-agent workflow in which three specialized agents collaboratively minimize hallucinations while improving the transparency and reliability of the response. Beyond question answering, VeriChat integrates open-source EDA tools, including Icarus Verilog, Yosys, and SymbiYosys, to perform syntax checking, synthesis analysis, simulation, and formal verification directly on user-provided RTL designs. Evaluated using a comprehensive methodology, VeriChat achieves a Faithfulness score of 87.73%, significantly outperforming the leading proprietary models. We demonstrate the framework through a hardware Trojan detection case study on an AES S-Box IP, where VeriChat autonomously identifies, simulates, and formally proves a covert key-leakage vulnerability through a multi-turn conversational workflow.",
      "abstractSource": "https://arxiv.org/abs/2607.01668",
      "themes": [
        "Agentic AI",
        "Hardware security"
      ],
      "previewFigure": {
        "src": "assets/frameworks/verichat.png",
        "alt": "VeriChat framework: a query understanding and optimization agent passes an optimized query and topic tags to a hybrid retrieval agent, which provides relevant contexts to a generation agent for the final result",
        "caption": "VeriChat framework"
      },
      "figures": [
        {
          "src": "assets/frameworks/verichat.png",
          "alt": "VeriChat framework: a query understanding and optimization agent passes an optimized query and topic tags to a hybrid retrieval agent, which provides relevant contexts to a generation agent for the final result",
          "caption": "VeriChat framework"
        }
      ]
    },
    {
      "slug": "threat2sva",
      "year": 2026,
      "type": "conference",
      "title": "Threat2SVA: Threat Model and CWE-Aware Security Assertion Generation Using LLM",
      "venue": "Government Microcircuit Applications and Critical Technology Conference (GOMACTech)",
      "url": "https://tehranipoor.ece.ufl.edu/publications/",
      "authors": [
        "Shams Tarek",
        "Dipayan Saha",
        "Sujan Kumar Saha",
        "Mark Tehranipoor",
        "Farimah Farahmandi"
      ],
      "resourceLabel": "View publication listing",
      "summary": "Threat-model and Common Weakness Enumeration (CWE) information guide LLM-based security assertion generation.",
      "themes": [
        "Formal verification",
        "Threat modeling"
      ]
    },
    {
      "slug": "lasset",
      "year": 2026,
      "type": "conference",
      "title": "LAsset: An LLM-assisted Security Asset Identification Framework for System-on-Chip (SoC) Verification",
      "venue": "IEEE/ACM Design, Automation and Test in Europe Conference (DATE)",
      "url": "https://arxiv.org/abs/2601.02624",
      "authors": [
        "Md. Ajoad Hasan",
        "Dipayan Saha",
        "Khan Thamid Hasan",
        "Nashmin Alam",
        "Azim Uddin",
        "Sujan Kumar Saha",
        "Mark Tehranipoor",
        "Farimah Farahmandi"
      ],
      "resourceLabel": "View preprint",
      "date": "2026-01-06",
      "dateLabel": "6 January 2026",
      "dateKind": "Preprint submitted",
      "summary": "An LLM-assisted framework for identifying security assets and their relationships from hardware specifications and RTL designs.",
      "abstract": "The growing complexity of modern system-on-chip (SoC) and IP designs is making security assurance difficult day by day. One of the fundamental steps in the pre-silicon security verification of a hardware design is the identification of security assets, as it substantially influences downstream security verification tasks, such as threat modeling, security property generation, and vulnerability detection. Traditionally, assets are determined manually by security experts, requiring significant time and expertise. To address this challenge, we present LAsset, a novel automated framework that leverages large language models (LLMs) to identify security assets from both hardware design specifications and register-transfer level (RTL) descriptions. The framework performs structural and semantic analysis to identify intra-module primary and secondary assets and derives inter-module relationships to systematically characterize security dependencies at the design level. Experimental results show that the proposed framework achieves high classification accuracy, reaching up to 90% recall rate in SoC design, and 93% recall rate in IP designs. This automation in asset identification significantly reduces manual overhead and supports a scalable path forward for secure hardware development.",
      "abstractSource": "https://arxiv.org/abs/2601.02624",
      "previewFigure": {
        "src": "assets/frameworks/lasset.png",
        "alt": "LAsset framework: input preprocessing, LLM-based security asset generation, and iterative asset refinement for RTL designs",
        "caption": "LAsset framework"
      },
      "figures": [
        {
          "src": "assets/frameworks/lasset.png",
          "alt": "LAsset framework: input preprocessing, LLM-based security asset generation, and iterative asset refinement for RTL designs",
          "caption": "LAsset framework"
        }
      ],
      "themes": [
        "Security assets",
        "Large language models"
      ]
    },
    {
      "slug": "assertain",
      "year": 2026,
      "type": "conference",
      "title": "Assertain: Automated Security Assertion Generation Using Large Language Models",
      "venue": "IEEE Microelectronics Design and Test Symposium (MDTS)",
      "authors": [
        "Shams Tarek",
        "Dipayan Saha",
        "Khan Thamid Hasan",
        "Sujan Kumar Saha",
        "Mark Tehranipoor",
        "Farimah Farahmandi"
      ],
      "url": "https://arxiv.org/abs/2604.01583",
      "resourceLabel": "View preprint",
      "date": "2026-04-02",
      "dateLabel": "2 April 2026",
      "dateKind": "Preprint submitted",
      "summary": "An LLM-based framework combining RTL analysis, CWE mapping, and threat models to generate and refine security properties and SystemVerilog Assertions.",
      "abstract": "The increasing complexity of modern system-on-chip designs amplifies hardware security risks and makes manual security property specification a major bottleneck in formal property verification. This paper presents Assertain, an automated framework that integrates RTL design analysis, Common Weakness Enumeration (CWE) mapping, and threat model intelligence to automatically generate security properties and executable SystemVerilog Assertions. Assertain leverages large language models with a self-reflection refinement mechanism to ensure both syntactic correctness and semantic consistency. Evaluated on 11 representative hardware designs, Assertain outperforms GPT-5 by 61.22%, 59.49%, and 67.92% in correct assertion generation, unique CWE coverage, and architectural flaw detection, respectively. These results demonstrate that Assertain significantly expands vulnerability coverage, improves assertion quality, and reduces manual effort in hardware security verification.",
      "abstractSource": "https://arxiv.org/abs/2604.01583",
      "previewFigure": {
        "src": "assets/frameworks/assertain.png",
        "alt": "Assertain framework: RTL structure and threat mapping feed generation and refinement modules to produce verified SystemVerilog Assertions",
        "caption": "Assertain framework"
      },
      "figures": [
        {
          "src": "assets/frameworks/assertain.png",
          "alt": "Assertain framework: RTL structure and threat mapping feed generation and refinement modules to produce verified SystemVerilog Assertions",
          "caption": "Assertain framework"
        }
      ],
      "themes": [
        "Formal verification",
        "Assertion generation"
      ]
    },
    {
      "slug": "circuit-verification-code",
      "year": 2026,
      "type": "patent",
      "title": "System for Correction of Circuit Verification Code",
      "venue": "U.S. Patent Application Publication",
      "patentNumber": "US 2026/0080138 A1",
      "citation": "U.S. Patent Application Publication No. US 2026/0080138 A1",
      "date": "2026-03-19",
      "dateLabel": "19 March 2026",
      "dateKind": "Published",
      "url": "https://patents.google.com/patent/US20260080138A1/en",
      "resourceLabel": "View patent",
      "authors": [
        "Chandra Bhagavatula",
        "Ryan Eiger",
        "Javad Ghasemi",
        "Shivang Ghetia",
        "Ross Harding",
        "Kartik Hegde",
        "Joseph Miller",
        "Hamid Shojaei",
        "Vineet Thumuluri",
        "Artem Bakalov",
        "Dipayan Saha"
      ],
      "summary": "A published patent application describing techniques for correcting circuit verification code using language models and training data.",
      "abstract": "A system generates verification code for a circuit design, such as a circuit design specified in RTL. An RTL file and specification are parsed to obtain ports, design parameters, and other functionality of the circuit design. The parsed RTL file and specification are processed by an LLM to generate a model including descriptions of the ports, design parameters, basic functionality, end-to-end functionality, corner-case scenarios and error scenarios. The model is processed by an LLM to generate a test plan that is processed by an LLM to generate verification code, such as simulation unit tests or formal verification assertions. The verification code may be revised by an LLM to correct syntax errors, improve performance, generate helper assertions, or generate auxiliary logic.",
      "abstractSource": "https://patents.google.com/patent/US20260080138A1/en",
      "themes": [
        "Verification automation",
        "Large language models"
      ]
    }
  ],
  // Homepage questions: shown one at a time below the statement, each for about 3 seconds.
  heroQuestions: [
      "What if securing a chip took hours, not months?",
      "Which signals in a chip are worth protecting?",
      "Can AI catch a security bug before the chip is built?",
      "Can AI write the security properties experts write by hand?",
      "Can AI agents work together to verify a whole SoC?",
      "Can we trust the hardware that AI writes?",
      "Can a layout leak its secrets before it is fabricated?",
      "Can post-quantum chips keep their secrets safe from side channels?"
  ],
  // Research page: directions shown below the overview illustration, in the same order as the figure.
  // "links" turns the first mention of each name in "how" into a link (publication slug, or a full URL).
  researchDirections: [
    {
      "id": "assets-threats",
      "theme": "teal",
      "title": "Knowing what to protect",
      "why": "Security verification starts with two questions: which signals in a design hold something worth protecting, and how could an attacker reach them? The answers shape every later step, from threat models to security properties. Today, security experts answer these questions by hand, which takes time and does not scale to large SoCs.",
      "how": "We built LLM-based frameworks that answer these questions with far less manual effort. LAsset identifies security assets from design specifications and RTL, and maps how assets in different modules depend on each other. SecID goes a step further and finds secondary assets: the internal signals an attacker could use to reach a primary asset. It combines deterministic RTL analysis, bounded simulation and LLM reasoning, and backs each decision with evidence. ThreatLens uses retrieval-augmented generation and engineer feedback to produce threat models and security test plans.",
      "links": {
        "LAsset": "lasset",
        "SecID": "secid",
        "ThreatLens": "threatlens"
      },
      "papers": [
        {
          "slug": "lasset",
          "label": "LAsset",
          "venue": "DATE 2026"
        },
        {
          "slug": "secid",
          "label": "SecID",
          "venue": "DATE 2027"
        },
        {
          "slug": "threatlens",
          "label": "ThreatLens",
          "venue": "VTS 2025"
        }
      ]
    },
    {
      "id": "rtl-bugs",
      "theme": "teal",
      "title": "Finding security bugs in RTL",
      "why": "A security bug that reaches silicon is often impossible to patch. Catching it at RTL depends on expert reviewers and fixed rule sets, which are slow to adapt to new designs and new weaknesses. General-purpose LLMs lack hardware security knowledge, and a full SoC is far too large for them to read at once.",
      "how": "BugWhisperer fine-tunes an open-source LLM with hardware security knowledge so that it can detect vulnerabilities in RTL, and we released the model for the research community. SoCureLLM handles SoC-scale designs by dividing them into parts an LLM can process. It finds vulnerabilities across RISC-V SoCs and turns what it learns into a reusable database of security policies.",
      "links": {
        "BugWhisperer": "bugwhisperer",
        "SoCureLLM": "socurellm"
      },
      "papers": [
        {
          "slug": "bugwhisperer",
          "label": "BugWhisperer",
          "venue": "VTS 2025"
        },
        {
          "slug": "socurellm",
          "label": "SoCureLLM",
          "venue": "HOST 2025"
        }
      ]
    },
    {
      "id": "security-properties",
      "theme": "teal",
      "title": "Writing security properties",
      "why": "Formal tools can prove that a design is secure, but only against the properties engineers write for them. Writing security properties as SystemVerilog Assertions is slow and needs deep expertise, and a small syntax error is enough to stop the tools.",
      "how": "Assertain combines RTL analysis, mapping to the Common Weakness Enumeration (CWE) and threat models to generate security properties and executable assertions. It then checks and refines its own output until the assertions are both syntactically correct and consistent with the design. At ChipStack, I worked on LLM-guided correction of assertion syntax errors, using knowledge distillation to give a small open model the skill of a much larger one. That work led to a published U.S. patent application.",
      "links": {
        "Assertain": "assertain"
      },
      "papers": [
        {
          "slug": "assertain",
          "label": "Assertain",
          "venue": "MDTS 2026"
        },
        {
          "slug": "circuit-verification-code",
          "label": "U.S. patent application",
          "venue": "2026"
        }
      ]
    },
    {
      "id": "agentic-verification",
      "theme": "teal",
      "title": "Agentic AI across the verification flow",
      "why": "Security verification is a chain of tasks: understanding the design, finding assets, modeling threats, writing tests and properties, and checking the results. Tools that each handle one step leave engineers to connect them by hand. General-purpose chatbots are not a safe substitute, because they hallucinate and rely on outdated knowledge.",
      "how": "Our early study, LLM for SoC Security, examined what LLMs can and cannot do for SoC security and set the direction for this work. SV-LLM connects specialized agents for verification questions, asset identification, threat modeling, test plan and property generation, vulnerability detection and simulation-based bug validation. VeriChat gives engineers an assistant whose three cooperating agents use retrieval to reduce hallucination, and which runs open-source EDA tools such as Icarus Verilog, Yosys and SymbiYosys to check its answers. At Caspia Technologies, I now lead SVx, which brings this agentic approach to formal security verification in industry.",
      "links": {
        "LLM for SoC Security": "llm-soc-security",
        "SV-LLM": "sv-llm",
        "VeriChat": "verichat",
        "SVx": "https://caspiatechnologies.com/svx/"
      },
      "papers": [
        {
          "slug": "llm-soc-security",
          "label": "LLM for SoC Security",
          "venue": "IEEE Access 2024"
        },
        {
          "slug": "sv-llm",
          "label": "SV-LLM",
          "venue": "arXiv 2025"
        },
        {
          "slug": "verichat",
          "label": "VeriChat",
          "venue": "COINS 2026"
        }
      ]
    },
    {
      "id": "data-trust",
      "theme": "lavender",
      "title": "Data and trust for hardware AI",
      "why": "AI methods for hardware security need data, but very few hardware designs are labeled with their security weaknesses, and building such datasets by hand is impractical. At the same time, engineers increasingly use LLMs to write RTL without knowing whether the generated designs are secure.",
      "how": "For the Vulnerable Hardware Database, we built an LLM-based framework that inserts known security weaknesses into finite-state machine designs and checks each result, producing a large open database for training and benchmarking. In Trusting the Machine, we tested RTL generated by leading LLMs and found that most of the designs contained at least one security vulnerability, such as missing access control or a non-secure datapath.",
      "links": {
        "Vulnerable Hardware Database": "vulnerable-hardware-database",
        "Trusting the Machine": "trusting-the-machine"
      },
      "papers": [
        {
          "slug": "vulnerable-hardware-database",
          "label": "Vulnerable Hardware Database",
          "venue": "HOST 2024"
        },
        {
          "slug": "trusting-the-machine",
          "label": "Trusting the Machine",
          "venue": "MLCAD 2025"
        }
      ]
    },
    {
      "id": "side-channels",
      "theme": "sage",
      "title": "Physical side-channel security",
      "why": "Power and electromagnetic side channels can leak secret keys even from cryptography that is mathematically secure. Testing fabricated chips finds these leaks too late to fix cheaply. Analysis at RTL or gate level is earlier, but it misses how the layout shapes power, and accurate layout-level simulation is slow.",
      "how": "Secure Physical Design lays out a roadmap for security sign-off during physical design, including the use of AI at the layout level. PQC-SEP automates side-channel evaluation of post-quantum cryptography designs, from RTL to layout and on fabricated hardware. PD-PSC uses a graph neural network to predict power traces for new layouts, which makes layout-level leakage assessment much faster than simulation. DL-SCADS combines signal decomposition with deep learning to recover secret keys from power and electromagnetic traces of AES and post-quantum designs, showing how strong learning-based attacks have become.",
      "links": {
        "Secure Physical Design": "secure-physical-design",
        "PQC-SEP": "pqc-sep",
        "PD-PSC": "pd-psc",
        "DL-SCADS": "dl-scads"
      },
      "papers": [
        {
          "slug": "secure-physical-design",
          "label": "Secure Physical Design",
          "venue": "IACR ePrint 2022"
        },
        {
          "slug": "pqc-sep",
          "label": "PQC-SEP",
          "venue": "IACR ePrint 2022"
        },
        {
          "slug": "pd-psc",
          "label": "PD-PSC",
          "venue": "ISCAS 2025"
        },
        {
          "slug": "dl-scads",
          "label": "DL-SCADS",
          "venue": "Asilomar 2024"
        }
      ]
    }
  ],
  projects: [
    {
      themes: ["Agentic AI", "Hardware security"],
      slug: 'sv-llm', title: 'SV-LLM', year: '2025',
      area: 'Agentic AI for security verification', publication: 'Preprint',
      summary: 'A multi-agent assistant for system-on-chip security verification.',
      overview: 'SV-LLM brings together question answering, security asset identification, threat modeling, and verification generation in a multi-agent assistant for SoC security.',
      focus: ['Security question answering and asset identification', 'Threat modeling and security test plan generation', 'Testbench and security property generation', 'Security bug detection'],
      links: [{label: 'Read preprint', href: 'https://arxiv.org/abs/2506.20415'}],
      figures: [], sections: []
    },
    {
      themes: ["Agentic AI", "Hardware security"],
      slug: 'verichat', title: 'VeriChat', year: '2025',
      area: 'Retrieval-augmented generation', publication: '',
      summary: 'A multi-retriever chatbot for hardware security verification.',
      overview: 'VeriChat explores retrieval-augmented question answering for hardware security verification, with structured data, algorithmic, and application layers.',
      focus: ['Multiple retrieval methods for hardware security information', 'Structured data and application layers', 'Question answering for security verification'],
      links: [], figures: [], sections: []
    },
    {
      themes: ["SoC security", "Large language models"],
      slug: 'socurellm', title: 'SoCureLLM', year: '2025',
      area: 'Security verification and policy generation', publication: 'IEEE HOST 2025',
      summary: 'Language model driven security verification and policy generation for SoCs.',
      overview: 'SoCureLLM applies language models to large-scale SoC security verification and security policy generation, addressing vulnerabilities across SoC blocks.',
      focus: ['SoC security verification using language models', 'Security policy generation', 'Vulnerability analysis across SoC blocks'],
      links: [{label: 'Read paper', href: 'https://doi.org/10.1109/HOST64725.2025.11050068'}],
      figures: [], sections: []
    },
    {
      themes: ["Threat modeling", "Large language models"],
      slug: 'threatlens', title: 'ThreatLens', year: '2025',
      area: 'Hardware threat modeling', publication: 'IEEE VTS 2025',
      summary: 'LLM guided threat modeling and security test plan generation.',
      overview: 'ThreatLens combines language model guided threat modeling with security test plan generation through interactive flows for hardware systems.',
      focus: ['Hardware security threat modeling', 'Security test plan generation', 'Interactive language model guided workflows'],
      links: [{label: 'Read paper', href: 'https://doi.org/10.1109/VTS65138.2025.11022932'}],
      figures: [], sections: []
    },
    {
      themes: ["Vulnerability detection", "Model fine-tuning"],
      slug: 'bugwhisperer', title: 'BugWhisperer', year: '2025',
      area: 'Hardware vulnerability detection', publication: 'IEEE VTS 2025',
      summary: 'Fine-tuned language models for vulnerability detection in Verilog RTL.',
      overview: 'BugWhisperer investigates fine-tuned language models for detecting SoC hardware vulnerabilities in register-transfer level designs written in Verilog.',
      focus: ['Language model fine-tuning for hardware security', 'Vulnerability detection in RTL', 'Analysis of Verilog designs'],
      links: [{label: 'Read paper', href: 'https://doi.org/10.1109/VTS65138.2025.11022958'}],
      figures: [], sections: []
    },
    {
      themes: ["Side-channel analysis", "Physical design"],
      slug: 'power-side-channel', title: 'Power side-channel assessment', year: '2025',
      area: 'Physical design security', publication: 'IEEE ISCAS 2025',
      summary: 'Machine learning based assessment of power side-channel leakage at physical design.',
      overview: 'This work studies graph neural network based power side-channel leakage assessment at physical design, alongside cell-level assessment using multilayer perceptrons.',
      focus: ['Graph neural networks for physical design leakage assessment', 'Cell-level leakage assessment', 'Machine learning for power side-channel analysis'],
      links: [{label: 'Read paper', href: 'https://doi.org/10.1109/ISCAS56072.2025.11043283'}],
      figures: [], sections: []
    }
  ]
};
