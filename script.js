/* ─── script.js ─── */

/* ════════════════════════════════════════════
   TRANSLATIONS — i18n dictionary
════════════════════════════════════════════ */
const TRANSLATIONS = {
  en: {
    // Nav
    nav_about:      'About',
    nav_experience: 'Experience',
    nav_projects:   'Projects',
    nav_hardware:   'Hardware',
    nav_skills:     'Skills',
    nav_contact:    'Contact',
    nav_hire:       'Hire Me',

    // Hero
    hero_eyebrow:       'Mechatronics & Avionics Hardware Engineer',
    hero_desc:          'Mechatronics Engineering MSc student at Düzce University. Seeking new opportunities in aviation, defense, and autonomous systems with over 4 years of avionics and rocket project experience, and 1+ year of industry experience.',
    hero_btn_projects:  'View Projects',
    hero_btn_contact:   'Get in Touch',
    hero_btn_cv:        'Download CV',
    hero_cv_tr:         'Turkish CV (PDF)',
    hero_cv_en:         'English CV (PDF)',
    stat_experience:    'Years Experience',
    stat_projects:      'Competition Projects',
    stat_hw_projects:   'Professional Projects',

    // About
    about_tag:      '01 / About',
    about_title:    'Who I Am',
    about_p1:       "I am continuing my master's degree in Mechatronics Engineering at Düzce University. I have over four years of hands-on experience in avionics system design, rocket technologies, and aerospace hardware development.",
    about_p2:       "By taking on the responsibilities of Avionics Team Captain and System Designer in TEKNOFEST and IREC competitions, I managed the processes of the projects from the concept stage to operation. Within the scope of these duties, I designed flight computers, telemetry systems, and autonomous control boards.",
    about_p3:       "Finally, I worked as a Hardware Design Engineer at Soylu Aerospace. I carried out the development processes of STM32H7-based autonomous flight control boards and various systems in accordance with MIL-STD-704 and DO-160 standards.",
    about_location: 'Balıkesir, Turkey',
    edu_msc_degree: 'MSc — Mechatronics Engineering',
    edu_msc_thesis: 'Thesis: Early Fault Detection in Aircraft via Machine Learning',
    edu_bsc_degree: 'BSc — Mechatronics Engineering',
    edu_bsc_thesis: 'Thesis: Target Recognition and Tracking for Autonomous Systems',
    lang_name:      'English',
    lang_level:     'B1 — Intermediate',

    // Experience
    exp_tag:      '02 / Experience',
    exp_title:    'Work History',
    intern_badge: 'Internship',
    exp1_title:   'Hardware Design Engineer',
    exp1_date:    'Nov 2024 — Sep 2026',
    exp1_b1:      'Developed STM32H753-based Autonomous Flight Control Board for VTOL and drone platforms.',
    exp1_b2:      'Designed expansion boards featuring Ethernet switches, USB hubs, and Cube Orange interfaces.',
    exp1_b3:      'Developed adjustable multi-output Power Distribution Board with 260 A current capacity.',
    exp1_b4:      'Developed a buck regulator supporting 6-60V input voltage.',
    exp1_b5:      'Designed an expansion board featuring an Ethernet switch and USB hub.',
    exp1_b6:      'Designed an expansion board for Cube Orange.',
    exp1_b7:      'Developed the Static Thrust Test System and its software, and conducted tests.',
    exp1_b8:      'Developed a tilt mechanism and testing software.',
    exp1_b9:      'Developed a semi-mobile Drone Test system.',
    exp1_b10:     'Developed an automatic battery charge/discharge station.',
    exp2_title:   'Embedded Software & Hardware Design Engineer',
    exp2_date:    'Jun 2024 — Oct 2024',
    exp2_b1:      'Designed various PCBs for healthcare products.',
    exp2_b2:      'Developed Linux applications on embedded systems.',
    exp2_b3:      'Carried out mechanical design and prototype production for medical devices.',
    exp2_b4:      'Conducted various laboratory tests (DC load, oscilloscope).',
    exp2_b5:      'Worked on the PCB assembly line.',
    exp2_b6:      'Gained experience with semi-automatic solder paste printer (YS350), Pick and Place machine (Neoden 4), and Reflow Oven (IN6).',
    exp3_title:   'Intern Mechatronics Engineer',
    exp3_date:    'Feb 2024 — May 2024',
    exp3_b1:      'Assisted in the PCB assembly line.',
    exp3_b2:      'Created test fixtures for various medical PCBs.',
    exp3_b3:      'Conducted linear motor and battery tests.',

    // Projects
    proj_tag:         '03 / Projects',
    proj_title:       'Competition & Projects',
    proj_details_btn: 'View details',
    modal_prev:       '← Previous',
    modal_next:       'Next →',
    proj1_title:      'IREC 2025 & 2026 (USA)',
    proj1_sub:        'International Rocket Engineering Competition — USA',
    proj1_desc:       'Achieved full score on payload design at the prestigious US competition. Built a 3-node LoRa communication architecture transmitting GPS, IMU & message data between Ground Station, Transmitter, and Payload.',
    proj2_title:      'TEKNOFEST — High Altitude Rocket 2025',
    proj2_sub:        'Avionics Team Captain',
    proj2_desc:       'Designed & manufactured the payload avionics system. Developed algorithm that estimates landing position from IMU data and transmits telemetry to the ground station in real-time.',
    proj3_title:      'TEKNOFEST — Underwater Rocket 2025',
    proj3_sub:        'Autonomous Underwater Vehicle',
    proj3_desc:       'Developed the control board for an autonomous underwater rocket vehicle. Analog sensor signals digitised via OpAmp & ADC. Propulsion system built with BLDC and servo motors.',
    proj4_title:      'TEKNOFEST — Air Defense Systems 2024',
    proj4_sub:        'Computer Vision Tracking System',
    proj4_desc:       'Balloon target detection using OpenCV & Haar Cascade trained model. Built autonomous tracking & termination algorithm with stepper and servo motors.',
    proj5_title:      'TEKNOFEST — Mid Altitude Rocket 2022-2023-2024',
    proj5_sub:        'Team Captain — Flight Computer Design',
    proj5_desc:       'As team captain, designed the STM32-based MOSFET-triggered Flight Control Computer and payload computer managing recovery, separation, and communication systems.',
    proj6_title:      'Silent Track — 2024',
    proj6_sub:        'Düzce-Bolu R&D Project Market Finalist',
    proj6_desc:       'GPS-independent positioning and route tracking using SSIM & INS technologies. Finalist at the Düzce-Bolu R&D Project Market.',
    proj7_title:      'Baykuş Guidance Kit — 2024',
    proj7_sub:        'Capstone — ML-based Guidance System',
    proj7_desc:       'ML-powered target recognition and tracking guidance kit designed to counter Flare & Chaff countermeasures. Achieved <strong>>95% accuracy</strong> on clean images and <strong>>80%</strong> under countermeasures.',

    // Hardware
    hw_tag:        '04 / Hardware Designs',
    hw_title:      'Professional Hardware Projects',
    hw1_title:     'Autonomous Flight Computer – TH753',
    hw1_sub:       'STM32H753 MCU & 4-Layer Design',
    hw1_desc:      '3X IMU, 2X Barometer, 2X Magnetometer, 10/100 Ethernet Interface.',
    hw1_desc_long: '<strong>Features:</strong><br>• STM32H753 MCU<br>• 3X IMU Sensor, 2X Barometer, 2X Magnetometer<br>• 10/100 Ethernet Interface<br>• 4-Layer Impedance Controlled Design<br>• Interfaces: I2C – SPI – UART – USB – ETHERNET – CAN – ADC',
    hw2_title:     'Communication Module - EX868',
    hw2_sub:       'XBEE-868 Based RF Module',
    hw2_desc:      '10/80 kbps RF data rate, 10+ Km Communication Range.',
    hw2_desc_long: '<strong>Features:</strong><br>• XBEE-868 Communication Module<br>• 10/80 kbps RF Data Rate<br>• 10+ Km Communication Range<br>• WIFI Control & Configuration<br>• Point to Multipoint DigiMesh',
    hw3_title:     'Smart Switch 140',
    hw3_sub:       'ESP32 Controlled Smart Power Switch',
    hw3_desc:      '3S – 6S Input Voltage, 140A Peak Current, 80A Continuous Current.',
    hw3_desc_long: '<strong>Features:</strong><br>• ESP32 Controlled Smart Power Switch<br>• 3S – 6S Input Voltage<br>• 140A Peak Current / 80A Continuous Current<br>• Bluetooth Control<br>• WIFI Control',
    hw4_title:     'PDB_V2',
    hw4_sub:       'Pixhawk Connector Standard PDB',
    hw4_desc:      '4-Layer Special Design for High Current, 260A Peak Current.',
    hw4_desc_long: '<strong>Features:</strong><br>• 4-Layer Special Design for High Current<br>• Pixhawk Connector Standard<br>• 3S – 12S Input Voltage<br>• 260A Peak Current / 180A Continuous Current<br>• Adjustable Wide Output Voltage<br>• Analog & Digital Current, Voltage and Temperature Sensors',
    hw5_title:     'PDB_V1',
    hw5_sub:       'High Current Power Distribution Board',
    hw5_desc:      '3S – 12S Input Voltage, 260A Peak Current, Digital Sensors.',
    hw5_desc_long: '<strong>Features:</strong><br>• 4-Layer Special Design for High Current<br>• 3S – 12S Input Voltage<br>• 260A Peak Current / 180A Continuous Current<br>• Adjustable Output Voltage<br>• Digital Current Voltage Sensor',
    hw6_title:     'Ethernet Switch & Dual USB Hub',
    hw6_sub:       'Jetson Nano Carrier Board Compatible',
    hw6_desc:      '10/100/1000 Ethernet Switch, 2x 4-Slave USB 2.0 HUB.',
    hw6_desc_long: '<strong>Features:</strong><br>• Jetson Nano Carrier Board Compatible<br>• 3S – 8S Input Voltage<br>• 4-Layer Impedance Controlled Design<br>• 10/100/1000 Ethernet Switch<br>• 2x 4-Slave USB 2.0 HUB',
    hw7_title:     'Multi Power Board',
    hw7_sub:       'Independently Adjustable Multi-Output Power Board',
    hw7_desc:      '3S – 12S Input Voltage, 60A Peak Current, 40A Continuous Current.',
    hw7_desc_long: '<strong>Features:</strong><br>• Independently Adjustable Multi-Output Power Board<br>• 3S – 12S Input Voltage<br>• 60A Peak Current / 40A Continuous Current<br>• Adjustable Output Voltage<br>• Digital Current Voltage Sensor<br>• I2C Interface',

    // Skills
    skills_tag:        '05 / Skills',
    skills_title:      'Technical Arsenal',
    skill_hw_title:    'Hardware & Design',
    skill_sw_title:    'Software & Algorithms',
    skill_tools_title: 'Tools & Software',
    skill_prog_title:  'Programming Languages',
    skill_proto_title: 'Protocols',
    skill_mcu_title:   'Microcontrollers & Platforms',
    skill_soft_title:  'Soft Skills',
    s_avionics:        'Avionics Design',
    s_schematic:       'Schematic Design',
    s_pcb:             'PCB Design',
    s_power:           'Power Management',
    s_test:            'Test Systems',
    s_doc:             'Technical Documentation',
    s_ml:              'Machine Learning',
    s_cv:              'Image Processing',
    s_ctrl:            'Control Systems',
    s_fusion:          'Sensor Fusion',
    s_lead:            'Team Leadership',
    s_prob:            'Problem Solving',
    s_detail:          'Detail-Oriented',
    s_multi:           'Multidisciplinary',

    // Contact
    contact_tag:            '06 / Contact',
    contact_title:          'Get in Touch',
    contact_desc:           'I am open to exciting opportunities in aerospace, embedded systems, and hardware design. Feel free to reach out.',
    contact_email_label:    'Email',
    contact_linkedin_label: 'LinkedIn',
    contact_loc_label:      'Location',
    contact_loc_val:        'Balıkesir, Turkey',

    // Project long descriptions
    proj1_desc_long: 'The payload module of the rocket system participating in the International Rocket Engineering Competition (IREC) in the USA was developed. The end-to-end design, prototyping, and manufacturing processes of the payload\'s mechanical structure and avionics systems were completed. The system received full points from the competition judges and completed the planned flight missions within the margin of error. A 3-node LoRa communication architecture was designed to ensure uninterrupted data transfer during the project. This architecture provides bidirectional data flow between the ground station, an airborne transmitter (relay) module, and the main payload. Global Positioning System (GPS) coordinates, Inertial Measurement Unit (IMU) data, and system status messages obtained from sensors on the payload were transmitted to the ground station in real-time during flight. This infrastructure was optimized to transmit telemetry data losslessly at high altitudes and under harsh radio frequency conditions. Additionally, the mechanical integration of the payload inside the rocket was manufactured to withstand high acceleration and vibration conditions.',
    proj2_desc_long: 'Within the scope of the TEKNOFEST High Altitude Rocket Competition, I led the development of the rocket payload\'s hardware and software systems as the Avionics Team Captain. The payload\'s avionics board design, embedded software development phases, and manufacturing processes were personally conducted. The primary original task of this project was to develop a system capable of calculating the flight trajectory and estimated landing point without relying on satellite positioning data. The system performs real-time position, velocity, and orientation calculations using acceleration and angular velocity data obtained via the Inertial Measurement Unit (IMU). The obtained flight dynamics parameters were algorithmically processed, and the rocket\'s ballistic descent profile post-parachute deployment was modeled to derive the estimated landing coordinates. These calculated coordinates were packaged with standard flight telemetry data (altitude, temperature, pressure, battery status) and transmitted continuously to the ground station. During flight tests, the system operated with high accuracy, allowing recovery teams to quickly locate the rocket\'s landing zone.',
    proj3_desc_long: 'The main flight and dive control board was designed for the completely autonomous Underwater Rocket Vehicle developed for the TEKNOFEST Underwater Systems competition. Analog sensors were used to read environmental data in the system developed to meet the depth, sealing, and mission requirements specified in the competition specifications. To solve the problem of electrical noise and low signal levels brought by the underwater environment, raw analog signals obtained from the sensors were passed through operational amplifier (Op-Amp) circuits to be filtered and their amplitudes adjusted. Subsequently, these signals were converted into high-resolution digital data using Analog-to-Digital Converter (ADC) units. The vehicle\'s propulsion and steering systems were built using Brushless DC (BLDC) motors and servo motors suitable for underwater conditions. The developed control board drove these motors in accordance with autonomous navigation algorithms by processing sensor data. The manufactured rocket was successfully tested in marine conditions and reached finalist status in the competition.',
    proj4_desc_long: 'The computer vision software and electronic system integration processes of the project participating in the TEKNOFEST Air Defense Systems Competition were conducted. The main purpose of the developed system is to autonomously detect, track, and neutralize aerial target objects (balloons). Accordingly, the OpenCV library and Haar Cascade classifier algorithm were used for object detection. Images of target balloons under different lighting and background conditions were collected to create a dataset, and the machine learning model was trained. The target coordinate and area data obtained from the image processing algorithm were transferred to the physical pointing system. The pointing mechanism was designed using stepper and servo motors to provide dual-axis mobility. The developed closed-loop control algorithm performed the autonomous target tracking function by sending precise position commands to the motors to center the target in the camera viewfinder. The system operated stably, enabling the team to become a finalist.',
    proj5_desc_long: 'In this project where I served as the team captain, the electronic hardware designs of the main flight control computer and the secondary payload computer, which manage all avionics, communication, and ignition functions of the rocket, were carried out. The flight control computer was designed based on STM32 series microcontrollers. A reliable ignition circuit was established for the activation of the separation and recovery (parachute deployment) systems, which are critical stages of the rocket\'s flight profile. This circuit triggered pyrotechnic mechanisms precisely at designated altitudes by activating MOSFET components with signals generated by algorithms processing altitude and acceleration data from sensors. The system also fulfilled the function of modulating and transmitting flight telemetry to the ground station. In addition to electronic design and software development, contributions were made to the mechanical design processes ensuring the structural integrity of the rocket and the composite manufacturing stages of the aerodynamic fuselage. Designing critical systems in a redundant architecture increased flight success.',
    proj6_desc_long: 'The SilentTrack system, for which I was the project manager, was developed for air and land vehicles to perform uninterrupted positioning and autonomous route tracking in environments where Global Positioning System (GPS) signals are interrupted or unavailable. The system relies on a sensor fusion architecture combining image processing-based navigation techniques using Structural Similarity Index Measure (SSIM) and the Inertial Navigation System (INS). During navigation, instant images taken from the camera on the vehicle are compared with maps or satellite images previously loaded into the system using the SSIM algorithm to obtain visual position references. Simultaneously, acceleration and gyroscope data from Inertial Measurement Unit (IMU) sensors are integrated to perform dead reckoning via INS. The fusion of the two datasets minimized drift error and achieved high-accuracy position and orientation estimation. The project became a finalist at the Düzce Bolu R&D Project Market.',
    proj7_desc_long: 'The Baykuş Guidance Kit is a capstone project designed to transform standard, unguided free-fall munitions into smart munitions by integrating aerodynamic flight control surfaces and smart sensors. The core of the system is the electro-optical target recognition and tracking module based on machine learning and computer vision algorithms. The algorithm generates autonomous targeting commands by identifying the visual signature of the target. The most prominent technical goal of the project is to demonstrate resistance to electronic warfare and physical countermeasures. Feature extraction models were trained to distinguish preventive false targets like heat emitters (flares) and radar jammers (chaff) launched by aircraft from the actual target. In simulation and software tests, the machine learning model\'s correct target detection and tracking rate on clean images without countermeasures was measured at over 95%. In scenarios where deceptive elements such as flares or chaff were included in the image frame, the model\'s accuracy remained above 80%.',

    // Footer
    footer_copy: '© 2026 Yusuf Emre Akdeniz — Mechatronics Engineer',
  },

  tr: {
    // Nav
    nav_about:      'Hakkımda',
    nav_experience: 'Deneyim',
    nav_projects:   'Projeler',
    nav_hardware:   'Donanım',
    nav_skills:     'Yetenekler',
    nav_contact:    'İletişim',
    nav_hire:       'İletişim',

    // Hero
    hero_eyebrow:       'Mekatronik & Aviyonik Donanım Mühendisi',
    hero_desc:          'Düzce Üniversitesi Mekatronik Mühendisliği Yüksek Lisans öğrencisi. 4 yılı aşkın aviyonik ve roket projesi, 1 yıl üzeri sektör deneyimimle havacılık, savunma ve otonom sistemler alanında yeni fırsatlar arıyorum.',
    hero_btn_projects:  'Projeleri Gör',
    hero_btn_contact:   'İletişime Geç',
    hero_btn_cv:        'CV İndir',
    hero_cv_tr:         'Türkçe CV (PDF)',
    hero_cv_en:         'İngilizce CV (PDF)',
    stat_experience:    'Yıllık Deneyim',
    stat_projects:      'Yarışma Projesi',
    stat_hw_projects:   'Profesyonel Proje',

    // About
    about_tag:      '01 / Hakkımda',
    about_title:    'Ben Kimim',
    about_p1:       'Düzce Üniversitesi Mekatronik Mühendisliği bölümünde yüksek lisans eğitimime devam ediyorum. Aviyonik sistem tasarımı, roket teknolojileri ve havacılık donanım geliştirme alanlarında dört yılı aşkın uygulamalı tecrübem bulunuyor.',
    about_p2:       'TEKNOFEST ve IREC yarışmalarında Aviyonik Takım Kaptanı ve Sistem Tasarımcısı sorumluluklarını üstlenerek projelerin konsept aşamasından operasyonuna kadar olan süreçleri yönettim. Bu görevler kapsamında uçuş bilgisayarları, telemetri sistemleri ve otonom kontrol kartları tasarladım.',
    about_p3:       'Son olarak Soylu Aerospace bünyesinde Donanım Tasarım Mühendisi olarak görev yaptım. MIL-STD-704 ve DO-160 standartlarına uygun, STM32H7 tabanlı otonom uçuş kontrol kartlarını ve çeşitli sistemlerin geliştirme süreçlerini yürüttüm.',
    about_location: 'Balıkesir, Türkiye',
    edu_msc_degree: 'Y. Lisans — Mekatronik Mühendisliği',
    edu_msc_thesis: 'Tez: Hava Araçlarında Makine Öğrenmesi ile Erken Arıza Tespiti',
    edu_bsc_degree: 'Lisans — Mekatronik Mühendisliği',
    edu_bsc_thesis: 'Tez: Modüler Güdüm Kiti',
    lang_name:      'İngilizce',
    lang_level:     'B1 — Orta Seviye',

    // Experience
    exp_tag:      '02 / Deneyim',
    exp_title:    'İş Geçmişi',
    intern_badge: 'Staj',
    exp1_title:   'Donanım Tasarım Mühendisi',
    exp1_date:    'Kas 2024 — Eyl 2026',
    exp1_b1:      'VTOL ve drone platformları için STM32H753 tabanlı Otonom Uçuş Kontrol Kartı geliştirildi.',
    exp1_b2:      'Ethernet switch, USB hub ve Cube Orange arayüzü barındıran genişletme kartları tasarlandı.',
    exp1_b3:      '260 A akım kapasiteli, ayarlanabilir çok çıkışlı Güç Dağıtım Kartı (PDB) geliştirildi.',
    exp1_b4:      '6-60V giriş gerilimi destekleyen buck regülatör geliştirildi.',
    exp1_b5:      'Ethernet switch ve USB hub barındıran expansion board tasarlandı.',
    exp1_b6:      'Cube Orange için expansion board tasarlandı.',
    exp1_b7:      'Statik İtki Test Sistemi ile yazılımı geliştirildi ve testler gerçekleştirildi.',
    exp1_b8:      'Tilt mekanizması ve test yazılımı geliştirildi.',
    exp1_b9:      'Yarı hareketli Drone Test sistemi geliştirildi.',
    exp1_b10:     'Otomatik batarya şarj/deşarj istasyonu geliştirildi.',
    exp2_title:   'Gömülü Yazılım ve Donanım Tasarım Mühendisi',
    exp2_date:    'Haz 2024 - Eki 2024',
    exp2_b1:      'Sağlık ürünleri için çeşitli PCB tasarımları gerçekleştirildi.',
    exp2_b2:      'Gömülü sistemler üzerinde Linux uygulamaları geliştirildi.',
    exp2_b3:      'Tıbbi cihazlar için mekanik tasarım ve prototip üretimleri yapıldı.',
    exp2_b4:      'Bazı laboratuvar testleri (DC yük, osiloskop) gerçekleştirildi.',
    exp2_b5:      'PCB Dizgi hattında görev alındı.',
    exp2_b6:      'Yarı otomatik krem lehim baskı makinesi (YS350), Dizgi makinesi (Neoden 4), Reflow Fırın (IN6) makinelerinde tecrübe edinildi.',
    exp3_title:   'Stajyer Mekatronik Mühendisi',
    exp3_date:    'Şub 2024 - May 2024',
    exp3_b1:      'PCB Dizgi hattında yardımcı olundu.',
    exp3_b2:      'Çeşitli medikal PCB\'leri için test fikstürleri yapıldı.',
    exp3_b3:      'Lineer motor ve pil testleri yapıldı.',

    // Projects
    proj_tag:         '03 / Projeler',
    proj_title:       'Yarışmalar ve Projeler',
    proj_details_btn: 'Detayları incele',
    modal_prev:       '← Önceki',
    modal_next:       'Sonraki →',
    proj1_title:      'IREC 2025 & 2026 (USA)',
    proj1_sub:        'Uluslararası Roket Mühendisliği Yarışması — ABD',
    proj1_desc:       'ABD\'de düzenlenen prestijli yarışmada görev yükü tasarımında tam puan alındı. Yer İstasyonu, İletimci ve Görev Yükü arasında GPS, IMU ve mesaj verisi aktaran 3 düğümlü LoRa haberleşme mimarisi kuruldu.',
    proj1_desc_long:  'ABD\'de gerçekleştirilen Uluslararası Roket Mühendisliği Yarışması\'nda (IREC) yer alan roket sisteminin görev yükü modülü geliştirilmiştir. Görev yükünün mekanik yapısı ve aviyonik sistemlerinin uçtan uca tasarımı, prototiplenmesi ve üretim süreçleri tamamlanmıştır. Sistem, yarışma hakemlerinden tam puan almış ve planlanan uçuş görevlerini hata payı sınırları içinde tamamlamıştır. Proje kapsamında kesintisiz veri aktarımı sağlamak amacıyla üç noktalı bir LoRa haberleşme mimarisi tasarlanmıştır. Bu mimari; yer istasyonu, havada bulunan iletimci (röle) modül ve ana görev yükü arasında çift yönlü veri akışı sağlamaktadır. Uçuş esnasında görev yükü üzerinde bulunan sensörlerden elde edilen Küresel Konumlama Sistemi (GPS) koordinatları, Ataletsel Ölçüm Birimi (IMU) verileri ve sistem durum mesajları gerçek zamanlı olarak yer istasyonuna aktarılmıştır. Bu altyapı, telemetri verilerinin yüksek irtifada ve zorlu radyo frekansı koşullarında kayıpsız iletilmesini sağlamak üzere optimize edilmiştir. Ek olarak, görev yükünün roket içi mekanik entegrasyonu yüksek ivmelenme ve titreşim koşullarına dayanacak şekilde üretilmiştir.',
    proj2_title:      'TEKNOFEST — Yüksek İrtifa Roket 2025',
    proj2_sub:        'Aviyonik Takım Kaptanı',
    proj2_desc:       'Görev yükü aviyonik sistemi tasarlandı ve üretildi. IMU verilerinden tahmini iniş konumu hesaplayıp telemetriyi yer istasyonuna gerçek zamanlı ileten algoritma geliştirildi.',
    proj2_desc_long:  'TEKNOFEST Yüksek İrtifa Roket Yarışması kapsamında, Aviyonik Takım Kaptanı olarak roket görev yükünün donanım ve yazılım sistemlerinin geliştirilmesine liderlik edilmiştir. Görev yükünün aviyonik kart tasarımı, gömülü yazılım geliştirme aşamaları ve üretim süreçleri bizzat yürütülmüştür. Bu projenin temel özgün görevi, uydu konumlama verisine bağımlı kalmadan uçuş yörüngesini ve tahmini iniş noktasını hesaplayabilen bir sistemin geliştirilmesidir. Sistem, Ataletsel Ölçüm Birimi (IMU) üzerinden alınan ivme ve açısal hız verilerini kullanarak anlık konum, hız ve yönelim hesaplamaları gerçekleştirmektedir. Elde edilen uçuş dinamiği parametreleri algoritmik olarak işlenmiş ve roketin paraşüt açılma sonrasındaki balistik düşüş profili modellenerek tahmini iniş noktası koordinatları türetilmiştir. Hesaplanan bu koordinatlar, standart uçuş telemetri verileri (irtifa, sıcaklık, basınç, batarya durumu) ile paketlenerek yer istasyonuna kesintisiz bir şekilde aktarılmıştır. Uçuş testleri esnasında sistem yüksek doğrulukla çalışarak kurtarma ekiplerinin roketin düştüğü bölgeyi hızlıca tespit etmesine olanak tanımıştır.',
    proj3_title:      'TEKNOFEST — Sualtı Roketi 2025',
    proj3_sub:        'Otonom Sualtı Aracı',
    proj3_desc:       'Otonom sualtı roket aracı için kontrol kartı geliştirildi. Analog sensör sinyalleri OpAmp ve ADC ile dijitale dönüştürüldü. BLDC ve servo motorlarla tahrik sistemi kuruldu.',
    proj3_desc_long:  'TEKNOFEST Sualtı Sistemleri yarışması için tasarlanan ve tamamen otonom olarak görev yapabilen Sualtı Roket Aracının ana uçuş ve dalış kontrol kartı tasarlanmıştır. Yarışma şartnamesinde belirtilen derinlik, sızdırmazlık ve görev isterlerini karşılamak üzere geliştirilen sistemde, çevresel verileri okumak için analog sensörler kullanılmıştır. Su altı ortamının getirdiği elektriksel gürültü ve düşük sinyal seviyeleri sorununu çözmek amacıyla, sensörlerden elde edilen ham analog sinyaller işlemsel yükselteç (Opamp) devreleri üzerinden geçirilerek filtrelenmiş ve genlikleri ayarlanmıştır. Ardından, Analog-Dijital Dönüştürücü (ADC) birimleri kullanılarak bu sinyallerin yüksek çözünürlüklü dijital verilere dönüşümü sağlanmıştır. Aracın tahrik ve yönlendirme sistemleri, Fırçasız DC (BLDC) motorlar ve su altı koşullarına uygun servo motorlar kullanılarak inşa edilmiştir. Geliştirilen kontrol kartı, sensör verilerini işleyerek bu motorları otonom seyrüsefer algoritmalarına uygun olarak sürmüştür. Üretilen roket, deniz koşullarında başarıyla test edilmiş ve yarışmada finalist statüsüne ulaşmıştır.',
    proj4_title:      'TEKNOFEST — Hava Savunma Sistemleri 2024',
    proj4_sub:        'Görüntü İşleme ile Takip Sistemi',
    proj4_desc:       'OpenCV ve Haar Cascade eğitimli model ile balon hedeflerin tespiti sağlandı. Step ve servo motorlarla otonom takip ve imha algoritması oluşturuldu.',
    proj4_desc_long:  'TEKNOFEST Hava Savunma Sistemleri Yarışması\'nda yer alan projenin bilgisayarlı görü yazılımları ile elektronik sistem entegrasyonu süreçleri yürütülmüştür. Geliştirilen sistemin temel amacı, havada bulunan hedef nesneleri (balonları) otonom olarak tespit etmek, takip etmek ve etkisiz hale getirmektir. Bu doğrultuda, nesne tespiti için OpenCV kütüphanesi ve Haar Cascade sınıflandırıcı algoritması kullanılmıştır. Hedef balonların farklı ışık ve arka plan koşullarındaki görüntüleri toplanarak veri seti oluşturulmuş ve makine öğrenmesi modeli eğitilmiştir. Görüntü işleme algoritmasından elde edilen hedef koordinat ve alan verileri fiziksel yönlendirme sistemine aktarılmıştır. Yönlendirme mekanizması, step ve servo motor kullanılarak iki eksenli bir hareket kabiliyeti sağlayacak şekilde tasarlanmıştır. Geliştirilen kapalı çevrim kontrol algoritması, kamera vizöründeki hedefin merkeze alınması için motorlara hassas konum komutları göndererek otonom hedef takibi işlevini yerine getirmiştir. Sistem stabil şekilde çalışarak takımın finalist olmasını sağlamıştır.',
    proj5_title:      'TEKNOFEST — Orta İrtifa Roketi 2022-2023-2024',
    proj5_sub:        'Takım Kaptanı — Uçuş Bilgisayarı Tasarımı',
    proj5_desc:       'Takım kaptanı olarak STM32 tabanlı, MOSFET tetiklemeli Uçuş Kontrol Bilgisayarı ve kurtarma, ayrılma, haberleşme yöneten görev yükü bilgisayarı tasarlandı.',
    proj5_desc_long:  'Takım kaptanlığı görevinin yürütüldüğü bu projede, roketin tüm aviyonik, haberleşme ve ateşleme işlevlerini yöneten ana uçuş kontrol bilgisayarı ve ikincil görev yükü bilgisayarının elektronik donanım tasarımları gerçekleştirilmiştir. Uçuş kontrol bilgisayarı, STM32 serisi mikrodenetleyiciler tabanlı olarak tasarlanmıştır. Roketin uçuş profilinin kritik aşamalarından olan ayrılma (seperasyon) ve kurtarma (paraşüt açma) sistemlerinin aktivasyonu için güvenilir bir ateşleme devresi kurulmuştur. Bu devre, sensörlerden gelen irtifa ve ivme verilerini işleyen algoritmaların ürettiği sinyallerle MOSFET bileşenlerini tetikleyerek piroteknik mekanizmaları belirlenen irtifalarda doğru bir şekilde çalıştırmıştır. Sistem ayrıca uçuş telemetrisini yer istasyonuna modüle ederek iletme işlevini yerine getirmiştir. Elektronik tasarım ve yazılım geliştirmeye ek olarak, roketin yapısal bütünlüğünü sağlayan mekanik tasarım süreçlerine ve aerodinamik gövdenin kompozit üretim aşamalarına katkı sağlanmıştır. Kritik sistemlerin yedekli mimaride tasarlanması uçuş başarısını artırmıştır.',
    proj6_title:      'Silent Track — 2024',
    proj6_sub:        'Düzce-Bolu Ar-Ge Proje Pazarı Finalisti',
    proj6_desc:       'SSIM ve INS teknolojileri kullanılarak kesintisiz uydu ihtiyacı olmadan konum tespiti ve rota takibi hedeflendi. Düzce-Bolu Ar-Ge Proje Pazarı Finalisti.',
    proj6_desc_long:  'Proje yürütücülüğü üstlenilen SilentTrack sistemi, Küresel Konumlama Sistemi (GPS) sinyallerinin kesildiği veya ulaşılamadığı ortamlarda hava ve kara araçlarının kesintisiz konum tespiti yapabilmesi ve otonom rota takibi gerçekleştirebilmesi amacıyla geliştirilmiştir. Sistem, Yapısal Benzerlik İndeksi Ölçümü (SSIM) kullanan görüntü işleme tabanlı seyrüsefer teknikleri ile Ataletsel Seyrüsefer Sistemini (INS) birleştiren bir sensör füzyonu mimarisine dayanmaktadır. Seyir esnasında araç üzerindeki kameradan alınan anlık görüntüler, önceden sisteme yüklenmiş harita veya uydu görüntüleri ile SSIM algoritması kullanılarak karşılaştırılmakta ve görsel konum referansları elde edilmektedir. Eş zamanlı olarak, Ataletsel Ölçüm Birimi (IMU) sensörlerinden alınan ivme ve jiroskop verileri entegre edilerek INS üzerinden ölü hesaplama (dead reckoning) işlemi uygulanmaktadır. İki veri setinin füzyonu sayesinde sürüklenme (drift) hatası minimize edilmiş, yüksek doğruluklu konum ve yönelim tahmini elde edilmiştir. Proje, Düzce Bolu Ar-Ge Proje Pazarı\'nda finale kalmıştır.',
    proj7_title:      'Baykuş Güdüm Kiti — 2024',
    proj7_sub:        'Bitirme Projesi — ML tabanlı Güdüm Sistemi',
    proj7_desc:       'Flare ve Chaff gibi önleyici sistemleri aşmayı hedefleyen makine öğrenmesi tabanlı hedef tanıma ve takip güdüm kiti. Temiz görüntülerde <strong>>%95</strong>, önleyicili görüntülerde <strong>>%80</strong> doğruluk sağlandı.',
    proj7_desc_long:  'Baykuş Güdüm Kiti, aerodinamik uçuş kontrol yüzeyleri ve akıllı sensörler entegre edilerek, standart ve güdüm kabiliyeti bulunmayan serbest düşüşlü mühimmatları akıllı mühimmat formuna dönüştürmek üzere tasarlanmış bir bitirme projesidir. Sistemin çekirdeğini, makine öğrenmesi ve bilgisayarlı görü algoritmalarına dayanan elektro-optik hedef tanıma ve takip modülü oluşturmaktadır. Algoritma, hedefin görsel imzasını tanımlayarak otonom yönelme komutları üretmektedir. Projenin en belirgin teknik hedefi, elektronik harp ve fiziksel karşı tedbirlere karşı direnç göstermesidir. Hava araçları tarafından fırlatılan ısı yayıcı (flare) ve radar karıştırıcı (chaff) gibi önleyici sahte hedefleri asıl hedeften ayırt edebilecek özellik çıkarım modelleri eğitilmiştir. Simülasyon ve yazılım testlerinde, makine öğrenmesi modelinin karşı tedbir içermeyen temiz görüntülerde hedefi doğru tespit ve takip etme oranı %95\'in üzerinde ölçülmüştür. Görüntü çerçevesine flare veya chaff gibi yanıltıcı unsurların dahil edildiği senaryolarda ise modelin doğruluğu %80 seviyesinin üzerinde kalmıştır.',

    // Hardware
    hw_tag:        '04 / Donanım Tasarımları',
    hw_title:      'Profesyonel Donanım Projeleri',
    hw1_title:     'Otonom Uçuş Bilgisayarı – TH753',
    hw1_sub:       'STM32H753 MCU & 4 Katman Tasarım',
    hw1_desc:      '3X IMU, 2X Barometre, 2X Manyetometre, 10/100 Ethernet Arayüzü.',
    hw1_desc_long: '<strong>Özellikler:</strong><br>• STM32H753 MCU<br>• 3X IMU Sensörü, 2X Barometre, 2X Manyetometre<br>• 10/100 Ethernet Arayüzü<br>• 4 Katman Empedans Kontrollü Tasarım<br>• Arayüzler: I2C – SPI – UART – USB – ETHERNET – CAN – ADC',
    hw2_title:     'Haberleşme Modülü - EX868',
    hw2_sub:       'XBEE-868 Tabanlı RF Modül',
    hw2_desc:      '10/80 kbps RF veri Hızı, 10 Km Üzeri İletişim Menzili.',
    hw2_desc_long: '<strong>Özellikler:</strong><br>• XBEE-868 Haberleşme Modülü<br>• 10/80 kbps RF veri Hızı<br>• 10 Km Üzeri İletişim Menzili<br>• WIFI Kontrol & Ayarlama<br>• Point to Multipoint DigiMesh',
    hw3_title:     'Smart Switch 140',
    hw3_sub:       'ESP32 Kontrolcülü Akıllı Güç Anahtarı',
    hw3_desc:      '3S – 6S Giriş Voltajı, 140A Tepe Akımı, 80A Sürekli Akım.',
    hw3_desc_long: '<strong>Özellikler:</strong><br>• ESP32 Kontrolcülü Akıllı Güç Anahtarı<br>• 3S – 6S Giriş Voltajı<br>• 140A Tepe Akımı / 80A Sürekli Akım<br>• Bluetooth Kontrol<br>• WIFI Kontrol',
    hw4_title:     'PDB_V2',
    hw4_sub:       'Pixhawk Connector Standard PDB',
    hw4_desc:      '4 Katmanlı Yüksek Akım için Özel Tasarım, 260A Tepe Akımı.',
    hw4_desc_long: '<strong>Özellikler:</strong><br>• 4 Katmanlı Yüksek Akım için Özel Tasarım<br>• Pixhawk Connector Standard<br>• 3S – 12S Giriş Voltajı<br>• 260A Tepe Akımı / 180A Sürekli Akım<br>• Ayarlanabilir Geniş Çıkış Gerilimi<br>• Analog & Dijital Akım, Gerilim ve Sıcaklık Sensörleri',
    hw5_title:     'PDB_V1',
    hw5_sub:       'Yüksek Akım Güç Dağıtım Kartı',
    hw5_desc:      '3S – 12S Giriş Voltajı, 260A Tepe Akımı, Dijital Sensörler.',
    hw5_desc_long: '<strong>Özellikler:</strong><br>• 4 Katmanlı Yüksek Akım için Özel Tasarım<br>• 3S – 12S Giriş Voltajı<br>• 260A Tepe Akımı / 180A Sürekli Akım<br>• Ayarlanabilir Çıkış Gerilimi<br>• Dijital Akım Gerilim Sensörü',
    hw6_title:     'Ethernet Switch & Dual USB Hub',
    hw6_sub:       'Jetson Nano Carrier Board Uyumlu',
    hw6_desc:      '10/100/1000 Ethernet Switch, 2 Adet 4 Slave USB 2.0 HUB.',
    hw6_desc_long: '<strong>Özellikler:</strong><br>• Jetson Nano Carrier Board Uyumlu<br>• 3S – 8S Giriş Voltajı<br>• 4 Katman Empedans Kontrollü Tasarım<br>• 10/100/1000 Ethernet Switch<br>• 2 Adet 4 Slave USB 2.0 HUB',
    hw7_title:     'Multi Power Board',
    hw7_sub:       'Bağımsız Ayarlanabilir Çok Çıkışlı Güç Kartı',
    hw7_desc:      '3S – 12S Giriş Voltajı, 60A Tepe Akımı, 40A Sürekli Akım.',
    hw7_desc_long: '<strong>Özellikler:</strong><br>• Bağımsız Ayarlanabilir Çok Çıkışlı Güç Kartı<br>• 3S – 12S Giriş Voltajı<br>• 60A Tepe Akımı / 40A Sürekli Akım<br>• Ayarlanabilir Çıkış Gerilimi<br>• Dijital Akım Gerilim Sensörü<br>• I2C Arayüzü',

    // Skills
    skills_tag:        '05 / Yetenekler',
    skills_title:      'Teknik Yetkinlikler',
    skill_hw_title:    'Donanım ve Tasarım',
    skill_sw_title:    'Yazılım ve Algoritmalar',
    skill_tools_title: 'Araçlar ve Yazılımlar',
    skill_prog_title:  'Programlama Dilleri',
    skill_proto_title: 'Protokoller',
    skill_mcu_title:   'Mikrodenetleyiciler ve Platformlar',
    skill_soft_title:  'Kişisel Yetenekler',
    s_avionics:        'Aviyonik Tasarım',
    s_schematic:       'Şematik Tasarım',
    s_pcb:             'PCB Tasarımı',
    s_power:           'Güç Yönetimi',
    s_test:            'Test Sistemleri',
    s_doc:             'Teknik Dokümantasyon',
    s_ml:              'Makine Öğrenmesi',
    s_cv:              'Görüntü İşleme',
    s_ctrl:            'Kontrol Sistemleri',
    s_fusion:          'Sensör Füzyonu',
    s_lead:            'Takım Liderliği',
    s_prob:            'Problem Çözme',
    s_detail:          'Detay Odaklılık',
    s_multi:           'Multidisipliner Çalışma',

    // Contact
    contact_tag:            '06 / İletişim',
    contact_title:          'İletişime Geç',
    contact_desc:           'Havacılık, gömülü sistemler ve donanım tasarımı alanlarında fırsatlara açığım. Benimle iletişime geçmekten çekinmeyin.',
    contact_email_label:    'E-posta',
    contact_linkedin_label: 'LinkedIn',
    contact_loc_label:      'Konum',
    contact_loc_val:        'Balıkesir, Türkiye',

    // Footer
    footer_copy: '© 2026 Yusuf Emre Akdeniz — Mekatronik Mühendisi',
  },
};

