const servicePhysiotherapy = "/assets/service-physiotherapy.jpg";
const serviceChiropractic = "/assets/service-chiropractic.jpg";
const serviceMassage = "/assets/service-massage.jpg";
const serviceAcupuncture = "/assets/service-acupuncture.jpg";
const serviceNaturopathic = "/assets/service-naturopathic.jpg";
const serviceChiropody = "/assets/service-chiropody.jpg";
const serviceMva = "/assets/service-mva.jpg";
const serviceSlipFall = "/assets/service-slip-fall.jpg";
const serviceTelerehab = "/assets/service-telerehab.jpg";
const serviceExopod = "/assets/service-exopod.jpg";
const serviceWsib = "/assets/service-wsib.jpg";
const serviceNonRmtMassage = "/assets/service-non-rmt-massage.jpg";
const servicePersonalizedWellness = "/assets/service-personalized-wellness.jpg";
const serviceOsteopathy = "/assets/service-osteopathy.jpg";

// Biometric service placeholders — awaiting client-supplied imagery
const serviceFce = "/assets/therapy-shoulder.jpg";
const serviceFmc = "/assets/therapy-hand.jpg";
const service3dMovement = "/assets/therapy-neck.jpg";
const serviceErgonomic = "/assets/program-ergonomic-assessment.jpg";
const serviceGrip = "/assets/service-chiropody.jpg";
const serviceHrv = "/assets/recovery-center.jpg";
const serviceFallRisk = "/assets/program-senior-balance.jpg";

// Insurance & legal service placeholders — awaiting client imagery
const serviceRtw = "/assets/program-ergonomic-assessment.jpg";
const serviceRts = "/assets/therapy-shoulder.jpg";
const serviceMedicoLegal = "/assets/service-wsib.jpg";

export type ServiceCategory =
  | "clinical"
  | "biometric"
  | "insurance-legal"
  | "corporate"
  | "senior";

export interface Service {
  slug: string;
  category: ServiceCategory;
  image: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  benefits: string[];
  conditions: string[];
  process: string[];
  duration: string;
  frequency: string;
  whatToExpect: string;
  faqs: { q: string; a: string }[];
  externalLink?: { url: string; label: string };
}

export const serviceCategories: { id: ServiceCategory; label: string; description: string }[] = [
  { id: "clinical", label: "Clinical Therapies", description: "Evidence-based hands-on treatment for recovery and pain management." },
  { id: "biometric", label: "Biometric Assessment", description: "Objective, data-driven evaluations that feed the Apex Vault Passport." },
  { id: "insurance-legal", label: "Insurance & Legal", description: "MVA, WSIB, and slip-and-fall rehabilitation with direct billing and medico-legal reporting." },
  { id: "corporate", label: "Corporate Health", description: "Workplace wellness, ergonomic assessments, and return-to-work programs." },
  { id: "senior", label: "Senior Care", description: "Fall prevention, balance training, and TeleRehab for aging-in-place." },
];

