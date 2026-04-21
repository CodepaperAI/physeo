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

export interface Service {
  slug: string;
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

export const services: Service[] = [
  {
    slug: "physiotherapy",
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
    slug: "exopod-services",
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
];