/* ════════════════════════════════════════════
   0. SAFE STORAGE & ALLOWLIST HELPERS
════════════════════════════════════════════ */
const VALID_THEMES = ['dark', 'light'];
const VALID_LANGS  = ['en', 'tr'];
const RICH_TEXT_KEYS = new Set([
  'proj7_desc',
  'hw1_desc_long', 'hw2_desc_long', 'hw3_desc_long',
  'hw4_desc_long', 'hw5_desc_long', 'hw6_desc_long', 'hw7_desc_long',
]);

function safeGetStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors (private mode / quota / blocked storage)
  }
}

/* ════════════════════════════════════════════
   1. THEME TOGGLE — dark (default) / light
════════════════════════════════════════════ */
(function initTheme() {
  const btn  = document.getElementById('theme-toggle');
  const html = document.documentElement;
  const raw  = safeGetStorage('theme');
  const saved = VALID_THEMES.includes(raw) ? raw : 'dark';
  html.setAttribute('data-theme', saved);

  btn.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    safeSetStorage('theme', next);
  });
})();

/* ════════════════════════════════════════════
   2. LANGUAGE TOGGLE — EN (default) / TR
════════════════════════════════════════════ */
const storedLang = safeGetStorage('lang');
let currentLang = VALID_LANGS.includes(storedLang) && Object.prototype.hasOwnProperty.call(TRANSLATIONS, storedLang)
  ? storedLang
  : 'en';