export const services: Service[] = [
  {
    slug: "physiotherapy",
    category: "clinical",
    image: servicePhysiotherapy,
    title: "Physiotherapy",
    shortDesc: "Evidence-based treatment to restore movement, reduce pain, and improve physical function after injury or surgery.",
    longDesc: "Our registered physiotherapists use evidence-based techniques including manual therapy, therapeutic exercises, electrotherapy, and education to help you recover from injuries, manage chronic conditions, and optimize your physical performance. Whether you're recovering from surgery, dealing with a sports injury, or managing ongoing pain, we create personalized treatment plans tailored to your unique needs and recovery goals.",
    benefits: ["Reduced pain & inflammation", "Improved mobility & flexibility", "Faster post-surgery recovery", "Injury prevention strategies", "Personalized exercise programs"],
    conditions: ["Back & neck pain", "Sports injuries", "Post-surgical rehabilitation", "Arthritis & joint pain", "Sciatica", "Frozen shoulder"],
    process: ["Initial assessment & diagnosis", "Custom treatment plan creation", "Hands-on therapy sessions", "Home exercise prescription", "Progress monitoring & adjustment"],
    duration: "45–60 minutes per session",
    frequency: "2–3 times per week initially",
    whatToExpect: "During your first visit, your physiotherapist will conduct a thorough assessment including your medical history, range of motion tests, strength evaluations, and functional movement analysis. Based on the findings, a personalized treatment plan is developed. Sessions typically combine hands-on manual therapy with guided exercises. You'll also receive a tailored home exercise program to support your recovery between appointments.",
    faqs: [
      { q: "Do I need a doctor's referral for physiotherapy?", a: "No referral is needed. You can book directly with our clinic. However, some insurance plans may require a referral for coverage — check with your provider." },
      { q: "How many sessions will I need?", a: "This varies depending on your condition. Many patients see improvement within 4–6 sessions, while complex injuries may require a longer treatment plan." },
      { q: "Is physiotherapy covered by insurance?", a: "Yes, most extended health plans cover physiotherapy. We offer direct billing for many major insurance providers." },
      { q: "What should I wear to my appointment?", a: "Wear comfortable, loose-fitting clothing that allows your therapist to access the affected area. Athletic wear is ideal." },
    ],
  },
  {
    slug: "chiropractic-care",
    category: "clinical",
    image: serviceChiropractic,
    title: "Chiropractic Care",
    shortDesc: "Spinal adjustments and musculoskeletal care to relieve pain, restore alignment, and promote natural healing.",
    longDesc: "Our licensed chiropractors specialize in diagnosing and treating neuromuscular disorders through manual spinal adjustments and manipulation. Chiropractic care at Apex Rehab focuses on reducing pain, improving joint function, and supporting the body's natural ability to heal. We treat conditions including back pain, neck pain, headaches, sciatica, and postural imbalances using gentle, targeted techniques suited to your comfort level.",
    benefits: ["Spinal alignment correction", "Natural pain relief without medication", "Improved posture", "Enhanced nervous system function", "Greater range of motion"],
    conditions: ["Herniated discs", "Chronic headaches & migraines", "Neck stiffness", "Lower back pain", "Postural imbalances", "TMJ disorders"],
    process: ["Spinal & postural assessment", "X-ray review (if needed)", "Gentle spinal adjustments", "Soft tissue therapy", "Ergonomic & lifestyle advice"],
    duration: "30–45 minutes per session",
    frequency: "1–3 times per week",
    whatToExpect: "Your first chiropractic visit includes a detailed spinal and postural assessment. The chiropractor will discuss your symptoms, perform orthopedic and neurological tests, and may recommend X-rays. Treatment involves gentle spinal adjustments — you may hear a popping sound, which is completely normal. Most patients feel relief after the first session. A follow-up schedule will be recommended based on your condition.",
    faqs: [
      { q: "Are chiropractic adjustments safe?", a: "Yes, chiropractic care is a well-established, safe treatment when performed by a licensed professional. Our chiropractors use gentle techniques tailored to your comfort." },
      { q: "Will the adjustment hurt?", a: "Most patients feel minimal discomfort. You may experience mild soreness afterward, similar to after a workout, which typically resolves within 24 hours." },
      { q: "How quickly will I see results?", a: "Many patients experience relief after the first visit. Chronic conditions may require several sessions for lasting improvement." },
      { q: "Can children receive chiropractic care?", a: "Yes, chiropractic care is safe for all ages. Pediatric adjustments use very gentle, low-force techniques." },
    ],
  },
  {
    slug: "massage-therapy",
    category: "clinical",
    image: serviceMassage,
    title: "Massage Therapy",
    shortDesc: "Therapeutic massage to relieve muscle tension, reduce stress, and accelerate recovery from injury.",
    longDesc: "Our registered massage therapists provide targeted therapeutic massage to address pain, tension, and mobility restrictions. We offer deep tissue massage, myofascial release, trigger point therapy, and relaxation techniques to support your rehabilitation journey. Massage therapy at Apex Rehab is integrated with your overall treatment plan to enhance recovery outcomes and promote whole-body wellness.",
    benefits: ["Muscle tension relief", "Stress & anxiety reduction", "Improved circulation", "Enhanced flexibility", "Better sleep quality"],
    conditions: ["Chronic muscle tension", "Fibromyalgia", "Tension headaches", "Repetitive strain injuries", "Sports-related soreness", "Stress & fatigue"],
    process: ["Health history review", "Targeted assessment of problem areas", "Customized massage techniques", "Post-treatment stretching guidance", "Follow-up care recommendations"],
    duration: "30–90 minutes per session",
    frequency: "Weekly or bi-weekly",
    whatToExpect: "Your massage therapist will begin with a brief health history review and discuss your areas of concern. You'll be asked to undress to your comfort level and lie on a padded table under a sheet. The therapist uses professional draping at all times. Treatment pressure is adjusted based on your feedback. After the session, you may be given stretching recommendations and advised to stay hydrated.",
    faqs: [
      { q: "What type of massage is best for me?", a: "Our therapists will recommend the best approach based on your needs — deep tissue for chronic tension, relaxation massage for stress, or sports massage for athletic recovery." },
      { q: "How often should I get a massage?", a: "For therapeutic purposes, weekly sessions are ideal initially. For maintenance, bi-weekly or monthly sessions work well." },
      { q: "Is massage therapy covered by insurance?", a: "Yes, registered massage therapy is covered by most extended health plans. We offer direct billing where available." },
      { q: "Can I request a specific pressure level?", a: "Absolutely. Communication is key — your therapist will check in during the session and adjust pressure to your preference." },
    ],
  },
  {
    slug: "acupuncture",
    category: "clinical",
    image: serviceAcupuncture,
    title: "Acupuncture",
    shortDesc: "Traditional acupuncture therapy to manage pain, reduce inflammation, and support the body's healing response.",
    longDesc: "Acupuncture at Apex Rehab combines traditional Chinese medicine principles with modern clinical evidence to provide effective pain management and healing support. Our trained practitioners use fine, sterile needles at specific points to stimulate the nervous system, reduce inflammation, and promote natural pain relief. Acupuncture is particularly effective for chronic pain, headaches, stress-related conditions, and as a complement to physiotherapy.",
    benefits: ["Natural pain management", "Reduced inflammation", "Improved energy flow", "Stress & anxiety relief", "Complementary to other treatments"],
    conditions: ["Chronic pain syndromes", "Migraines & tension headaches", "Osteoarthritis", "Nerve pain & neuropathy", "Insomnia", "Digestive issues"],
    process: ["Consultation & tongue/pulse diagnosis", "Identification of treatment points", "Sterile needle insertion", "20–30 minutes of rest with needles", "Post-session wellness check"],
    duration: "45–60 minutes per session",
    frequency: "1–2 times per week",
    whatToExpect: "During your first visit, the practitioner will ask about your health history, examine your tongue and pulse (part of traditional diagnosis), and identify the best acupuncture points. Very fine, sterile needles are gently inserted — most patients feel little to no pain. You'll rest comfortably for 20–30 minutes while the needles work. Many people feel deeply relaxed or even fall asleep during treatment.",
    faqs: [
      { q: "Does acupuncture hurt?", a: "Most patients feel only a slight tingling or dull sensation. The needles used are extremely thin — much finer than injection needles." },
      { q: "How many sessions are needed?", a: "Acute conditions may improve in 3–5 sessions. Chronic conditions typically require 8–12 sessions for optimal results." },
      { q: "Is acupuncture safe?", a: "Yes, when performed by a trained practitioner using sterile, single-use needles. Side effects are rare and minimal." },
      { q: "Can acupuncture be combined with other treatments?", a: "Absolutely. Acupuncture works very well alongside physiotherapy, chiropractic care, and massage therapy." },
    ],
  },
  {
    slug: "naturopathic-medicine",
    category: "clinical",
    image: serviceNaturopathic,
    title: "Naturopathic Medicine",
    shortDesc: "Holistic health care combining natural therapies with clinical science to treat the root cause of illness.",
    longDesc: "Our naturopathic doctors take a whole-body approach to health, combining natural therapies with modern diagnostic tools to identify and treat the underlying causes of your health concerns. Services include clinical nutrition, botanical medicine, lifestyle counselling, and supplementation. Naturopathic medicine at Apex Rehab complements your rehabilitation by optimizing overall health, boosting immune function, and supporting long-term wellness.",
    benefits: ["Root-cause treatment approach", "Personalized nutrition plans", "Immune system support", "Hormonal balance optimization", "Reduced reliance on medications"],
    conditions: ["Chronic fatigue", "Hormonal imbalances", "Digestive disorders", "Allergies & food sensitivities", "Weight management", "Autoimmune conditions"],
    process: ["Comprehensive health intake", "Lab testing & diagnostics", "Individualized treatment plan", "Nutritional & supplement guidance", "Ongoing monitoring & adjustments"],
    duration: "60–90 minutes (initial), 30–45 minutes (follow-up)",
    frequency: "Monthly or as needed",
    whatToExpect: "Your initial naturopathic consultation is thorough — expect a detailed review of your health history, diet, lifestyle, stress levels, and current medications. The doctor may order blood work or specialized tests. A personalized plan is created that may include dietary changes, herbal supplements, and lifestyle modifications. Follow-up visits track your progress and refine the plan.",
    faqs: [
      { q: "What conditions can naturopathic medicine treat?", a: "It addresses a wide range including digestive issues, hormonal imbalances, chronic fatigue, skin conditions, allergies, and stress-related health concerns." },
      { q: "Will I need to stop my current medications?", a: "No. Naturopathic doctors work alongside your existing medical team. Any changes to medications are coordinated with your primary care provider." },
      { q: "Are naturopathic treatments evidence-based?", a: "Yes, our naturopathic doctors use clinically validated natural therapies backed by scientific research." },
      { q: "Is naturopathic medicine covered by insurance?", a: "Many extended health plans cover naturopathic medicine. Check with your provider for details on your coverage." },
    ],
  },
  {
    slug: "chiropody",
    category: "clinical",
    image: serviceChiropody,
    title: "Chiropody (Foot Care)",
    shortDesc: "Professional foot care for pain relief, injury prevention, and treatment of common foot conditions.",
    longDesc: "Our registered chiropodists provide comprehensive foot care including assessment, diagnosis, and treatment of conditions such as plantar fasciitis, bunions, ingrown toenails, diabetic foot care, and custom orthotics. Healthy feet are essential to mobility and recovery — our chiropody services ensure your foundation is strong, helping you stay active and pain-free throughout your rehabilitation and beyond.",
    benefits: ["Pain-free mobility", "Custom orthotic fitting", "Diabetic foot protection", "Preventive foot health", "Improved walking mechanics"],
    conditions: ["Plantar fasciitis", "Bunions & hammertoes", "Ingrown toenails", "Diabetic foot complications", "Flat feet & arch pain", "Heel spurs"],
    process: ["Foot & gait assessment", "Diagnosis & treatment plan", "In-office treatment procedures", "Custom orthotic fitting (if needed)", "Preventive care education"],
    duration: "30–45 minutes per session",
    frequency: "Every 4–8 weeks",
    whatToExpect: "Your chiropodist will examine your feet, assess your gait (walking pattern), and discuss any pain or concerns. Treatment may include nail care, callus removal, padding, or recommendations for custom orthotics. If orthotics are needed, a mold or scan of your feet will be taken. The chiropodist will also provide advice on proper footwear and preventive foot care.",
    faqs: [
      { q: "What's the difference between chiropody and podiatry?", a: "They are essentially the same profession. In Ontario, foot care specialists are called chiropodists. Both treat foot and lower limb conditions." },
      { q: "Do I need custom orthotics?", a: "Not everyone does. After assessment, your chiropodist will recommend orthotics only if they would benefit your condition and biomechanics." },
      { q: "How long do custom orthotics last?", a: "Quality custom orthotics typically last 3–5 years with proper care. They may need occasional adjustments." },
      { q: "Is chiropody covered by insurance?", a: "Yes, chiropody is covered by most extended health plans. Custom orthotics may also be covered — check your policy for specifics." },
    ],
  },
  {
    slug: "motor-vehicle-accident-rehabilitation",
    category: "insurance-legal",
    image: serviceMva,
    title: "Motor Vehicle Accident Rehabilitation",
    shortDesc: "Comprehensive rehab programs for whiplash, soft tissue injuries, and trauma from motor vehicle accidents.",
    longDesc: "If you've been injured in a motor vehicle accident, Apex Rehab provides a coordinated, multidisciplinary approach to your recovery. Our team works together to treat whiplash, concussions, soft tissue injuries, and chronic pain resulting from collisions. We handle all insurance documentation and direct billing, so you can focus entirely on getting better. Early intervention is key — contact us as soon as possible after your accident.",
    benefits: ["Multidisciplinary care team", "Direct insurance billing", "Complete documentation support", "Pain & mobility restoration", "Concussion management"],
    conditions: ["Whiplash injuries", "Concussions & post-concussion syndrome", "Soft tissue damage", "Chronic post-accident pain", "Spinal injuries", "PTSD-related tension"],
    process: ["Emergency intake & assessment", "Insurance & documentation setup", "Multi-therapy treatment plan", "Regular progress evaluations", "Return-to-activity planning"],
    duration: "45–60 minutes per session",
    frequency: "3–5 times per week initially",
    whatToExpect: "After an MVA, early treatment is crucial. Your first visit includes a detailed assessment of all injuries, even those with delayed symptoms. Our team coordinates physiotherapy, chiropractic, massage, and other therapies as needed. We handle all paperwork with your auto insurance provider and provide regular progress reports. Treatment intensity starts high and gradually decreases as you recover.",
    faqs: [
      { q: "When should I start treatment after an accident?", a: "As soon as possible — ideally within 1–2 weeks. Early intervention leads to better outcomes and prevents chronic pain development." },
      { q: "Do I need to pay out of pocket?", a: "No. MVA rehabilitation is covered by your auto insurance. We bill your insurance company directly so there's no cost to you." },
      { q: "What if my symptoms appeared days after the accident?", a: "Delayed symptoms are very common with MVA injuries. We treat all accident-related conditions regardless of when symptoms first appeared." },
      { q: "How long does MVA rehabilitation take?", a: "Recovery timelines vary widely. Minor injuries may resolve in 6–8 weeks, while more complex cases can take several months of treatment." },
    ],
  },
  {
    slug: "slip-and-fall-rehabilitation",
    category: "insurance-legal",
    image: serviceSlipFall,
    title: "Slip & Fall Rehabilitation",
    shortDesc: "Targeted recovery programs for injuries sustained from slips, trips, and falls including fractures and sprains.",
    longDesc: "Slip and fall injuries can range from minor sprains to serious fractures and head injuries. At Apex Rehab, we develop individualized rehabilitation programs to restore strength, balance, and confidence after a fall. Our therapists use progressive exercises, manual therapy, and balance training to help you recover safely and reduce your risk of future falls. We also assist with insurance claims and documentation.",
    benefits: ["Balance & stability training", "Fall prevention strategies", "Strength rebuilding", "Confidence restoration", "Insurance claim assistance"],
    conditions: ["Fractures & bone injuries", "Sprains & strains", "Hip & knee injuries", "Wrist & shoulder injuries", "Concussions from falls", "Chronic pain after falls"],
    process: ["Injury assessment & imaging review", "Personalized rehab program", "Progressive strength training", "Balance & coordination exercises", "Gradual return to daily activities"],
    duration: "45–60 minutes per session",
    frequency: "2–4 times per week",
    whatToExpect: "We begin with a thorough assessment of your injuries, including review of any imaging (X-rays, MRI). Your rehab program starts gently and progressively builds in intensity. Sessions focus on restoring strength, improving balance, and rebuilding confidence in movement. We use specialized balance equipment and functional exercises that simulate real-world activities to ensure a safe return to your daily routine.",
    faqs: [
      { q: "How soon after a fall should I start rehab?", a: "Once cleared by your doctor, starting as soon as possible leads to the best outcomes. For minor injuries, you can begin within days." },
      { q: "I'm afraid of falling again — can rehab help?", a: "Absolutely. A major part of our program focuses on balance training and fall prevention to rebuild your confidence and reduce future risk." },
      { q: "Will my insurance cover slip and fall rehab?", a: "Most extended health plans and workplace injury programs cover rehabilitation. We also assist with third-party liability claims." },
      { q: "How long is the recovery process?", a: "Minor sprains may heal in 4–6 weeks. Fractures and complex injuries typically require 8–16 weeks of progressive rehabilitation." },
    ],
  },
  {
    slug: "tele-rehab-services",
    category: "clinical",
    image: serviceTelerehab,
    title: "Tele-Rehab Services",
    shortDesc: "Virtual rehabilitation sessions from the comfort of your home with guided exercises and real-time support.",
    longDesc: "Can't make it to the clinic? Apex Rehab offers secure, HIPAA-compliant virtual rehabilitation sessions so you can continue your recovery from anywhere. Our therapists guide you through exercises in real time, monitor your progress, and adjust your treatment plan — all through high-quality video consultations. Tele-Rehab is ideal for follow-up appointments, home exercise program reviews, and patients with mobility or transportation challenges.",
    benefits: ["Convenient at-home sessions", "No transportation needed", "Secure & HIPAA-compliant", "Real-time therapist guidance", "Flexible scheduling"],
    conditions: ["Post-surgery follow-ups", "Chronic pain management", "Mobility limitations", "Rural or remote patients", "Home exercise program reviews", "Mild-to-moderate injuries"],
    process: ["Online booking & intake forms", "Secure video link sent to you", "Live guided exercise session", "Real-time feedback & adjustments", "Updated home exercise plan"],
    duration: "30–45 minutes per session",
    frequency: "As prescribed by therapist",
    whatToExpect: "After booking online, you'll receive a secure video link via email. Make sure you have a stable internet connection and enough space to move. Your therapist will guide you through exercises in real time, correct your form, and adjust the difficulty as needed. All you need is a device with a camera and some basic items like a towel or resistance band. After the session, an updated exercise plan is emailed to you.",
    faqs: [
      { q: "What technology do I need?", a: "A smartphone, tablet, or computer with a camera and microphone. A stable internet connection is recommended for the best experience." },
      { q: "Is virtual rehab as effective as in-person?", a: "For many conditions, yes. Research shows tele-rehab delivers comparable outcomes for exercise-based treatments, follow-ups, and home program guidance." },
      { q: "What if I have technical issues during my session?", a: "Our team provides tech support. If the connection drops, your therapist will call you to troubleshoot or reschedule at no extra cost." },
      { q: "Is tele-rehab covered by insurance?", a: "Yes, most insurance providers now cover virtual rehabilitation sessions. We verify your coverage before your first appointment." },
    ],
  },
  {
    slug: "exopod-therapy",
    category: "biometric",
    image: serviceExopod,
    title: "Exopod Therapy",
    shortDesc: "Advanced lower limb rehabilitation therapy to restore mobility, improve gait, and reduce foot and ankle pain.",
    longDesc: "Exopod Therapy is a specialized lower limb rehabilitation program at Apex Rehab that focuses on restoring proper foot and ankle function, improving gait patterns, and reducing pain associated with biomechanical dysfunction. Our certified therapists use a combination of manual therapy, targeted exercises, and advanced biomechanical techniques to treat a wide range of lower extremity conditions. This therapy is particularly effective for patients recovering from foot and ankle injuries, those with chronic gait abnormalities, and individuals seeking to improve their overall mobility and quality of life.",
    benefits: ["Corrected gait abnormalities", "Reduced foot and ankle pain", "Improved balance and stability", "Enhanced lower limb strength", "Better posture and alignment", "Increased mobility and range of motion"],
    conditions: ["Plantar fasciitis", "Achilles tendinopathy", "Ankle sprains and instability", "Flat feet or high arches", "Bunions", "Morton's neuroma", "Shin splints", "Lower back pain related to gait"],
    process: ["Comprehensive biomechanical assessment", "Gait analysis with movement screening", "Individualized treatment plan", "Manual therapy and soft tissue work", "Targeted strengthening exercises", "Gait retraining and proprioception", "Progressive follow-up sessions"],
    duration: "45–60 minutes per session",
    frequency: "1–2 times per week initially",
    whatToExpect: "Your first Exopod Therapy session begins with a thorough assessment of your lower limbs, including range of motion testing, strength evaluation, and computer-assisted gait analysis. Your therapist will observe your walking pattern to identify biomechanical issues contributing to your pain. Based on findings, you'll receive a personalized treatment plan combining hands-on therapy, specific exercises, and gait retraining techniques. Each session builds on the previous one, progressively restoring proper movement patterns. You'll also receive home exercises to support your recovery between appointments.",
    faqs: [
      { q: "What is Exopod Therapy?", a: "Exopod Therapy is a specialized lower limb rehabilitation program that treats foot, ankle, and gait abnormalities through manual therapy, targeted exercises, and biomechanical correction techniques." },
      { q: "Who can benefit from Exopod Therapy?", a: "Anyone with foot pain, ankle instability, gait abnormalities, or recovering from lower limb injuries can benefit. It's also excellent for athletes looking to optimize their movement patterns." },
      { q: "How many sessions will I need?", a: "Treatment length varies based on your condition. Most patients see significant improvement within 6–12 sessions, with maintenance therapy as needed." },
      { q: "Does Exopod Therapy require special equipment?", a: "Your therapist may recommend orthotic inserts or supportive devices as part of your treatment. These are provided clinically and fitted specifically to your needs." },
      { q: "Is Exopod Therapy covered by insurance?", a: "Many extended health plans cover physiotherapy-based treatments. We can verify your coverage and assist with direct billing where available." },
    ],
    externalLink: { url: "http://lounge.apexrehab.ca/", label: "Visit Apex Recovery Lounge" },
  },
  {
    slug: "wsib-rehabilitation",
    category: "insurance-legal",
    image: serviceWsib,
    title: "WSIB Rehabilitation",
    shortDesc: "Workplace injury rehabilitation programs supporting safe return to work through WSIB-approved therapy.",
    longDesc: "Our WSIB rehabilitation services support patients who have experienced workplace injuries. Our team works with the Workplace Safety and Insurance Board to provide comprehensive assessment, rehabilitation therapy, and recovery programs that help injured workers safely return to work. We handle all WSIB documentation and coordinate with employers and case managers to ensure a smooth recovery process.",
    benefits: ["WSIB-approved treatment", "Return-to-work planning", "Complete documentation support", "Multidisciplinary approach", "Employer coordination"],
    conditions: ["Workplace musculoskeletal injuries", "Repetitive strain injuries", "Back injuries from lifting", "Occupational overuse syndrome", "Work-related chronic pain", "Post-surgical workplace injury recovery"],
    process: ["WSIB intake & documentation", "Comprehensive injury assessment", "Multidisciplinary treatment plan", "Regular progress reporting", "Return-to-work transition"],
    duration: "45–60 minutes per session",
    frequency: "3–5 times per week initially",
    whatToExpect: "We begin with a thorough assessment of your workplace injury and review all relevant WSIB documentation. A multidisciplinary treatment plan is developed in coordination with your WSIB case manager and employer. Treatment may include physiotherapy, chiropractic care, and other modalities. We provide regular progress reports and work toward a safe, gradual return to your job.",
    faqs: [
      { q: "Do I need WSIB approval before starting?", a: "We can help you navigate the WSIB process. Contact us and we'll guide you through the steps to get approval for your treatment." },
      { q: "Is there any cost to me?", a: "WSIB-approved treatments are fully covered. There is no out-of-pocket cost for eligible workplace injuries." },
      { q: "How long does WSIB rehab take?", a: "Recovery timelines depend on the injury severity. Our team works to get you back to work as safely and quickly as possible." },
      { q: "Can I choose my own clinic for WSIB?", a: "Yes, you have the right to choose your treatment provider. Simply provide your WSIB claim number when booking." },
    ],
  },
  {
    slug: "non-rmt-massage",
    category: "clinical",
    image: serviceNonRmtMassage,
    title: "Non-RMT Massage",
    shortDesc: "Therapeutic massage focused on muscle relaxation, tension relief, and supporting overall physical wellness.",
    longDesc: "Non-RMT massage therapy at Apex Rehab provides targeted therapeutic massage to relieve muscle tension, improve circulation, and support your overall physical wellness. These sessions complement our rehabilitation services by addressing muscular restrictions and promoting relaxation. While not eligible for insurance reimbursement, these treatments offer an accessible option for patients seeking relief from chronic muscle tension and stress-related physical symptoms.",
    benefits: ["Relieved muscle tension", "Improved blood circulation", "Reduced physical stress", "Enhanced range of motion", "Better sleep quality"],
    conditions: ["Chronic muscle tension", "Work-related strain", "Postural tension", "Limited mobility from tightness", "Stress-induced physical tension", "General muscle stiffness"],
    process: ["Brief wellness consultation", "Customized relaxation session", "Targeted tension relief", "Post-session wellness tips", "Follow-up scheduling"],
    duration: "30–60 minutes per session",
    frequency: "Weekly or as desired",
    whatToExpect: "Your session begins with a consultation about your areas of tension and physical wellness goals. The therapist will assess your muscle condition and apply targeted techniques to address areas of restriction. Treatment focuses on relieving muscular tension and improving tissue mobility. Sessions are conducted in a professional, clinical environment tailored to your comfort and therapeutic needs. Please note that Non-RMT massage may not be eligible for insurance reimbursement.",
    faqs: [
      { q: "What's the difference between RMT and Non-RMT massage?", a: "RMT massage is performed by a Registered Massage Therapist and is regulated by the College of Massage Therapists of Ontario, typically covered by insurance. Non-RMT massage provides therapeutic techniques focused on muscle tension relief and relaxation without the clinical assessment component." },
      { q: "Who can benefit from Non-RMT massage?", a: "This treatment is ideal for individuals seeking relief from chronic muscle tension, work-related strain, postural restrictions, or general physical discomfort who may not require clinical massage therapy." },
      { q: "How much does it cost?", a: "Please contact us for current pricing. Non-RMT massage is offered at competitive rates." },
      { q: "Can I combine this with other treatments?", a: "Yes, Non-RMT massage complements our physiotherapy, chiropractic, and other rehabilitation services for a comprehensive approach to your physical wellness." },
    ],
  },
  {
    slug: "personalized-wellness",
    category: "clinical",
    image: servicePersonalizedWellness,
    title: "Personalized Wellness",
    shortDesc: "Custom wellness programs combining rehabilitation, lifestyle guidance, and preventative care for long-term health.",
    longDesc: "Personalized wellness programs at Apex Rehab combine rehabilitation, lifestyle guidance, and preventative care to support long-term health. These programs are designed to address individual goals such as pain reduction, mobility improvement, stress management, and overall physical wellness. Our team creates a holistic plan that integrates multiple disciplines to help you achieve and maintain your health objectives.",
    benefits: ["Individualized health plans", "Long-term wellness support", "Holistic approach", "Pain & stress management", "Preventative care strategies"],
    conditions: ["Chronic pain management", "Mobility limitations", "Stress-related health issues", "Post-rehabilitation maintenance", "General fitness goals", "Preventative health needs"],
    process: ["Comprehensive wellness assessment", "Goal setting & planning", "Multi-disciplinary treatment integration", "Lifestyle & nutrition guidance", "Ongoing progress tracking"],
    duration: "60–90 minutes (initial), 30–45 minutes (follow-up)",
    frequency: "As determined by your wellness plan",
    whatToExpect: "Your journey begins with a comprehensive wellness assessment covering your physical health, lifestyle habits, stress levels, and personal goals. Together with your care team, you'll develop a customized wellness plan that may include exercise programs, nutritional guidance, stress management techniques, and ongoing rehabilitation support. Regular check-ins ensure your plan evolves with your progress.",
    faqs: [
      { q: "What does a personalized wellness program include?", a: "Programs are tailored to your needs and may include exercise prescription, lifestyle coaching, nutrition guidance, stress management, and ongoing rehabilitation support." },
      { q: "How is this different from regular physiotherapy?", a: "Personalized wellness takes a broader, long-term approach that goes beyond injury treatment to encompass overall health, prevention, and lifestyle optimization." },
      { q: "Is this covered by insurance?", a: "Coverage depends on the specific services included in your plan. Many individual components may be covered under your extended health benefits." },
      { q: "How long is the program?", a: "Programs are ongoing and adapt to your changing needs. Most patients commit to an initial 3-month plan with regular reassessments." },
    ],
  },
  {
    slug: "osteopathy",
    category: "clinical",
    image: serviceOsteopathy,
    title: "Osteopathy",
    shortDesc: "Holistic manual therapy to restore body function through gentle manipulation of muscles, joints, and connective tissues.",
    longDesc: "Osteopathy at Apex Rehab is a holistic form of manual therapy that focuses on improving overall body function through skilled manipulation of muscles, joints, and connective tissues. Our osteopathic practitioners assess and treat the body as a whole, identifying the root causes of pain and dysfunction rather than just addressing symptoms. This gentle, hands-on approach helps improve mobility, enhance circulation, and support the body's natural ability to heal. Osteopathy complements our other rehabilitation services by addressing structural imbalances that may be contributing to your condition.",
    benefits: ["Restored joint mobility", "Improved tissue flexibility", "Enhanced blood flow", "Reduced chronic pain", "Better posture and alignment", "Whole-body functional improvement"],
    conditions: ["Chronic back and neck pain", "Joint stiffness and restricted movement", "Postural imbalances", "Tension headaches", "Sciatica", "Arthritis discomfort", "Sports-related injuries", "Digestive issues related to musculoskeletal tension"],
    process: ["Detailed health history review", "Comprehensive physical examination", "Osteopathic structural assessment", "Gentle hands-on treatment", "Movement and lifestyle recommendations", "Follow-up care planning"],
    duration: "45–60 minutes per session",
    frequency: "Weekly or bi-weekly",
    whatToExpect: "Your first osteopathic appointment begins with a thorough discussion of your health history, current symptoms, and lifestyle factors. The practitioner will perform a comprehensive physical examination, assessing your posture, joint mobility, and tissue quality through gentle palpation. Treatment involves precise, gentle manual techniques applied to release restrictions, improve circulation, and restore balance throughout your body. Most patients find the treatment deeply relaxing. You'll receive guidance on movement, posture, and self-care to support the benefits of each session.",
    faqs: [
      { q: "What is the difference between osteopathy and physiotherapy?", a: "While both use hands-on techniques, osteopathy takes a whole-body approach focusing on the musculoskeletal system and its influence on overall health. Treatment typically involves gentler, broader techniques addressing multiple areas rather than targeted exercise-based interventions." },
      { q: "Is osteopathic treatment painful?", a: "Most patients find osteopathic treatment gentle and relaxing. Some may experience mild soreness afterward, similar to after light exercise, which typically resolves within 24-48 hours." },
      { q: "How many osteopathy sessions will I need?", a: "This depends on your condition and goals. Acute issues may resolve in 3-6 sessions, while chronic or complex conditions may require ongoing care. Your practitioner will discuss a recommended treatment plan after your initial assessment." },
      { q: "Is osteopathy covered by insurance?", a: "Many extended health benefit plans cover osteopathic treatment. We recommend checking with your insurance provider. Our team can assist with direct billing where coverage is available." },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // BIOMETRIC ASSESSMENT SERVICES — feed the Apex Vault Passport
  // ─────────────────────────────────────────────────────────────
  {
    slug: "functional-capacity-evaluation",
    category: "biometric",
    image: serviceFce,
    title: "Functional Capacity Evaluation (FCE)",
    shortDesc: "An objective, standardized assessment of your physical work capacity — the gold-standard report for WSIB, insurers, and medico-legal files.",
    longDesc: "A Functional Capacity Evaluation (FCE) is a comprehensive, objective assessment of a client's ability to perform work-related tasks safely. Conducted over a half- or full-day at Apex Rehab, the FCE combines validated strength, range-of-motion, lifting, carrying, balance, and endurance tests with pain-response and validity measures. The final report is defensible, referable, and written to the standards accepted by WSIB, ICBC-equivalents, disability insurers, employers, and the courts — and every result is archived in the Apex Vault Passport for longitudinal comparison.",
    benefits: ["Objective, standardized data instead of subjective reports", "Defensible in WSIB and medico-legal settings", "Identifies safe return-to-work capacity", "Establishes a biometric baseline in the Apex Vault", "Turnaround within 5 business days"],
    conditions: ["Workplace injury / WSIB claims", "Motor vehicle accident recovery", "Long-term disability claims", "Return-to-work planning", "Medico-legal / personal injury files", "Pre-employment fitness-for-duty"],
    process: ["Referral intake and goal setting", "Validated test battery (strength, ROM, lifting, balance, endurance)", "Pain response and effort-validity measures", "Job-demand comparison (if applicable)", "Written report with recommendations", "Result archived in Apex Vault Passport"],
    duration: "4–6 hours (full FCE) or 2 hours (FMC snapshot)",
    frequency: "Once per claim; repeatable annually for progress tracking",
    whatToExpect: "Wear comfortable clothing you can move in — athletic wear is ideal. You'll complete an intake and goal review, then move through a structured battery of tests with breaks. Each test is explained before it begins, and our clinician monitors effort, pain response, and validity indicators throughout. A full written report is delivered to you and the referring party within 5 business days, and the results are stored in your Apex Vault Passport for future comparison.",
    faqs: [
      { q: "What is a Functional Capacity Evaluation?", a: "An FCE is a structured, objective assessment of a person's ability to perform work-related physical tasks. It measures strength, range of motion, lifting capacity, endurance, and balance using validated protocols, and produces a written report accepted by WSIB, insurers, employers, and courts." },
      { q: "How long does an FCE take?", a: "A full FCE typically takes 4–6 hours in a single day or split across two days. The shorter FMC snapshot takes about 2 hours. Your clinician will recommend the right format based on your file." },
      { q: "Does WSIB cover an FCE?", a: "Yes — WSIB routinely funds FCEs as part of return-to-work and loss-of-earnings decisions. We submit the invoice directly to WSIB when a claim number and case manager are provided." },
      { q: "Who can refer for an FCE?", a: "FCEs are referred by WSIB case managers, disability insurers, IME companies, personal injury lawyers, family physicians, and employers. Self-referrals are also accepted." },
      { q: "How soon do I get the report?", a: "Standard turnaround is 5 business days. Rush turnaround (72 hours) is available for medico-legal files at an additional fee." },
    ],
  },
  {
    slug: "functional-movement-capacity",
    category: "biometric",
    image: serviceFmc,
    title: "Functional Movement Capacity (FMC) Snapshot",
    shortDesc: "A fast, focused biometric screen that captures your baseline movement profile in under two hours — the first entry in your Apex Vault.",
    longDesc: "Functional Movement Capacity (FMC) is a condensed, high-signal version of our full FCE. In under two hours, our clinicians capture your baseline strength, mobility, and movement-quality profile across the key kinetic chains. FMC is ideal for patients starting a rehabilitation journey, athletes benchmarking readiness, or corporate wellness programs tracking workforce capacity over time. Every FMC result is stored in the Apex Vault Passport and provides the starting point for every subsequent reassessment.",
    benefits: ["Completed in under 2 hours", "Objective movement-quality baseline", "Ideal for pre/post rehab comparison", "Fraction of the cost of a full FCE", "Feeds directly into the Apex Vault"],
    conditions: ["New patient baseline", "Corporate health programs", "Pre-surgery benchmarking", "Athletic-readiness screening", "Pre-/post-rehab comparison", "Annual wellness check-in"],
    process: ["Goal and history intake", "Strength and mobility screen", "Dynamic movement assessment", "Balance and coordination tests", "Summary report and Vault entry"],
    duration: "90–120 minutes",
    frequency: "Annually, or before/after a rehab episode",
    whatToExpect: "You'll move through a condensed version of our full battery — strength screens, range of motion, single-leg balance, dynamic movement patterns, and a short endurance measure. The clinician narrates each step. You leave with a one-page summary and your result is archived in the Apex Vault so future tests can show measurable change.",
    faqs: [
      { q: "What is the difference between FMC and FCE?", a: "An FCE is the full medico-legal-grade evaluation (4–6 hours, comprehensive report). An FMC is a faster baseline screen (under 2 hours) focused on movement quality and capacity — suitable for wellness, athletic, or corporate contexts rather than legal files." },
      { q: "Do I need a referral for an FMC?", a: "No — FMC is available on a self-referral basis. It is also commonly included in corporate wellness packages." },
      { q: "Is FMC covered by insurance?", a: "Coverage varies by extended health plan. Many wellness-focused plans include it under physiotherapy or preventive care." },
      { q: "Can I repeat an FMC to track progress?", a: "Yes — that's the point. Because your result lives in the Apex Vault, every subsequent FMC produces a side-by-side comparison with prior visits." },
      { q: "Is an FMC enough for a WSIB claim?", a: "No. WSIB claims, medico-legal files, and disability reviews require the full FCE. FMC is a wellness and baseline product." },
    ],
  },
  {
    slug: "3d-movement-analysis",
    category: "biometric",
    image: service3dMovement,
    title: "3D Movement Analysis",
    shortDesc: "Markerless 3D motion capture that measures joint angles, symmetry, and movement quality with sub-degree precision.",
    longDesc: "Apex Rehab's 3D Movement Analysis captures full-body kinematics in real time using markerless depth-sensing technology. Clinicians use the system to quantify joint angles, left-right symmetry, movement compensations, and sport-specific mechanics that the naked eye cannot reliably detect. Results are rendered as visual reports you can actually understand — and every session is stored in the Apex Vault Passport so changes over weeks, months, or years are instantly visualized.",
    benefits: ["Objective joint-angle and symmetry data", "Detects compensations clinicians miss visually", "Sport- and task-specific movement screens", "Rehabilitation progress tracking", "Results archived in Apex Vault"],
    conditions: ["Post-surgical rehabilitation", "Return-to-sport clearance", "ACL / knee reconstruction recovery", "Shoulder and hip impingement", "Gait and running mechanics", "Chronic pain with movement component"],
    process: ["Calibration and goal setting", "Baseline movement capture (squat, lunge, sport-specific patterns)", "Clinician-led kinematic review", "Corrective exercise prescription", "Follow-up capture to measure change"],
    duration: "45–60 minutes",
    frequency: "At baseline, mid-rehab, and discharge",
    whatToExpect: "Wear fitted athletic clothing so the capture system can read your body segments clearly. You'll move through standardized patterns (squat, lunge, single-leg hop, sport-specific tasks) while the system captures 3D joint data. Your clinician reviews the visualization with you on-screen and prescribes corrective work. Results are stored in the Apex Vault for future comparison.",
    faqs: [
      { q: "What is 3D movement analysis?", a: "3D movement analysis uses depth-sensing cameras to capture a full-body 3D model of how you move. It measures joint angles, symmetry, and compensations with precision a human clinician cannot match by observation alone." },
      { q: "Do I need reflective markers?", a: "No. Our system is markerless — you wear normal fitted athletic clothing and the cameras handle the rest." },
      { q: "How is this different from regular physiotherapy assessment?", a: "A standard physio assessment is clinician-observed. 3D movement analysis adds objective, quantitative kinematic data on top — you leave with numbers, not just impressions." },
      { q: "Is it covered by insurance?", a: "It is typically delivered as part of a physiotherapy, post-surgical, or return-to-sport consultation and billed under those codes. Coverage depends on your plan." },
      { q: "Can I see my data?", a: "Yes — you receive a plain-language visual report, and the full dataset is archived in your Apex Vault Passport for any future clinician (or yourself) to review." },
    ],
  },
  {
    slug: "ergonomic-assessment",
    category: "biometric",
    image: serviceErgonomic,
    title: "Ergonomic Assessment",
    shortDesc: "On-site or virtual workstation assessment that identifies injury risk and delivers specific, actionable fixes for employees and employers.",
    longDesc: "Our Ergonomic Assessment service evaluates your workstation — whether it's a home office, shared desk, industrial station, or driver's seat — and returns a written report with prioritized, specific recommendations. Apex Rehab ergonomists combine postural analysis, anthropometric measurement, and job-demand review to identify risk factors before they become injuries. Reports are tailored for the audience: employees get a 1-page action list; employers get a risk-rated, costed remediation plan.",
    benefits: ["Prevent repetitive strain and postural injuries", "Specific, prioritized recommendations (not generic tips)", "On-site or virtual delivery", "Risk-rated reports for employers", "Reduces absenteeism and WSIB exposure"],
    conditions: ["Neck / shoulder / wrist pain at work", "Return-to-work accommodation planning", "Pre-injury prevention programs", "Home-office setup review", "WSIB early-intervention files", "Disability case-manager requests"],
    process: ["Intake: job description and symptoms", "On-site or video workstation capture", "Postural and anthropometric measurement", "Written report with prioritized fixes", "Employer summary (if requested)", "Follow-up review at 4–6 weeks"],
    duration: "60–90 minutes per workstation",
    frequency: "As needed; annually for high-risk roles",
    whatToExpect: "Your assessor reviews your job description and any current symptoms, then either visits your workstation or captures it over video. They take postural measurements, ask you to demonstrate common tasks, and identify specific risk factors. You'll receive a written report within 3 business days with prioritized recommendations — what to change first, what to change next, and what can wait. For employer clients, a consolidated summary is provided.",
    faqs: [
      { q: "What is an ergonomic assessment?", a: "An ergonomic assessment is a structured review of a workstation and the person working at it. It identifies mismatches between the worker, the task, and the environment that can cause injury over time — and returns specific fixes." },
      { q: "Can you do this virtually?", a: "Yes. Virtual assessments use a short video capture plus live video review. They are equivalent in quality to on-site for office settings. Industrial or vehicle-based roles are best assessed on-site." },
      { q: "Will my employer pay for this?", a: "Many employers do, as part of occupational health programs or WSIB early-intervention. We can invoice the employer directly when that is arranged." },
      { q: "How does it connect to the Apex Vault?", a: "If you're an ongoing patient, the ergonomic risk factors are logged in your Vault so future assessments can track whether your workstation changes have actually reduced injury risk." },
      { q: "How long until I see improvement?", a: "Most clients report measurable symptom reduction within 2–4 weeks of implementing the prioritized changes." },
    ],
  },
  {
    slug: "exopod-therapy",
    category: "biometric",
    image: serviceExopod,
    title: "Exopod Therapy",
    shortDesc: "Robotic lower-limb biometric assessment and rehabilitation — objective data for gait, strength, and neuromuscular recovery.",
    longDesc: "Exopod is Apex Rehab's robotic lower-limb assessment and therapy platform. It measures hip, knee, and ankle strength, range, and neuromuscular control with clinical-grade precision, then delivers targeted, data-guided rehabilitation. The system is especially effective for post-surgical knee and ankle recovery, chronic lower-limb weakness, and neurological gait disorders. Every session feeds into the Apex Vault Passport for longitudinal tracking.",
    benefits: ["Objective lower-limb strength and ROM data", "Data-guided, progressively loaded rehab", "Accelerates post-surgical return", "Quantifies left-right symmetry", "Results stored in Apex Vault"],
    conditions: ["Post-ACL reconstruction recovery", "Knee / hip / ankle surgery rehab", "Chronic lower-limb weakness", "Gait disorders after stroke or injury", "Return-to-sport lower-limb clearance", "Osteoarthritis strength management"],
    process: ["Baseline measurement of strength and ROM", "Symmetry and neuromuscular profile", "Data-guided rehabilitation session", "Progressive loading across visits", "Re-measure and Vault update"],
    duration: "45–60 minutes per session",
    frequency: "2–3 sessions per week during rehab",
    whatToExpect: "You'll be fitted into the Exopod system while seated or standing, depending on the target joint. The system measures your active and passive movement at each joint and builds a per-joint strength and symmetry profile. Your physio then guides a rehabilitation session with live biofeedback on-screen. Each session's data is archived in the Apex Vault so you can see your recovery curve over time.",
    faqs: [
      { q: "Is Exopod therapy safe?", a: "Yes. The system delivers controlled, measured loads within the range your clinician sets. It is safer and more progressive than open-ended gym rehabilitation because every rep is measured." },
      { q: "Who is a good candidate?", a: "Post-surgical lower-limb patients (ACL, meniscus, total-knee, Achilles), chronic weakness patients, and athletes returning to sport benefit most. Your physiotherapist will confirm suitability." },
      { q: "Is it covered by insurance?", a: "Exopod sessions are delivered as part of physiotherapy and billed under physio codes. Coverage depends on your extended health plan." },
      { q: "How soon will I see results?", a: "Most patients see measurable strength and symmetry change within 6–10 sessions, with visible graphs from the Vault to prove it." },
      { q: "What makes this different from regular physio?", a: "Regular physio is clinician-observed. Exopod adds per-rep, per-joint objective measurement — so progress is visible, not just described." },
    ],
  },
  {
    slug: "grip-strength-assessment",
    category: "biometric",
    image: serviceGrip,
    title: "Grip Strength Assessment",
    shortDesc: "Standardized grip-strength testing that correlates with whole-body health, rehab progress, and return-to-work capacity.",
    longDesc: "Grip strength is one of the most validated single-measure predictors of general health, post-operative outcome, and rehabilitation progress in the clinical literature. Apex Rehab delivers a standardized Jamar-protocol grip assessment in a focused 20-minute visit, producing age- and sex-normed results. It is routinely requested for WSIB files, return-to-work decisions, and longitudinal wellness tracking — and every result is stored in the Apex Vault.",
    benefits: ["Validated health and recovery indicator", "Short visit (20 minutes)", "Age- and sex-normed results", "Frequently required for WSIB and insurance files", "Tracked over time in Apex Vault"],
    conditions: ["Hand / wrist / forearm injury recovery", "WSIB return-to-work assessments", "Post-stroke rehab monitoring", "Frailty screening in older adults", "Workplace fitness-for-duty", "General wellness benchmarking"],
    process: ["Positioning per Jamar protocol", "Three measured trials per hand", "Age/sex normalization", "Report with comparison to norms", "Vault archive"],
    duration: "15–20 minutes",
    frequency: "As needed; monthly for active rehab",
    whatToExpect: "You'll be seated with your arm positioned in the standard Jamar protocol (shoulder adducted, elbow at 90°, wrist in neutral). You perform three maximal grip efforts per hand with rest between trials. Results are compared against validated age- and sex-normed data. You receive a short report and the result is added to your Apex Vault.",
    faqs: [
      { q: "Why does grip strength matter?", a: "Decades of clinical literature show grip strength correlates with general health, surgical recovery, frailty risk, and return-to-work capacity. It's a fast, cheap, reliable measure of functional status." },
      { q: "Do I need a referral?", a: "No. Grip strength assessments are available on a self-referral basis, and are also commonly included in WSIB and disability-insurer requests." },
      { q: "How is the test standardized?", a: "We follow the American Society of Hand Therapists Jamar protocol: specific positioning, three trials per hand, averaged results, compared against published norms." },
      { q: "Is it covered by insurance?", a: "When delivered as part of a physiotherapy visit, yes. WSIB and insurer-referred assessments are invoiced directly." },
      { q: "How does it fit into the Apex Vault?", a: "Every grip result is archived in the Vault, so if you return in six months or three years, we can instantly show whether your strength has changed." },
    ],
  },
  {
    slug: "hrv-biometric-profiling",
    category: "biometric",
    image: serviceHrv,
    title: "HRV & Biometric Profiling",
    shortDesc: "Heart-rate-variability and autonomic profiling that reveals recovery, stress, and training-load status beyond what you can feel.",
    longDesc: "Heart Rate Variability (HRV) profiling measures the subtle beat-to-beat variation in your heart rhythm — a validated window into your autonomic nervous system. Apex Rehab combines resting and response HRV with orthostatic, breathing, and effort tests to build a personalized recovery and stress profile. It is especially valuable for post-concussion patients, chronic pain and fatigue presentations, athletes managing training load, and executives monitoring burnout risk. Every result enters your Apex Vault Passport.",
    benefits: ["Objective autonomic and recovery data", "Detects overtraining and burnout risk", "Post-concussion and chronic-fatigue monitoring", "Informs pacing and rehab intensity", "Longitudinal tracking in the Apex Vault"],
    conditions: ["Post-concussion syndrome", "Chronic pain and fatigue", "Athletic training-load management", "Stress and burnout assessment", "Post-COVID / long-COVID monitoring", "General wellness profiling"],
    process: ["Resting HRV capture", "Orthostatic and breathing tests", "Effort-response profile (optional)", "Clinician review and pacing plan", "Monthly re-profile in the Vault"],
    duration: "45 minutes",
    frequency: "Monthly during active rehab; quarterly for maintenance",
    whatToExpect: "You'll be fitted with a clinical-grade chest-strap or finger sensor. The assessment combines a resting baseline, an orthostatic (lying-to-standing) challenge, a paced-breathing test, and optionally a brief effort response. Your clinician interprets the profile with you, explains the pacing implications, and stores the dataset in your Apex Vault. Monthly re-tests build a recovery curve over time.",
    faqs: [
      { q: "What is HRV?", a: "Heart Rate Variability is the variation in time between consecutive heartbeats. It's a validated, non-invasive marker of autonomic nervous-system balance, recovery capacity, and stress load." },
      { q: "Who benefits most from HRV profiling?", a: "Post-concussion patients, chronic pain and fatigue sufferers, athletes managing training load, and high-stress professionals are the most common referrals." },
      { q: "Is this the same as a consumer wearable HRV score?", a: "No. Consumer wearables give a single daily number. Clinical HRV profiling uses specific protocols (orthostatic, breathing, response) and produces a multi-dimensional autonomic map." },
      { q: "Is it covered by insurance?", a: "When delivered as part of a physiotherapy or wellness visit, typically yes. Coverage depends on plan." },
      { q: "How does it tie into the Apex Vault?", a: "Each profile is stored so autonomic recovery can be tracked the same way we track grip strength or FCE results — over months and years." },
    ],
  },
  {
    slug: "fall-risk-gait-analysis",
    category: "biometric",
    image: serviceFallRisk,
    title: "Fall Risk & Gait Analysis",
    shortDesc: "Standardized fall-risk screening and quantitative gait analysis — especially valuable for seniors, post-stroke, and LTC referrals.",
    longDesc: "Falls are the leading cause of injury hospitalization for Canadian seniors. Apex Rehab's Fall Risk & Gait Analysis combines validated clinical screens (Timed Up-and-Go, Berg Balance, Tinetti) with quantitative gait measurement — step length, cadence, symmetry, variability — to produce a defensible risk score and a targeted intervention plan. Reports are routinely delivered to family doctors, LTC facilities, case managers, and family caregivers, and results are archived in the Apex Vault for ongoing monitoring.",
    benefits: ["Validated clinical fall-risk score", "Quantitative gait data (not just observation)", "Targeted intervention plan", "Defensible reporting for LTC / insurer / family", "Archived in the Apex Vault for monitoring"],
    conditions: ["Seniors with recent falls or near-falls", "Post-stroke gait rehabilitation", "Post-hip-replacement recovery", "Parkinson's and neurological gait disorders", "Long-term-care pre-admission screening", "Caregiver concern"],
    process: ["Clinical screens (TUG, Berg, Tinetti)", "Quantitative gait capture", "Home-environment review (if applicable)", "Risk-stratified report", "Intervention plan and Vault entry"],
    duration: "60 minutes",
    frequency: "Every 6–12 months; sooner after a fall or condition change",
    whatToExpect: "You'll complete the validated clinical screens with your clinician, then walk through our quantitative gait system. If home-based, the clinician reviews key environmental risks (lighting, rugs, stairs, bathroom). You receive a risk-stratified report with a specific intervention plan — exercise, equipment, environmental changes — and the result is archived in the Vault so future assessments can show whether risk has actually reduced.",
    faqs: [
      { q: "Who should be assessed?", a: "Any senior with a recent fall or near-fall, anyone with a neurological gait disorder, post-stroke and post-hip-replacement patients, and caregivers concerned about a loved one's balance." },
      { q: "Do you come to the home?", a: "Yes — home-based assessment is available and recommended when the environment itself contributes to fall risk (stairs, bathroom, loose rugs)." },
      { q: "Is this covered by OHIP or private insurance?", a: "The assessment itself is typically covered under physiotherapy on extended health plans. LTC and home-care funded assessments can be arranged directly." },
      { q: "What's the difference from a doctor's balance check?", a: "A doctor's balance check is observational and brief. Our assessment adds quantitative gait data, validated scoring, environmental review, and a specific written intervention plan." },
      { q: "How does it fit the Apex Vault?", a: "Each assessment is archived so declines — or improvements after intervention — are instantly visible over years of follow-up." },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // INSURANCE & LEGAL SERVICES — WSIB, MVA, medico-legal, RTW, RTS
  // ─────────────────────────────────────────────────────────────
  {
    slug: "return-to-work",
    category: "insurance-legal",
    image: serviceRtw,
    title: "Return to Work (RTW)",
    shortDesc: "Structured, evidence-based return-to-work rehabilitation and reporting — what WSIB, employers, and insurers actually require.",
    longDesc: "Apex Rehab's Return to Work (RTW) program guides injured workers back to sustainable employment. Combining an FCE or FMC baseline, targeted rehabilitation, employer-facing work-hardening protocols, and written RTW reports, we deliver a clear, defensible pathway from injury to full-duty work. The program is built for WSIB case-managed files, disability insurer files, and employer-funded early-intervention — and every milestone is archived in the Apex Vault Passport.",
    benefits: ["Structured phased return to full duties", "FCE-anchored objective progress tracking", "WSIB- and insurer-compatible reporting", "Reduces re-injury and claim duration", "Vault-archived capacity data"],
    conditions: ["WSIB workplace injury claims", "Long-term disability claims", "Motor vehicle accident recovery", "Post-surgical work capacity", "Chronic pain with work-capacity limits", "Musculoskeletal injuries of any region"],
    process: ["FCE or FMC baseline assessment", "Graded work-hardening rehabilitation", "Job-demand matching and modification planning", "Employer-facing restriction letter", "Progressive return schedule (part-day → full-time)", "Final FCE and RTW close-out report"],
    duration: "6–12 weeks typical program",
    frequency: "2–3 rehab sessions per week",
    whatToExpect: "We start with a Functional Capacity Evaluation to benchmark where you are today against your job demands. From there, your clinician designs a graded rehabilitation and work-hardening plan — simulating the physical demands of your role under progressive load. At the midpoint we produce a restriction letter for your employer, and at close we deliver a final FCE comparing start and end capacity. Your case manager gets structured updates throughout, and all data is stored in the Vault.",
    faqs: [
      { q: "Does WSIB cover return-to-work rehab?", a: "Yes — WSIB routinely funds RTW programs as part of Return to Work / Labour Market Re-Entry services. We submit directly to WSIB when a claim number and case manager contact are provided." },
      { q: "How long does a typical RTW program take?", a: "Most programs run 6–12 weeks, depending on the injury, the job demands, and the pace of recovery. Complex files can extend to 16 weeks with insurer approval." },
      { q: "Can my employer be involved?", a: "Yes. We routinely coordinate with employer health-and-safety contacts to align restrictions, modified duties, and the return schedule. With consent, we provide employer-facing letters and progress updates." },
      { q: "What if my job demands change?", a: "If your role has been modified or you're returning to a different position, we re-anchor the FCE against the new job description and adjust the rehab plan accordingly." },
      { q: "Is this just for WSIB claims?", a: "No. We deliver RTW for disability insurers, motor-vehicle claims, and self-pay or employer-funded early-intervention files as well." },
    ],
  },
  {
    slug: "return-to-sport",
    category: "insurance-legal",
    image: serviceRts,
    title: "Return to Sport (RTS)",
    shortDesc: "Biometric-anchored return-to-sport clearance — not just when you feel ready, but when the data says you are.",
    longDesc: "Apex Rehab's Return to Sport (RTS) program is the evidence-based, biometric-anchored alternative to 'how do you feel?' clearance. Combining 3D movement analysis, robotic strength testing, limb-symmetry scoring, and sport-specific functional testing, we produce an objective RTS decision — defensible for coaches, team physicians, insurers, and the athlete. Every milestone is archived in the Apex Vault so progression, not just current status, is visible.",
    benefits: ["Objective symmetry and strength benchmarks", "Sport-specific functional testing", "Reduces re-injury risk", "Defensible clearance report for coaches and teams", "Results archived in Apex Vault"],
    conditions: ["ACL / meniscus reconstruction", "Ankle and shoulder stabilization surgery", "Concussion return-to-play", "Hamstring and groin strains", "Overuse injuries in youth and amateur sport", "Professional and varsity RTS clearance"],
    process: ["Baseline 3D movement and symmetry capture", "Sport-specific functional testing battery", "Strength, power, and control re-measurement", "Progressive return-to-training protocol", "Final RTS clearance report + Vault entry"],
    duration: "Clearance visit: 90 minutes. Full program: 8–16 weeks.",
    frequency: "2–3 sessions per week during rehab",
    whatToExpect: "Your initial visit captures baseline 3D movement, per-joint strength, left-right symmetry, and sport-specific functional tasks. Your clinician then runs a progressive training and testing protocol over the weeks that follow, with measurable criteria for each RTS stage. At clearance, the final report documents which evidence-based benchmarks you have met — symmetry > 90%, power recovery, control scores, sport-specific functional tests — and recommends return, return-with-restriction, or more rehab.",
    faqs: [
      { q: "What criteria do you use for RTS clearance?", a: "We follow published consensus criteria for the injury: limb-symmetry ≥ 90% for lower-limb, sport-specific functional performance, psychological readiness scales, and injury-specific additional tests (e.g., single-leg hop battery, Y-balance, 505 agility)." },
      { q: "How is this different from my physio's clearance?", a: "A typical clearance is clinician-judgement based. RTS at Apex is data-anchored — you leave with symmetry percentages, power numbers, and sport-test scores, not just an impression." },
      { q: "Do you work with my coach or team physio?", a: "Yes — we routinely share reports with coaches, team physios, and sports medicine physicians with your consent." },
      { q: "Is RTS covered by insurance?", a: "Individual rehabilitation visits are typically covered under physiotherapy on extended health plans. The dedicated RTS clearance assessment is often an add-on fee." },
      { q: "How does it tie to the Apex Vault?", a: "Every test result lives in your Vault. If you come back after a second injury, we start from your documented baseline — not from zero." },
    ],
  },
  {
    slug: "medico-legal-assessments",
    category: "insurance-legal",
    image: serviceMedicoLegal,
    title: "Medico-Legal Assessments (IME Support)",
    shortDesc: "Independent, defensible functional assessment reports for personal injury files, IME companies, and long-term disability claims.",
    longDesc: "Apex Rehab delivers medico-legal-grade functional assessments for Ontario's personal injury, long-term disability, and IME markets. Our reports are built to the standards expected by defence and plaintiff counsel, adjudicators, and IME scheduling companies: validated test batteries, effort and validity measures, objective symmetry and capacity data, and clear expert opinion framed in the language of the insurance and legal contexts. Every assessment is archived in the Apex Vault so re-examination and longitudinal comparison are available on request.",
    benefits: ["Defensible, expert-witness-grade reporting", "Objective biometric and functional data", "Validity, effort, and consistency scoring", "Rush 72-hour turnaround available", "Re-examinable — all data in the Vault"],
    conditions: ["Personal injury litigation (plaintiff or defence)", "Long-term disability claims and reviews", "WSIB medico-legal files", "Motor vehicle accident catastrophic determinations", "IME company-scheduled assessments", "Catastrophic impairment (CAT) determinations"],
    process: ["Referral intake (lawyer, insurer, IME scheduler)", "Records review (prior medicals, imaging, decisions)", "Validated functional and biometric assessment", "Effort, validity, and consistency measures", "Written report with opinion (5-day or 72-hour rush)", "Vault archive for re-examination"],
    duration: "Full assessment: 4–6 hours. Report: 5 business days (rush 72 hrs).",
    frequency: "As required; re-examinations common at 6–12 month intervals",
    whatToExpect: "You'll complete an intake and records review, then undergo a full functional and biometric battery — strength, movement, endurance, pain response, validity and effort measures, activity tolerances. The assessing clinician produces a written report addressing the referrer's specific questions (capacity, limitations, prognosis, catastrophic threshold, etc.) with objective data supporting each conclusion. Standard turnaround is 5 business days; 72-hour rush is available for urgent files.",
    faqs: [
      { q: "Are your reports defensible in court?", a: "Yes. Our reports are structured to the standards expected by the Ontario court system and IME market — validated testing, documented validity and effort measures, objective data tables, and expert opinion framed in the relevant legal or insurance context." },
      { q: "Do you work for plaintiff or defence?", a: "Both. Our role is independent functional assessment. We deliver the same objective battery and reporting regardless of which side retains us." },
      { q: "What is your turnaround time?", a: "Standard turnaround is 5 business days from assessment to written report. Rush 72-hour turnaround is available for urgent files at additional fee." },
      { q: "Can a file be re-examined later?", a: "Yes — that's a core advantage of the Apex Vault. Every dataset is archived, so if the file returns 12 or 24 months later, we can re-examine against the original objective benchmarks." },
      { q: "How do I refer a medico-legal file?", a: "The /referrers/personal-injury-lawyers portal is built for this. Submit the intake form and our B2B team responds within one business day with scheduling and invoicing details." },
    ],
  },
];
