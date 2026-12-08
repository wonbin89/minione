// MINI ONE — bilingual (zh / en) support.
// Shared by index.html, terms.html, privacy.html, refund.html.
// How it works: every translatable element carries data-i18n="key"
// (plain text) or data-i18n-html="key" (keeps inner markup, e.g. hero h1).
// The toggle in the nav switches language, remembers the choice in
// localStorage ("minione-lang"), honours ?lang=en / ?lang=zh, and on first
// visit falls back to the browser language (en -> English, else Chinese).
(function () {
  "use strict";

  var DICT = {
    zh: {
      "__title": "MINI ONE — 企业宣传 · 产品设计 · Logo 设计 · 全套创意服务",
      "__desc": "MINI ONE 全套创意服务：企业宣传、产品设计、Logo 设计、AI 图片与视频，一个团队，从想法到成品。",
      "__title_index": "MINI ONE — 企业宣传 · 产品设计 · Logo 设计 · 全套创意服务",
      "__desc_index": "MINI ONE 全套创意服务：企业宣传、产品设计、Logo 设计、AI 图片与视频，一个团队，从想法到成品。",
      "__title_terms": "服务条款 — MINI ONE",
      "__desc_terms": "MINI ONE 服务条款：定制创意服务（企业宣传片、产品设计、Logo 设计、AI 图片与视频）的合作规则。",
      "__title_privacy": "隐私政策 — MINI ONE",
      "__desc_privacy": "MINI ONE 隐私政策：我们如何收集、使用与保护您的个人信息。",
      "__title_refund": "退款政策 — MINI ONE",
      "__desc_refund": "MINI ONE 退款政策：定制创意服务的费用结算与退款处理方式。",
      "__lang": "zh-CN",
      "nav.services": "服务",
      "nav.process": "流程",
      "nav.contact": "联系",
      "hero.eyebrow": "MINI ONE · 全套创意服务",
      "hero.title": "一个团队，<br><span class=\"dim\">做完一整套。</span>",
      "hero.sub": "企业宣传、产品设计、Logo 设计、AI 图片与视频——从想法到成品，全包了。你只管讲清楚想要什么，剩下的交给我们。",
      "cta.start": "开始合作",
      "cta.services": "看看服务",
      "services.h2": "我们能做的事",
      "services.sub": "五项服务，一套交付。不用东拼西凑找五家供应商。",
      "card1.tag": "01 / 企业宣传",
      "card1.title": "企业宣传片",
      "card1.desc": "品牌故事、形象片、产品发布视频。把公司想说的，拍成别人愿意看完的东西。",
      "card2.tag": "02 / 产品设计",
      "card2.title": "产品设计",
      "card2.desc": "产品外观、包装与视觉设计。让产品在货架和屏幕上，第一眼就被注意到。",
      "card3.tag": "03 / Logo 设计",
      "card3.title": "Logo 设计",
      "card3.desc": "品牌标志与视觉识别。简单、好认、耐看，一个标志用十年也不过时。",
      "card4.tag": "04 / AI 影像",
      "card4.title": "AI 图片与视频",
      "card4.desc": "AI 生成图片、视频与动态内容。出片快、成本低，适合需要大量内容的品牌。",
      "card5.tag": "05 / 全套宣传",
      "card5.title": "全套品牌宣传，一次做完",
      "card5.desc": "策划、设计、拍摄、剪辑、投放素材，全流程一个团队交付。Logo、宣传片、产品图、社媒内容，一次对齐，风格统一。",
      "process.h2": "怎么做",
      "process.sub": "四步，从第一次沟通到成品交付。",
      "step1.title": "聊清楚",
      "step1.desc": "告诉我们你要什么、给谁看、什么时候要。",
      "step2.title": "出方案",
      "step2.desc": "方向、风格、报价一次定好，不返工。",
      "step3.title": "做出来",
      "step3.desc": "设计、拍摄、制作，按方案推进。",
      "step4.title": "交成品",
      "step4.desc": "成品一次交付，格式齐全，直接能用。",
      "contact.h2": "开始合作",
      "contact.sub": "有个想法想落地？先聊聊，方案和报价聊完再定。",
      "contact.cta": "联系我们",
      "contact.note": "联系方式即将更新",
      "footer.terms": "服务条款",
      "footer.privacy": "隐私政策",
      "footer.refund": "退款政策",
      "terms.eyebrow": "MINI ONE · 服务条款",
      "terms.title": "服务条款",
      "terms.updated": "最后更新：2026 年 12 月 8 日",
      "terms.s1.h": "一、适用范围",
      "terms.s1.p1": "本条款适用于 MINI ONE 提供的定制创意服务，包括企业宣传片、产品设计、Logo 设计、AI 图片与视频制作，以及全套宣传服务。您通过本站咨询或委托我们提供服务，即表示您已阅读并同意本条款。",
      "terms.s2.h": "二、服务内容与合作流程",
      "terms.s2.p1": "合作一般按以下流程进行：需求沟通、方案与报价、制作、交付与修改。具体的服务内容、交付形式、交付时间与费用，以双方沟通确认为准。",
      "terms.s2.p2": "本站展示的服务介绍仅为参考，不构成对某一项目具体交付内容的承诺。每个项目以双方最终确认的方案为准。",
      "terms.s3.h": "三、费用与支付",
      "terms.s3.p1": "服务费用按项目单独报价，以双方确认为准。款项按项目约定分阶段支付，具体支付方式与时间在合作开始前由双方确认。",
      "terms.s3.p2": "如项目范围在制作过程中发生变更，费用相应调整，双方协商确认后继续执行。",
      "terms.s4.h": "四、交付与修改",
      "terms.s4.p1": "成品按双方约定的形式交付。修改的范围与次数按项目约定执行；超出约定范围的修改，双方另行协商。",
      "terms.s4.p2": "客户应在收到交付物后及时确认。如在约定时间内未提出异议，视为对当期交付内容的确认。",
      "terms.s5.h": "五、知识产权",
      "terms.s5.p1": "为项目创作的成品，其知识产权归属按双方约定执行。未作约定时，成品的著作权归 MINI ONE 所有，客户获得在约定范围内的使用权。",
      "terms.s5.p2": "客户提供的文字、图片、商标及其他素材，其合法性与权利归属由客户负责，客户应保证该等素材不侵犯任何第三方的合法权益。",
      "terms.s6.h": "六、客户责任",
      "terms.s6.li1": "提供真实、准确、合法的项目资料与素材，并及时配合确认。",
      "terms.s6.li2": "不得将我们的服务用于任何违法违规用途。",
      "terms.s6.li3": "不得冒用 MINI ONE 的名义对外开展业务或作出承诺。",
      "terms.s7.h": "七、取消与终止",
      "terms.s7.p1": "合作开始后，任一方如需取消或终止项目，应及时与对方沟通协商。已完成的工作按实际进度与双方约定结算，具体处理方式以双方协商结果为准。",
      "terms.s8.h": "八、责任限制",
      "terms.s8.p1": "因不可抗力、第三方服务中断、客户提供的资料或素材存在问题等非 MINI ONE 原因导致的延误或损失，MINI ONE 不承担相应责任。MINI ONE 对任一项目的责任，以该项目已收取的服务费用为限。",
      "terms.s9.h": "九、适用法律与争议解决",
      "terms.s9.p1": "本条款的订立、履行与解释适用相关法律法规。因本条款或服务产生的争议，双方应首先友好协商解决；协商不成的，按相关法律法规处理。",
      "terms.s10.h": "十、条款更新",
      "terms.s10.p1": "我们可能根据服务变化更新本条款。更新后的条款将在本站公布，自公布之日起生效。继续使用我们的服务，即表示您接受更新后的条款。",
      "privacy.eyebrow": "MINI ONE · 隐私政策",
      "privacy.title": "隐私政策",
      "privacy.updated": "最后更新：2026 年 12 月 8 日",
      "privacy.s1.h": "一、我们收集的信息",
      "privacy.s1.p1": "我们仅在为您提供服务所必需的范围内收集信息：",
      "privacy.s1.li1": "您主动提供的信息：您在咨询或合作过程中提供的称呼、联系方式、项目需求等。",
      "privacy.s1.li2": "访问信息：您访问本站时产生的浏览器类型、访问时间等基础技术信息，用于保障网站正常运行。",
      "privacy.s1.p2": "我们不会主动要求您提供与服务无关的个人信息，也不会收集您的身份证件号码、银行卡号、密码等敏感信息。",
      "privacy.s2.h": "二、信息的使用",
      "privacy.s2.p1": "我们使用收集到的信息用于以下目的：",
      "privacy.s2.li1": "回复您的咨询，与您沟通项目需求、方案与报价。",
      "privacy.s2.li2": "为您提供、交付与改进我们的服务。",
      "privacy.s2.li3": "履行与您约定的合同义务，以及遵守相关法律法规的要求。",
      "privacy.s3.h": "三、Cookie",
      "privacy.s3.p1": "本站不主动设置用于广告追踪的 Cookie。如您的浏览器或访问环境产生必要的技术 Cookie，仅用于维持网站的基本功能，我们不会借此追踪您的浏览行为或向您投放广告。",
      "privacy.s4.h": "四、信息的共享与披露",
      "privacy.s4.p1": "我们不会出售、出租您的个人信息，也不会将其提供给无关第三方。仅在以下情形下，我们可能共享必要的信息：",
      "privacy.s4.li1": "为向您提供服务所必需，且已采取合理保护措施时。",
      "privacy.s4.li2": "根据法律法规要求，或应有权机关的合法要求时。",
      "privacy.s5.h": "五、信息的安全",
      "privacy.s5.p1": "我们采取合理的技术与管理措施保护您的个人信息，防止未经授权的访问、泄露或篡改。但请您理解，互联网传输无法保证绝对安全，如发现信息可能泄露，请及时通过本站公布的联系方式告知我们。",
      "privacy.s6.h": "六、您的权利",
      "privacy.s6.p1": "您有权查阅、更正或删除我们持有的您的个人信息。如需行使上述权利，请通过本站公布的联系方式与我们联系，我们将在合理时间内予以处理。本站联系方式即将更新，更新后可通过该方式联系我们。",
      "privacy.s7.h": "七、未成年人",
      "privacy.s7.p1": "我们的服务主要面向成年人。未成年人使用本站或委托服务，请在监护人的陪同与指导下进行。",
      "privacy.s8.h": "八、政策更新",
      "privacy.s8.p1": "我们可能根据服务变化更新本政策。更新后的政策将在本站公布，自公布之日起生效。继续使用我们的服务，即表示您接受更新后的政策。",
      "refund.eyebrow": "MINI ONE · 退款政策",
      "refund.title": "退款政策",
      "refund.updated": "最后更新：2026 年 12 月 8 日",
      "refund.s1.h": "一、定制服务的说明",
      "refund.s1.p1": "我们提供的是按客户需求定制的创意服务，包括企业宣传片、产品设计、Logo 设计、AI 图片与视频制作及全套宣传服务。定制服务按单制作，不适用实物商品的无理由退货。",
      "refund.s1.p2": "费用问题以双方在合作开始前确认的报价与约定为准，相关费用处理按本政策执行。",
      "refund.s2.h": "二、按项目阶段协商处理",
      "refund.s2.p1": "如需取消项目或申请退款，我们按项目所处的阶段与已投入的工作量，与客户协商处理：",
      "refund.s2.li1": "需求确认、方案确定之前：尚未投入实质制作工作的，按双方约定处理。",
      "refund.s2.li2": "制作进行中：按已完成的工作量与已投入的成本结算相应费用，剩余部分按双方约定处理。",
      "refund.s2.li3": "成品已交付：成品已按约定交付且符合约定标准的，一般不予退款；如成品存在与约定明显不符的质量问题，我们将优先通过修改完善予以解决。",
      "refund.s3.h": "三、定金",
      "refund.s3.p1": "为安排排期并启动制作，项目开始前可能收取定金。定金的处理方式按双方在合作开始前的约定执行，具体以当次项目的约定为准。",
      "refund.s4.h": "四、不予退款的情形",
      "refund.s4.p1": "出现以下情形的，一般不予退款：",
      "refund.s4.li1": "成品已按约定交付，且符合双方确认的标准与要求。",
      "refund.s4.li2": "因客户提供的素材、资料存在问题，或客户中途变更需求，导致需要返工或无法按原方案交付。",
      "refund.s4.li3": "客户单方面取消项目，但制作工作已经实质开展并产生了相应成本。",
      "refund.s5.h": "五、退款方式",
      "refund.s5.p1": "经双方协商确定退款的，退款一般按原支付路径退回。具体的退款方式与处理时间由双方协商确定。",
      "refund.s6.h": "六、如何申请",
      "refund.s6.p1": "如需申请退款或取消项目，请通过本站公布的联系方式与我们联系，并说明项目名称与具体原因，我们将在收到申请后与您沟通处理。本站联系方式即将更新，更新后可通过该方式联系我们。",
      "refund.s7.h": "七、政策更新",
      "refund.s7.p1": "我们可能根据服务变化更新本政策。更新后的政策将在本站公布，自公布之日起生效。继续使用我们的服务，即表示您接受更新后的政策。"
    },
    en: {
      "__title": "MINI ONE — Corporate Films · Product Design · Logo Design · Full Creative Services",
      "__desc": "MINI ONE full creative services: corporate films, product design, logo design, AI images and video. One team, from idea to finished work.",
      "__title_index": "MINI ONE — Corporate Films · Product Design · Logo Design · Full Creative Services",
      "__desc_index": "MINI ONE full creative services: corporate films, product design, logo design, AI images and video. One team, from idea to finished work.",
      "__title_terms": "Terms of Service — MINI ONE",
      "__desc_terms": "MINI ONE Terms of Service: the rules for our custom creative services (corporate films, product design, logo design, AI images and video).",
      "__title_privacy": "Privacy Policy — MINI ONE",
      "__desc_privacy": "MINI ONE Privacy Policy: how we collect, use and protect your personal information.",
      "__title_refund": "Refund Policy — MINI ONE",
      "__desc_refund": "MINI ONE Refund Policy: how fees and refunds work for our custom creative services.",
      "__lang": "en",
      "nav.services": "Services",
      "nav.process": "Process",
      "nav.contact": "Contact",
      "hero.eyebrow": "MINI ONE · Full Creative Services",
      "hero.title": "One team,<br><span class=\"dim\">the whole package.</span>",
      "hero.sub": "Corporate films, product design, logo design, AI images and video — from idea to finished work, all in one place. You tell us what you want. We handle the rest.",
      "cta.start": "Start a project",
      "cta.services": "See services",
      "services.h2": "What we do",
      "services.sub": "Five services, one delivery. No need to juggle five different vendors.",
      "card1.tag": "01 / Corporate Films",
      "card1.title": "Corporate Films",
      "card1.desc": "Brand stories, image films, product launch videos. We turn what your company wants to say into something people actually watch to the end.",
      "card2.tag": "02 / Product Design",
      "card2.title": "Product Design",
      "card2.desc": "Product appearance, packaging and visual design. So your product gets noticed at first glance — on the shelf and on screen.",
      "card3.tag": "03 / Logo Design",
      "card3.title": "Logo Design",
      "card3.desc": "Brand marks and visual identity. Simple, memorable, built to last — one logo that still works ten years from now.",
      "card4.tag": "04 / AI Imagery",
      "card4.title": "AI Images & Video",
      "card4.desc": "AI-generated images, video and motion content. Fast to produce, low in cost — made for brands that need a lot of content.",
      "card5.tag": "05 / Full Campaign",
      "card5.title": "The full brand campaign, done in one go",
      "card5.desc": "Strategy, design, filming, editing and ad-ready assets — delivered by one team, end to end. Logo, films, product shots and social content, aligned in one consistent style.",
      "process.h2": "How it works",
      "process.sub": "Four steps, from first conversation to finished delivery.",
      "step1.title": "Talk it through",
      "step1.desc": "Tell us what you need, who it's for, and when you need it.",
      "step2.title": "Get the plan",
      "step2.desc": "Direction, style and quote agreed up front. No rework.",
      "step3.title": "We make it",
      "step3.desc": "Design, filming and production, following the plan.",
      "step4.title": "Delivery",
      "step4.desc": "Finished work delivered in one go, in every format you need. Ready to use.",
      "contact.h2": "Let's work together",
      "contact.sub": "Have an idea to bring to life? Let's talk first — scope and quote come after the conversation.",
      "contact.cta": "Contact us",
      "contact.note": "Contact details coming soon",
      "footer.terms": "Terms of Service",
      "footer.privacy": "Privacy Policy",
      "footer.refund": "Refund Policy",
      "terms.eyebrow": "MINI ONE · Terms of Service",
      "terms.title": "Terms of Service",
      "terms.updated": "Last updated: December 8, 2026",
      "terms.s1.h": "1. Scope",
      "terms.s1.p1": "These Terms apply to the custom creative services provided by MINI ONE, including corporate films, product design, logo design, AI image and video production, and full campaign services. By contacting us through this website or engaging us to provide services, you confirm that you have read and agree to these Terms.",
      "terms.s2.h": "2. Services and Process",
      "terms.s2.p1": "Engagements generally follow these steps: requirements discussion, proposal and quotation, production, delivery and revisions. The specific scope, deliverables, delivery format, timeline and fees for each project are as confirmed by both parties.",
      "terms.s2.p2": "Service descriptions shown on this website are for reference only and do not constitute a commitment to the specific deliverables of any project. Each project is governed by the proposal finally confirmed by both parties.",
      "terms.s3.h": "3. Fees and Payment",
      "terms.s3.p1": "Fees are quoted per project and as confirmed by both parties. Payments are made in stages as agreed for the project; the payment method and schedule are confirmed by both parties before work begins.",
      "terms.s3.p2": "If the project scope changes during production, fees will be adjusted accordingly and work will continue once both parties have agreed.",
      "terms.s4.h": "4. Delivery and Revisions",
      "terms.s4.p1": "Deliverables are provided in the format agreed by both parties. The scope and number of revisions follow the project agreement; revisions beyond the agreed scope are subject to separate discussion.",
      "terms.s4.p2": "Clients should confirm deliverables promptly upon receipt. If no objection is raised within the agreed period, the deliverables for that stage are deemed accepted.",
      "terms.s5.h": "5. Intellectual Property",
      "terms.s5.p1": "Ownership of intellectual property in the deliverables created for a project is as agreed by both parties. Where nothing is agreed, the copyright in the deliverables belongs to MINI ONE, and the client receives a licence to use them within the agreed scope.",
      "terms.s5.p2": "The client is responsible for the legality and ownership of any text, images, trademarks and other materials it provides, and warrants that such materials do not infringe the lawful rights of any third party.",
      "terms.s6.h": "6. Client Responsibilities",
      "terms.s6.li1": "Provide true, accurate and lawful project information and materials, and confirm things promptly.",
      "terms.s6.li2": "Do not use our services for any unlawful purpose.",
      "terms.s6.li3": "Do not use the MINI ONE name to conduct business or make commitments to others.",
      "terms.s7.h": "7. Cancellation and Termination",
      "terms.s7.p1": "If either party needs to cancel or terminate a project after work has begun, the parties should discuss it promptly. Work already completed will be settled according to actual progress and the parties' agreement, with the specific handling as agreed between them.",
      "terms.s8.h": "8. Limitation of Liability",
      "terms.s8.p1": "MINI ONE is not liable for delays or losses caused by force majeure, interruptions to third-party services, or problems with materials or information provided by the client, or other causes not attributable to MINI ONE. MINI ONE's liability for any project is limited to the fees already paid for that project.",
      "terms.s9.h": "9. Governing Law and Dispute Resolution",
      "terms.s9.p1": "The formation, performance and interpretation of these Terms are governed by applicable laws and regulations. Disputes arising from these Terms or the services should first be resolved through friendly negotiation; if negotiation fails, they will be handled in accordance with applicable laws and regulations.",
      "terms.s10.h": "10. Updates to these Terms",
      "terms.s10.p1": "We may update these Terms as our services change. Updated Terms will be published on this website and take effect from the date of publication. Continued use of our services means you accept the updated Terms.",
      "privacy.eyebrow": "MINI ONE · Privacy Policy",
      "privacy.title": "Privacy Policy",
      "privacy.updated": "Last updated: December 8, 2026",
      "privacy.s1.h": "1. Information We Collect",
      "privacy.s1.p1": "We collect information only to the extent necessary to provide our services:",
      "privacy.s1.li1": "Information you provide: the name, contact details, project requirements and similar information you share when contacting us or working with us.",
      "privacy.s1.li2": "Access information: basic technical information generated when you visit this website, such as browser type and time of access, used to keep the website running properly.",
      "privacy.s1.p2": "We will not ask you for personal information unrelated to our services, and we do not collect sensitive information such as ID numbers, bank card numbers or passwords.",
      "privacy.s2.h": "2. How We Use Information",
      "privacy.s2.p1": "We use the information we collect for the following purposes:",
      "privacy.s2.li1": "To respond to your enquiries and discuss project requirements, proposals and quotations with you.",
      "privacy.s2.li2": "To provide, deliver and improve our services.",
      "privacy.s2.li3": "To fulfil our contractual obligations to you and to comply with applicable laws and regulations.",
      "privacy.s3.h": "3. Cookies",
      "privacy.s3.p1": "This website does not set cookies for advertising tracking. Any technical cookies generated by your browser or browsing environment are used only to maintain the basic functions of the website; we do not use them to track your browsing or serve you ads.",
      "privacy.s4.h": "4. Sharing and Disclosure",
      "privacy.s4.p1": "We do not sell or rent your personal information, nor do we provide it to unrelated third parties. We may share necessary information only in the following cases:",
      "privacy.s4.li1": "Where it is necessary to provide you with our services and reasonable safeguards are in place.",
      "privacy.s4.li2": "Where required by law or by a lawful request from a competent authority.",
      "privacy.s5.h": "5. Information Security",
      "privacy.s5.p1": "We take reasonable technical and management measures to protect your personal information against unauthorised access, disclosure or alteration. Please understand, however, that internet transmission cannot be guaranteed completely secure. If you suspect your information may have been exposed, please let us know promptly through the contact details published on this website.",
      "privacy.s6.h": "6. Your Rights",
      "privacy.s6.p1": "You have the right to access, correct or delete the personal information we hold about you. To exercise these rights, please contact us through the contact details published on this website and we will handle your request within a reasonable time. Our contact details are coming soon; once updated, you can reach us through them.",
      "privacy.s7.h": "7. Minors",
      "privacy.s7.p1": "Our services are primarily intended for adults. Minors using this website or engaging our services should do so with the accompaniment and guidance of a guardian.",
      "privacy.s8.h": "8. Updates to this Policy",
      "privacy.s8.p1": "We may update this Policy as our services change. The updated Policy will be published on this website and take effect from the date of publication. Continued use of our services means you accept the updated Policy.",
      "refund.eyebrow": "MINI ONE · Refund Policy",
      "refund.title": "Refund Policy",
      "refund.updated": "Last updated: December 8, 2026",
      "refund.s1.h": "1. About Custom Services",
      "refund.s1.p1": "We provide custom creative services tailored to each client's needs, including corporate films, product design, logo design, AI image and video production, and full campaign services. Custom services are made to order and are not subject to no-reason returns as with physical goods.",
      "refund.s1.p2": "Fees are governed by the quotation and terms confirmed by both parties before work begins, and any fee matters are handled under this Policy.",
      "refund.s2.h": "2. Handling by Project Stage",
      "refund.s2.p1": "If you need to cancel a project or request a refund, we will discuss it with you based on the stage of the project and the work already invested:",
      "refund.s2.li1": "Before requirements are confirmed and the proposal is agreed: no substantial production work has been invested yet; handled as agreed by both parties.",
      "refund.s2.li2": "During production: fees are settled according to the work completed and costs already incurred; the remainder is handled as agreed by both parties.",
      "refund.s2.li3": "After final delivery: if the deliverables have been delivered as agreed and meet the agreed standard, refunds are generally not available. If the deliverables have a clear quality issue against what was agreed, we will first resolve it through revisions.",
      "refund.s3.h": "3. Deposits",
      "refund.s3.p1": "A deposit may be collected before a project starts to secure scheduling and begin production. How the deposit is handled follows what both parties agreed before the project began, as specified in that project's agreement.",
      "refund.s4.h": "4. Cases Where Refunds Are Not Available",
      "refund.s4.p1": "Refunds are generally not available in the following cases:",
      "refund.s4.li1": "The deliverables have been delivered as agreed and meet the standards and requirements confirmed by both parties.",
      "refund.s4.li2": "Rework is needed, or delivery under the original plan is not possible, because of problems with materials or information provided by the client, or because the client changed requirements midway.",
      "refund.s4.li3": "The client cancels the project unilaterally after production work has substantially begun and costs have been incurred.",
      "refund.s5.h": "5. How Refunds Are Made",
      "refund.s5.p1": "Where a refund is agreed after discussion between both parties, it will generally be returned via the original payment method. The specific refund method and timeframe are as agreed by both parties.",
      "refund.s6.h": "6. How to Apply",
      "refund.s6.p1": "To request a refund or cancel a project, please contact us through the contact details published on this website, stating the project name and the reason. We will discuss it with you after receiving your application. Our contact details are coming soon; once updated, you can reach us through them.",
      "refund.s7.h": "7. Updates to this Policy",
      "refund.s7.p1": "We may update this Policy as our services change. The updated Policy will be published on this website and take effect from the date of publication. Continued use of our services means you accept the updated Policy."
    }
  };

  var KEY = "minione-lang";

  function readLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q === "en" || q === "zh") return q;
      var saved = window.localStorage.getItem(KEY);
      if (saved === "en" || saved === "zh") return saved;
    } catch (e) { /* storage unavailable: fall through */ }
    var nav = (navigator.language || navigator.userLanguage || "zh").toLowerCase();
    return nav.indexOf("en") === 0 ? "en" : "zh";
  }

  function apply(lang) {
    var dict = DICT[lang] || DICT.zh;
    document.documentElement.lang = dict["__lang"];
    // Per-page title / meta: index, terms, privacy, refund each keep their own.
    var page = (window.location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
    document.title = dict["__title_" + page] || dict["__title"];
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", dict["__desc_" + page] || dict["__desc"]);
    var els = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) {
      var k = els[i].getAttribute("data-i18n");
      if (dict[k] !== undefined) els[i].textContent = dict[k];
    }
    var htmlEls = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlEls.length; j++) {
      var k2 = htmlEls[j].getAttribute("data-i18n-html");
      if (dict[k2] !== undefined) htmlEls[j].innerHTML = dict[k2];
    }
    var btn = document.getElementById("langToggle");
    if (btn) {
      btn.textContent = lang === "zh" ? "EN" : "中文";
      btn.setAttribute("aria-label", lang === "zh" ? "Switch to English" : "切换到中文");
      btn.setAttribute("lang", lang === "zh" ? "en" : "zh-CN");
    }
    try { window.localStorage.setItem(KEY, lang); } catch (e) { /* ignore */ }
  }

  var current = readLang();
  apply(current);

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("langToggle");
    if (btn) {
      btn.addEventListener("click", function () {
        current = current === "zh" ? "en" : "zh";
        apply(current);
      });
    }
  });

  // Expose for debugging / verification only.
  window.MINIONE_I18N = { apply: apply, dict: DICT };
})();