function applyTranslations(lang) {
  const safeLang = VALID_LANGS.includes(lang) && Object.prototype.hasOwnProperty.call(TRANSLATIONS, lang)
    ? lang
    : 'en';
  const t = TRANSLATIONS[safeLang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (!Object.prototype.hasOwnProperty.call(t, key)) return;

    if (RICH_TEXT_KEYS.has(key)) {
      el.innerHTML = t[key];
    } else {
      el.textContent = t[key];
    }
  });
  document.documentElement.setAttribute('lang', safeLang);
  document.documentElement.setAttribute('data-lang', safeLang);
  document.dispatchEvent(new CustomEvent('langchange', { detail: safeLang }));
}

(function initLang() {
  const btn   = document.getElementById('lang-toggle');
  const label = document.getElementById('lang-label');

  applyTranslations(currentLang);
  label.textContent = currentLang === 'en' ? 'TR' : 'EN';

  btn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'tr' : 'en';
    safeSetStorage('lang', currentLang);
    applyTranslations(currentLang);
    label.textContent = currentLang === 'en' ? 'TR' : 'EN';
  });
})();

/* ════════════════════════════════════════════
   3. NAVBAR — scroll + mobile menu
════════════════════════════════════════════ */
(function initNav() {
  const navbar = document.getElementById('navbar');
  const burger = document.getElementById('hamburger');

  function closeNav() {
    navbar.classList.remove('nav-open');
    burger.setAttribute('aria-expanded', 'false');
  }

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 16);
  }, { passive: true });

  burger.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('nav-open');
    burger.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', closeNav);
  });

  document.addEventListener('click', (e) => {
    if (navbar.classList.contains('nav-open') && !navbar.contains(e.target)) {
      closeNav();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navbar.classList.contains('nav-open')) {
      closeNav();
    }
  });
})();

/* ════════════════════════════════════════════
   4. SCROLL REVEAL
════════════════════════════════════════════ */
(function initReveal() {
  const obs = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    }),
    { threshold: 0.08 }
  );
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
})();

/* ════════════════════════════════════════════
   5. ACTIVE NAV LINK
════════════════════════════════════════════ */
(function initActiveNav() {
  const navLinks = document.querySelectorAll('.nav-links a');
  const obs = new IntersectionObserver(
    entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          navLinks.forEach(a => a.classList.remove('active'));
          const link = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
          if (link) link.classList.add('active');
        }
      });
    },
    { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
  );
  document.querySelectorAll('section[id]').forEach(s => obs.observe(s));
})();

/* ════════════════════════════════════════════
   6. PROJECT CARDS, THUMBNAILS, MODAL & LIGHTBOX
════════════════════════════════════════════ */
(function initModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.querySelector('.close-modal');
  const projectGrids = Array.from(document.querySelectorAll('.projects-grid'));
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalGallery = document.getElementById('modal-gallery');
  const modalPrev = document.getElementById('modal-prev');
  const modalNext = document.getElementById('modal-next');
  const lb = document.getElementById('lightbox-modal');
  const lbImg = document.getElementById('lightbox-img');
  const lbClose = document.querySelector('.close-lightbox');

  let currentGroup = [];
  let currentProjectIndex = -1;

  function syncBodyScrollLock() {
    const anyOpen = modal.classList.contains('show') || (lb && lb.classList.contains('show'));
    document.body.classList.toggle('modal-open', anyOpen);
  }

  function closeModal() {
    modal.classList.remove('show');
    syncBodyScrollLock();
  }

  function openLightbox(src, alt) {
    if (!lb || !lbImg) return;
    lbImg.src = src;
    lbImg.alt = alt || '';
    lb.classList.add('show');
    syncBodyScrollLock();
  }

  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove('show');
    if (lbImg) lbImg.removeAttribute('src');
    syncBodyScrollLock();
  }

  function renderModalContent(card) {
    const titleEl = card.querySelector('h3');
    const descEl = card.querySelector('.project-desc-long') || card.querySelector('.project-desc');

    if (modalTitle) {
      modalTitle.textContent = titleEl ? titleEl.textContent : '';
    }
    if (modalDesc) {
      if (descEl) {
        const descKey = descEl.getAttribute('data-i18n');
        if (descKey && RICH_TEXT_KEYS.has(descKey)) {
          modalDesc.innerHTML = descEl.innerHTML;
        } else {
          modalDesc.textContent = descEl.textContent;
        }
      } else {
        modalDesc.textContent = '';
      }
    }
  }

  function openModalForCard(group, index) {
    if (index < 0 || index >= group.length) return;
    currentGroup = group;
    currentProjectIndex = index;
    const card = group[index];

    renderModalContent(card);

    if (modalGallery) {
      modalGallery.innerHTML = '';
      const imagesContainer = card.querySelector('.project-images');
      if (imagesContainer) {
        const imgs = imagesContainer.querySelectorAll('img');
        imgs.forEach(img => {
          const clone = document.createElement('img');
          clone.src = img.getAttribute('data-src') || img.getAttribute('src');
          clone.alt = img.getAttribute('alt') || '';
          clone.loading = 'lazy';
          clone.decoding = 'async';
          clone.className = 'modal-gallery-img';
          clone.addEventListener('click', () => openLightbox(clone.src, clone.alt));
          modalGallery.appendChild(clone);
        });
      }
      modalGallery.scrollLeft = 0;
    }

    modal.classList.add('show');
    syncBodyScrollLock();
  }

  const thumbObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            delete img.dataset.src;
          }
          obs.unobserve(img);
        });
      }, { rootMargin: '250px 0px' })
    : null;

  projectGrids.forEach((grid) => {
    const cards = Array.from(grid.querySelectorAll('.project-card'));
    cards.forEach((card, index) => {
      const imagesContainer = card.querySelector('.project-images');
      if (imagesContainer) {
        const firstImage = imagesContainer.querySelector('img');
        if (firstImage) {
          const firstSrc = firstImage.getAttribute('data-src') || firstImage.getAttribute('src');
          const thumb = document.createElement('div');
          thumb.className = 'project-thumb';
          const img = document.createElement('img');
          img.alt = firstImage.getAttribute('alt') || '';
          img.loading = 'lazy';
          img.decoding = 'async';
          img.addEventListener('load', () => img.classList.add('loaded'));

          if (thumbObserver) {
            img.dataset.src = firstSrc;
            thumbObserver.observe(img);
          } else {
            img.src = firstSrc;
          }

          thumb.appendChild(img);
          card.prepend(thumb);
        }
      }

      card.addEventListener('click', () => openModalForCard(cards, index));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModalForCard(cards, index);
        }
      });
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lb) {
    lb.addEventListener('click', (e) => {
      if (e.target === lb || e.target === lbClose) closeLightbox();
    });
  }

  document.addEventListener('langchange', () => {
    if (modal.classList.contains('show') && currentProjectIndex >= 0 && currentGroup[currentProjectIndex]) {
      renderModalContent(currentGroup[currentProjectIndex]);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (lb && lb.classList.contains('show')) {
      if (e.key === 'Escape') closeLightbox();
      return;
    }
    if (!modal.classList.contains('show')) return;
    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'ArrowLeft') {
      openModalForCard(currentGroup, (currentProjectIndex - 1 + currentGroup.length) % currentGroup.length);
    } else if (e.key === 'ArrowRight') {
      openModalForCard(currentGroup, (currentProjectIndex + 1) % currentGroup.length);
    }
  });

  if (modalPrev) {
    modalPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      openModalForCard(currentGroup, (currentProjectIndex - 1 + currentGroup.length) % currentGroup.length);
    });
  }

  if (modalNext) {
    modalNext.addEventListener('click', (e) => {
      e.stopPropagation();
      openModalForCard(currentGroup, (currentProjectIndex + 1) % currentGroup.length);
    });
  }
})();

/* ════════════════════════════════════════════
   7. UNIQUE & DAILY VISITOR COUNTER (owner-only)
      - Refresh-safe deduplication via localStorage
      - Separate counters: unique total & daily unique
      - Visible via ?stats=1 or 5 quick clicks on footer text
      - Owner browser auto-excluded when opened with ?stats=1
════════════════════════════════════════════ */
(function initVisitorCounter() {
  const TOTAL_BADGE_URL  = 'https://api.visitorbadge.io/api/visitors?path=ysfmrakdeniz.github.io.unique&label=Toplam%20Tekil&countColor=%232563eb&labelColor=%23121721';
  const DAILY_BADGE_URL  = 'https://api.visitorbadge.io/api/daily?path=ysfmrakdeniz.github.io.daily&label=Bug%C3%BCn%20Tekil&countColor=%230284c7&labelColor=%23121721';
  const TOTAL_STATUS_URL = 'https://visitorbadge.io/status?path=ysfmrakdeniz.github.io.unique';
  const DAILY_STATUS_URL = 'https://visitorbadge.io/status?path=ysfmrakdeniz.github.io.daily';

  const KEY_TOTAL  = 'yea_unique_total_v1';
  const KEY_DAILY  = 'yea_unique_daily_v1';
  const KEY_IGNORE = 'yea_stats_ignore_v1';

  const container  = document.getElementById('owner-stats');
  const footerText = document.querySelector('.footer-content');
  let revealed = false;

  function getTodayKey() {
    try {
      return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());
    } catch {
      const now = new Date();
      const m = String(now.getMonth() + 1).padStart(2, '0');
      const d = String(now.getDate()).padStart(2, '0');
      return `${now.getFullYear()}-${m}-${d}`;
    }
  }

  function createLink(href, label) {
    const a = document.createElement('a');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'owner-stats-link';
    a.textContent = label;
    return a;
  }

  function getIgnoreLabel(ignored) {
    if (currentLang === 'en') {
      return ignored ? 'This browser is ignored' : 'Ignore this browser';
    }
    return ignored ? 'Bu tarayıcı sayılmıyor' : 'Bu tarayıcıyı sayma';
  }

  function revealOwnerStats(autoIgnore) {
    if (!container || revealed) return;
    revealed = true;

    if (autoIgnore) {
      safeSetStorage(KEY_IGNORE, '1');
    }

    const panel = document.createElement('div');
    panel.className = 'owner-stats-panel';

    const header = document.createElement('span');
    header.className = 'owner-stats-header';
    header.textContent = currentLang === 'en'
      ? 'Owner Stats (Unique & Daily)'
      : 'İstatistik Paneli (Tekil & Günlük)';

    const actions = document.createElement('div');
    actions.className = 'owner-stats-actions';

    const dailyLink = createLink(
      DAILY_STATUS_URL,
      currentLang === 'en' ? 'Daily Report (no +1)' : 'Günlük Tekil Rapor (0 artış)'
    );
    const totalLink = createLink(
      TOTAL_STATUS_URL,
      currentLang === 'en' ? 'Total Report (no +1)' : 'Toplam Tekil Rapor (0 artış)'
    );

    const badgesWrap = document.createElement('div');
    badgesWrap.className = 'owner-stats-badges';
    badgesWrap.hidden = true;

    const loadBadgesBtn = document.createElement('button');
    loadBadgesBtn.type = 'button';
    loadBadgesBtn.className = 'owner-stats-btn';
    loadBadgesBtn.textContent = currentLang === 'en'
      ? 'Show Badges (+1)'
      : 'Rozetleri Göster (+1)';
    loadBadgesBtn.addEventListener('click', () => {
      if (!badgesWrap.hidden) return;
      const dailyImg = document.createElement('img');
      dailyImg.src = DAILY_BADGE_URL;
      dailyImg.alt = 'Daily unique visitor counter';
      dailyImg.decoding = 'async';

      const totalImg = document.createElement('img');
      totalImg.src = TOTAL_BADGE_URL;
      totalImg.alt = 'Total unique visitor counter';
      totalImg.decoding = 'async';

      badgesWrap.appendChild(dailyImg);
      badgesWrap.appendChild(totalImg);
      badgesWrap.hidden = false;
      loadBadgesBtn.disabled = true;
      loadBadgesBtn.hidden = true;
    });

    const ignoreBtn = document.createElement('button');
    ignoreBtn.type = 'button';
    ignoreBtn.className = 'owner-stats-btn owner-stats-toggle';
    let isIgnored = safeGetStorage(KEY_IGNORE) === '1';
    ignoreBtn.textContent = getIgnoreLabel(isIgnored);
    ignoreBtn.setAttribute('aria-pressed', String(isIgnored));
    ignoreBtn.addEventListener('click', () => {
      isIgnored = !isIgnored;
      safeSetStorage(KEY_IGNORE, isIgnored ? '1' : '0');
      ignoreBtn.textContent = getIgnoreLabel(isIgnored);
      ignoreBtn.setAttribute('aria-pressed', String(isIgnored));
    });

    actions.appendChild(dailyLink);
    actions.appendChild(totalLink);
    actions.appendChild(loadBadgesBtn);
    actions.appendChild(ignoreBtn);

    panel.appendChild(header);
    panel.appendChild(actions);
    panel.appendChild(badgesWrap);

    container.appendChild(panel);
    container.hidden = false;
  }

  const params = new URLSearchParams(window.location.search);
  const isOwnerView = params.get('stats') === '1';

  if (isOwnerView) {
    revealOwnerStats(true);
  } else {
    window.addEventListener('load', () => {
      if (safeGetStorage(KEY_IGNORE) === '1') return;

      const todayKey = getTodayKey();
      if (safeGetStorage(KEY_TOTAL) !== '1') {
        const totalPing = new Image();
        totalPing.src = TOTAL_BADGE_URL;
        safeSetStorage(KEY_TOTAL, '1');
      }
      if (safeGetStorage(KEY_DAILY) !== todayKey) {
        const dailyPing = new Image();
        dailyPing.src = DAILY_BADGE_URL;
        safeSetStorage(KEY_DAILY, todayKey);
      }
    });
  }

  if (footerText) {
    let clicks = 0;
    let resetTimer = null;
    footerText.addEventListener('click', () => {
      clicks++;
      if (resetTimer) clearTimeout(resetTimer);
      if (clicks >= 5) {
        revealOwnerStats(false);
        clicks = 0;
        return;
      }
      resetTimer = setTimeout(() => { clicks = 0; }, 3000);
    });
  }
})();

/* ════════════════════════════════════════════
   8. CV LANGUAGE DROPDOWN (TR / EN)
════════════════════════════════════════════ */
(function initCvDropdown() {
  const dropdown = document.getElementById('cv-dropdown');
  const toggle   = document.getElementById('hero-cv-btn');
  const menu     = document.getElementById('cv-dropdown-menu');
  if (!dropdown || !toggle || !menu) return;

  function setOpen(open) {
    dropdown.classList.toggle('open', open);
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  }

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(menu.hidden);
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('click', (e) => {
    if (!menu.hidden && !dropdown.contains(e.target)) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
})();
