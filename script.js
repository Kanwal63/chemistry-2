document.addEventListener('DOMContentLoaded', () => {

    const questions_data = [
        // Chapter 2: Structure of Atoms - 100 Questions
        {"question": "Who discovered the electron?", "urdu_question": "الیکٹران کس نے دریافت کیا؟", "options": ["Rutherford", "Chadwick", "J.J. Thomson", "Bohr"], "answer": "J.J. Thomson"},
        {"question": "What charge does a neutron have?", "urdu_question": "نیوٹران پر کون سا چارج ہوتا ہے؟", "options": ["Positive", "Negative", "Neutral", "Variable"], "answer": "Neutral"},
        {"question": "Rutherford's alpha-scattering experiment led to the discovery of the:", "urdu_question": "ردرفورڈ کے الفا سکیٹرنگ تجربے سے کیا دریافت ہوا؟", "options": ["Electron", "Proton", "Nucleus", "Neutron"], "answer": "Nucleus"},
        {"question": "The number of protons in an atom is called its:", "urdu_question": "ایٹم میں پروٹان کی تعداد کو کیا کہتے ہیں؟", "options": ["Mass number", "Atomic number", "Isotope number", "Valency"], "answer": "Atomic number"},
        {"question": "Isotopes are atoms of the same element with a different number of:", "urdu_question": "آئسوٹوپس ایک ہی عنصر کے ایٹم ہوتے ہیں جن میں کس کی تعداد مختلف ہوتی ہے؟", "options": ["Protons", "Electrons", "Neutrons", "Shells"], "answer": "Neutrons"},
        {"question": "The mass number of an atom is the sum of its:", "urdu_question": "ایٹم کا ماس نمبر کس کا مجموعہ ہوتا ہے؟", "options": ["Electrons and protons", "Protons and neutrons", "Electrons and neutrons", "Only protons"], "answer": "Protons and neutrons"},
        {"question": "Which model of the atom is known as the 'plum pudding' model?", "urdu_question": "ایٹم کا کون سا ماڈل 'پلم پڈنگ' ماڈل کہلاتا ہے؟", "options": ["Dalton's model", "Thomson's model", "Rutherford's model", "Bohr's model"], "answer": "Thomson's model"},
        {"question": "What is the maximum number of electrons the 'L' shell can hold?", "urdu_question": "'L' شیل میں زیادہ سے زیادہ کتنے الیکٹران سما سکتے ہیں؟", "options": ["2", "8", "18", "32"], "answer": "8"},
        {"question": "The isotope Carbon-14 is used for:", "urdu_question": "آئسوٹوپ کاربن-14 کس لیے استعمال ہوتا ہے؟", "options": ["Cancer treatment", "Power generation", "Carbon dating", "Medical imaging"], "answer": "Carbon dating"},
        {"question": "Who proposed that electrons revolve in specific orbits or energy levels?", "urdu_question": "کس نے تجویز دی کہ الیکٹران مخصوص مداروں یا توانائی کی سطحوں میں گردش کرتے ہیں؟", "options": ["Dalton", "Thomson", "Rutherford", "Bohr"], "answer": "Bohr"},
        {"question": "A particle with a positive charge found in the nucleus is a:", "urdu_question": "نیوکلیس میں پایا جانے والا مثبت چارج والا ذرہ کیا ہے؟", "options": ["Electron", "Proton", "Neutron", "Photon"], "answer": "Proton"},
        {"question": "What does the symbol 'Z' represent in atomic notation?", "urdu_question": "ایٹمی علامت میں 'Z' کیا ظاہر کرتا ہے؟", "options": ["Mass number", "Atomic number", "Number of neutrons", "Charge"], "answer": "Atomic number"},
        {"question": "Which of these are isotopes of hydrogen?", "urdu_question": "ان میں سے کون ہائیڈروجن کے آئسوٹوپس ہیں؟", "options": ["Oxygen-16 and Oxygen-18", "Protium, Deuterium, and Tritium", "Carbon-12 and Nitrogen-14", "Uranium-235 and Uranium-238"], "answer": "Protium, Deuterium, and Tritium"},
        {"question": "The electronic configuration of Sodium (Na, Z=11) is:", "urdu_question": "سوڈیم (Na, Z=11) کی الیکٹرانک کنفیگریشن کیا ہے؟", "options": ["2, 9", "2, 8, 1", "2, 7, 2", "8, 2, 1"], "answer": "2, 8, 1"},
        {"question": "The 'K' shell is the energy level with n=?", "urdu_question": "'K' شیل کونسی توانائی کی سطح ہے جس میں n=؟", "options": ["1", "2", "3", "4"], "answer": "1"},
        {"question": "Canal rays were discovered by:", "urdu_question": "کینال ریز کس نے دریافت کیں؟", "options": ["J.J. Thomson", "Goldstein", "Chadwick", "Rutherford"], "answer": "Goldstein"},
        {"question": "Canal rays are composed of:", "urdu_question": "کینال ریز کس پر مشتمل ہوتی ہیں؟", "options": ["Electrons", "Protons", "Neutrons", "Positively charged ions"], "answer": "Positively charged ions"},
        {"question": "The concept of an indivisible atom was first proposed by:", "urdu_question": "ناقابل تقسیم ایٹم کا تصور سب سے پہلے کس نے پیش کیا؟", "options": ["Bohr", "Dalton", "Rutherford", "Democritus"], "answer": "Dalton"},
        {"question": "An atom is electrically neutral because:", "urdu_question": "ایک ایٹم برقی طور پر نیوٹرل ہوتا ہے کیونکہ:", "options": ["It has no protons or electrons", "Number of protons equals number of neutrons", "Number of protons equals number of electrons", "Number of neutrons equals number of electrons"], "answer": "Number of protons equals number of electrons"},
        {"question": "Which subatomic particle is the heaviest?", "urdu_question": "کون سا ذیلی ایٹمی ذرہ سب سے بھاری ہے؟", "options": ["Electron", "Proton", "Neutron", "They have equal mass"], "answer": "Neutron"},
        {"question": "The chemical properties of an element are determined by its:", "urdu_question": "ایک عنصر کی کیمیائی خصوصیات کس سے متعین ہوتی ہیں؟", "options": ["Number of neutrons", "Mass number", "Number of protons", "Number of isotopes"], "answer": "Number of protons"},
        {"question": "Which shell is the outermost shell for Chlorine (Cl, Z=17)?", "urdu_question": "کلورین (Cl, Z=17) کے لیے سب سے بیرونی شیل کون سا ہے؟", "options": ["K shell", "L shell", "M shell", "N shell"], "answer": "M shell"},
        {"question": "The formula to calculate the maximum number of electrons in a shell is:", "urdu_question": "ایک شیل میں زیادہ سے زیادہ الیکٹرانز کی تعداد معلوم کرنے کا فارمولا کیا ہے؟", "options": ["2n", "n^2", "2n^2", "n+2"], "answer": "2n^2"},
        {"question": "Which isotope is used in the treatment of goiter (thyroid cancer)?", "urdu_question": "گھینگا (تھائیرائیڈ کینسر) کے علاج میں کون سا آئسوٹوپ استعمال ہوتا ہے؟", "options": ["Cobalt-60", "Iodine-131", "Carbon-14", "Phosphorus-32"], "answer": "Iodine-131"},
        {"question": "Rutherford's model could not explain the:", "urdu_question": "ردرفورڈ کا ماڈل کس کی وضاحت نہیں کر سکا؟", "options": ["Existence of a nucleus", "Presence of electrons", "Stability of the atom", "Positive charge of the nucleus"], "answer": "Stability of the atom"},
        {"question": "How many neutrons are in Uranium-235 (Z=92)?", "urdu_question": "یورینیم-235 (Z=92) میں کتنے نیوٹران ہوتے ہیں؟", "options": ["92", "235", "143", "327"], "answer": "143"},
        {"question": "The 'M' shell corresponds to the principal quantum number:", "urdu_question": "'M' شیل کس پرنسپل کوانٹم نمبر سے مطابقت رکھتا ہے؟", "options": ["n=1", "n=2", "n=3", "n=4"], "answer": "n=3"},
        {"question": "The charge on an electron was determined by:", "urdu_question": "الیکٹران پر چارج کس نے معلوم کیا؟", "options": ["Thomson", "Rutherford", "Millikan", "Chadwick"], "answer": "Millikan"},
        {"question": "Deuterium is an isotope of:", "urdu_question": "ڈیوٹیریم کس کا آئسوٹوپ ہے؟", "options": ["Helium", "Oxygen", "Hydrogen", "Carbon"], "answer": "Hydrogen"},
        {"question": "The path of an electron in Bohr's model is called an:", "urdu_question": "بوہر کے ماڈل میں الیکٹران کے راستے کو کیا کہتے ہیں؟", "options": ["Orbit", "Nucleus", "Subshell", "Orbital"], "answer": "Orbit"},
        {"question": "Who discovered the neutron?", "urdu_question": "نیوٹران کس نے دریافت کیا؟", "options": ["J.J. Thomson", "Rutherford", "Goldstein", "Chadwick"], "answer": "Chadwick"},
        {"question": "Most of the mass of an atom is concentrated in the:", "urdu_question": "ایٹم کی زیادہ تر کمیت کہاں مرکوز ہوتی ہے؟", "options": ["Electrons", "Shells", "Nucleus", "It is evenly distributed"], "answer": "Nucleus"},
        {"question": "Which of the following is a fundamental particle?", "urdu_question": "درج ذیل میں سے کون سا ایک بنیادی ذرہ ہے؟", "options": ["Atom", "Molecule", "Electron", "Ion"], "answer": "Electron"},
        {"question": "The electronic configuration of Argon (Ar, Z=18) is:", "urdu_question": "آرگان (Ar, Z=18) کی الیکٹرانک کنفیگریشن کیا ہے؟", "options": ["2, 8, 8", "2, 10, 6", "2, 8, 7, 1", "2, 6, 10"], "answer": "2, 8, 8"},
        {"question": "Which part of Dalton's atomic theory was later proven wrong?", "urdu_question": "ڈالٹن کی ایٹمی تھیوری کا کون سا حصہ بعد میں غلط ثابت ہوا؟", "options": ["All matter is composed of atoms", "Atoms are indivisible", "Atoms combine in whole number ratios", "Atoms of different elements are different"], "answer": "Atoms are indivisible"},
        {"question": "What is the mass number of tritium?", "urdu_question": "ٹریٹیم کا ماس نمبر کیا ہے؟", "options": ["1", "2", "3", "4"], "answer": "3"},
        {"question": "The 'N' shell can accommodate a maximum of ______ electrons.", "urdu_question": "'N' شیل میں زیادہ سے زیادہ ______ الیکٹران سما سکتے ہیں۔", "options": ["2", "8", "18", "32"], "answer": "32"},
        {"question": "Which rays were used in Rutherford's experiment?", "urdu_question": "ردرفورڈ کے تجربے میں کون سی شعاعیں استعمال کی گئیں؟", "options": ["Cathode rays", "Canal rays", "Alpha particles", "Gamma rays"], "answer": "Alpha particles"},
        {"question": "How many electrons are in the outermost shell of a Calcium atom (Ca, Z=20)?", "urdu_question": "کیلشیم (Ca, Z=20) کے ایٹم کے سب سے بیرونی شیل میں کتنے الیکٹران ہوتے ہیں؟", "options": ["1", "2", "8", "10"], "answer": "2"},
        {"question": "An alpha particle is identical to the nucleus of a:", "urdu_question": "ایک الفا پارٹیکل کس کے نیوکلیس کے برابر ہوتا ہے؟", "options": ["Hydrogen atom", "Helium atom", "Lithium atom", "Oxygen atom"], "answer": "Helium atom"},
        {"question": "The idea that energy is quantized was proposed by:", "urdu_question": "توانائی کے کوانٹائزڈ ہونے کا نظریہ کس نے پیش کیا؟", "options": ["Max Planck", "Albert Einstein", "Niels Bohr", "Louis de Broglie"], "answer": "Max Planck"},
        {"question": "Which subshell can hold a maximum of 2 electrons?", "urdu_question": "کون سا سب شیل زیادہ سے زیادہ 2 الیکٹران رکھ سکتا ہے؟", "options": ["s", "p", "d", "f"], "answer": "s"},
        {"question": "The charge of a proton is:", "urdu_question": "ایک پروٹان کا چارج کیا ہے؟", "options": ["-1", "+1", "0", "+2"], "answer": "+1"},
        {"question": "The nucleus of an atom is:", "urdu_question": "ایٹم کا نیوکلیس ہوتا ہے:", "options": ["Positively charged", "Negatively charged", "Neutral", "Sometimes positive, sometimes negative"], "answer": "Positively charged"},
        {"question": "Which scientist used a gold foil in his experiment?", "urdu_question": "کس سائنسدان نے اپنے تجربے میں سونے کا ورق استعمال کیا؟", "options": ["Thomson", "Bohr", "Chadwick", "Rutherford"], "answer": "Rutherford"},
        {"question": "The number of electrons in a neutral atom of Carbon (Z=6) is:", "urdu_question": "کاربن (Z=6) کے ایک نیوٹرل ایٹم میں الیکٹرانز کی تعداد کتنی ہے؟", "options": ["6", "12", "7", "5"], "answer": "6"},
        {"question": "Which isotope of Uranium is commonly used in nuclear reactors?", "urdu_question": "یورینیم کا کون سا آئسوٹوپ عام طور پر نیوکلیئر ری ایکٹرز میں استعمال ہوتا ہے؟", "options": ["Uranium-238", "Uranium-235", "Uranium-234", "Uranium-239"], "answer": "Uranium-235"},
        {"question": "An electron in a lower orbit has:", "urdu_question": "نچلے مدار میں ایک الیکٹران رکھتا ہے:", "options": ["Higher energy", "Lower energy", "No energy", "The same energy as in a higher orbit"], "answer": "Lower energy"},
        {"question": "How many subshells are in the M shell (n=3)?", "urdu_question": "M شیل (n=3) میں کتنے سب شیل ہوتے ہیں؟", "options": ["1 (s)", "2 (s, p)", "3 (s, p, d)", "4 (s, p, d, f)"], "answer": "3 (s, p, d)"},
        {"question": "The observation that most alpha particles passed straight through the gold foil showed that:", "urdu_question": "یہ مشاہدہ کہ زیادہ تر الفا پارٹیکلز سونے کے ورق سے سیدھے گزر گئے، کیا ظاہر کرتا ہے؟", "options": ["The atom is very dense", "The atom is mostly empty space", "The nucleus is negatively charged", "Electrons are heavy particles"], "answer": "The atom is mostly empty space"},
        {"question": "Cathode rays are beams of:", "urdu_question": "کیتھوڈ ریز کس کی شعاعیں ہیں؟", "options": ["Protons", "Neutrons", "Electrons", "Positive ions"], "answer": "Electrons"},
        {"question": "The mass of an electron is approximately:", "urdu_question": "الیکٹران کی کمیت تقریباً ہے:", "options": ["Equal to a proton", "Equal to a neutron", "1/1836 times the mass of a proton", "1836 times the mass of a proton"], "answer": "1/1836 times the mass of a proton"},
        {"question": "What is the electronic configuration of a Magnesium ion (Mg2+, Z=12)?", "urdu_question": "میگنیشیم آئن (Mg2+, Z=12) کی الیکٹرانک کنفیگریشن کیا ہے؟", "options": ["2, 8, 2", "2, 8", "2, 10", "2, 8, 4"], "answer": "2, 8"},
        {"question": "The 'p' subshell can hold a maximum of how many electrons?", "urdu_question": "'p' سب شیل میں زیادہ سے زیادہ کتنے الیکٹران سما سکتے ہیں؟", "options": ["2", "6", "10", "14"], "answer": "6"},
        {"question": "Which particle's discovery was made most recently?", "urdu_question": "کس ذرے کی دریافت سب سے آخر میں ہوئی؟", "options": ["Electron", "Proton", "Nucleus", "Neutron"], "answer": "Neutron"},
        {"question": "An atom that has lost an electron is called a:", "urdu_question": "ایک ایٹم جو ایک الیکٹران کھو چکا ہو، کیا کہلاتا ہے؟", "options": ["Anion", "Cation", "Isotope", "Molecule"], "answer": "Cation"},
        {"question": "How many protons does the isotope Deuterium have?", "urdu_question": "آئسوٹوپ ڈیوٹیریم میں کتنے پروٹان ہوتے ہیں؟", "options": ["0", "1", "2", "3"], "answer": "1"},
        {"question": "Bohr's model is applicable to which of the following?", "urdu_question": "بوہر کا ماڈل درج ذیل میں سے کس پر لاگو ہوتا ہے؟", "options": ["Hydrogen atom only", "Helium atom", "Multi-electron atoms", "All atoms"], "answer": "Hydrogen atom only"},
        {"question": "Which of these elements has a complete outermost shell?", "urdu_question": "ان میں سے کس عنصر کا سب سے بیرونی شیل مکمل ہے؟", "options": ["Sodium (Na)", "Chlorine (Cl)", "Neon (Ne)", "Magnesium (Mg)"], "answer": "Neon (Ne)"},
        {"question": "The sum of the number of protons and neutrons is represented by:", "urdu_question": "پروٹان اور نیوٹران کی تعداد کا مجموعہ کس سے ظاہر کیا جاتا ہے؟", "options": ["Z", "A", "n", "e"], "answer": "A"},
        {"question": "An atom of Chlorine (Z=17, A=35) has:", "urdu_question": "کلورین (Z=17, A=35) کے ایک ایٹم میں ہوتے ہیں:", "options": ["17 protons, 18 neutrons", "18 protons, 17 neutrons", "17 protons, 35 neutrons", "35 protons, 17 neutrons"], "answer": "17 protons, 18 neutrons"},
        {"question": "The 'd' subshell can accommodate a maximum of ______ electrons.", "urdu_question": "'d' سب شیل میں زیادہ سے زیادہ ______ الیکٹران سما سکتے ہیں۔", "options": ["2", "6", "10", "14"], "answer": "10"},
        {"question": "Which statement about the nucleus is true?", "urdu_question": "نیوکلیس کے بارے میں کون سا بیان درست ہے؟", "options": ["It is very large and light", "It is very small and dense", "It contains electrons and protons", "It has a negative charge"], "answer": "It is very small and dense"},
        {"question": "An atom becomes an ion by gaining or losing:", "urdu_question": "ایک ایٹم کیا حاصل کرکے یا کھو کر آئن بنتا ہے؟", "options": ["Protons", "Neutrons", "Electrons", "Nucleus"], "answer": "Electrons"},
        {"question": "The plum pudding model failed to explain:", "urdu_question": "پلم پڈنگ ماڈل کس کی وضاحت کرنے میں ناکام رہا؟", "options": ["The neutrality of the atom", "The results of the alpha-scattering experiment", "The presence of electrons", "The mass of the atom"], "answer": "The results of the alpha-scattering experiment"},
        {"question": "The energy of an electron in an orbit is:", "urdu_question": "ایک مدار میں الیکٹران کی توانائی ہوتی ہے:", "options": ["Always increasing", "Quantized", "Always zero", "Continuous"], "answer": "Quantized"},
        {"question": "The valency of an element depends upon the number of:", "urdu_question": "ایک عنصر کی ویلنسی کس کی تعداد پر منحصر ہوتی ہے؟", "options": ["Protons", "Neutrons", "Electrons in the outermost shell", "Total electrons"], "answer": "Electrons in the outermost shell"},
        {"question": "The subatomic particle with the least mass is the:", "urdu_question": "سب سے کم کمیت والا ذیلی ایٹمی ذرہ کون سا ہے؟", "options": ["Proton", "Neutron", "Electron", "Alpha particle"], "answer": "Electron"},
        {"question": "What is the atomic number of Oxygen?", "urdu_question": "آکسیجن کا ایٹمی نمبر کیا ہے؟", "options": ["6", "7", "8", "16"], "answer": "8"},
        {"question": "The identity of an element is determined by its number of:", "urdu_question": "ایک عنصر کی شناخت اس کے کس کی تعداد سے ہوتی ہے؟", "options": ["Electrons", "Neutrons", "Protons", "Valence electrons"], "answer": "Protons"},
        {"question": "What charge do cathode rays possess?", "urdu_question": "کیتھوڈ ریز پر کون سا چارج ہوتا ہے؟", "options": ["Positive", "Negative", "Neutral", "No charge"], "answer": "Negative"},
        {"question": "Which of the following is an isotope of carbon?", "urdu_question": "درج ذیل میں سے کون کاربن کا آئسوٹوپ ہے؟", "options": ["Oxygen-16", "Nitrogen-14", "Carbon-13", "Hydrogen-2"], "answer": "Carbon-13"},
        {"question": "How many electrons can the first energy level (K shell) hold?", "urdu_question": "پہلی توانائی کی سطح (K شیل) میں کتنے الیکٹران سما سکتے ہیں؟", "options": ["1", "2", "4", "8"], "answer": "2"},
        {"question": "An anion is formed when a neutral atom:", "urdu_question": "ایک اینائن کب بنتا ہے جب ایک نیوٹرل ایٹم:", "options": ["Loses an electron", "Gains an electron", "Loses a proton", "Gains a proton"], "answer": "Gains an electron"},
        {"question": "The electronic configuration of a Fluoride ion (F-, Z=9) is:", "urdu_question": "فلورائیڈ آئن (F-, Z=9) کی الیکٹرانک کنفیگریشن کیا ہے؟", "options": ["2, 7", "2, 8", "2, 6", "2, 5"], "answer": "2, 8"},
        {"question": "Who predicted the existence of the neutron in 1920?", "urdu_question": "1920 میں نیوٹران کے وجود کی پیشن گوئی کس نے کی؟", "options": ["Chadwick", "Rutherford", "Bohr", "Thomson"], "answer": "Rutherford"},
        {"question": "The 'f' subshell can hold a maximum of ______ electrons.", "urdu_question": "'f' سب شیل میں زیادہ سے زیادہ ______ الیکٹران سما سکتے ہیں۔", "options": ["6", "10", "14", "18"], "answer": "14"},
        {"question": "The deflection of a few alpha particles at large angles showed that the nucleus is:", "urdu_question": "چند الفا پارٹیکلز کا بڑے زاویوں پر انحراف یہ ظاہر کرتا ہے کہ نیوکلیس:", "options": ["Negatively charged and small", "Positively charged and dense", "Neutral and large", "Spread throughout the atom"], "answer": "Positively charged and dense"},
        {"question": "Which shell has the highest energy?", "urdu_question": "کس شیل کی توانائی سب سے زیادہ ہوتی ہے؟", "options": ["K shell", "L shell", "M shell", "N shell"], "answer": "N shell"},
        {"question": "How many valence electrons does an Aluminium atom (Al, Z=13) have?", "urdu_question": "ایلومینیم (Al, Z=13) کے ایٹم میں کتنے ویلنس الیکٹران ہوتے ہیں؟", "options": ["1", "2", "3", "13"], "answer": "3"},
        {"question": "The concept of shells was introduced by:", "urdu_question": "شیلز کا تصور کس نے متعارف کرایا؟", "options": ["Rutherford", "Thomson", "Bohr", "Schrodinger"], "answer": "Bohr"},
        {"question": "The charge to mass ratio (e/m) of an electron was determined by:", "urdu_question": "الیکٹران کا چارج ٹو ماس تناسب (e/m) کس نے معلوم کیا؟", "options": ["Goldstein", "Rutherford", "J.J. Thomson", "Chadwick"], "answer": "J.J. Thomson"},
        {"question": "Protium, the most common isotope of hydrogen, has how many neutrons?", "urdu_question": "پروٹیم، ہائیڈروجن کا سب سے عام آئسوٹوپ، میں کتنے نیوٹران ہوتے ہیں؟", "options": ["0", "1", "2", "3"], "answer": "0"},
        {"question": "The number of subshells in the 4th energy level (N shell) is:", "urdu_question": "چوتھی توانائی کی سطح (N شیل) میں سب شیلز کی تعداد کتنی ہے؟", "options": ["1", "2", "3", "4"], "answer": "4"},
        {"question": "Which of these is used to generate electricity in a nuclear power plant?", "urdu_question": "نیوکلیئر پاور پلانٹ میں بجلی پیدا کرنے کے لیے ان میں سے کیا استعمال ہوتا ہے؟", "options": ["Carbon-14", "Cobalt-60", "Uranium-235", "Iodine-131"], "answer": "Uranium-235"},
        {"question": "Rutherford's atomic model resembles a:", "urdu_question": "ردرفورڈ کا ایٹمی ماڈل کس سے مشابہت رکھتا ہے؟", "options": ["Plum pudding", "Solar system", "Billiard ball", "Wave"], "answer": "Solar system"},
        {"question": "The mass of an atom is measured in:", "urdu_question": "ایٹم کی کمیت کس میں ماپی جاتی ہے؟", "options": ["Grams", "Kilograms", "Atomic Mass Units (amu)", "Moles"], "answer": "Atomic Mass Units (amu)"},
        {"question": "How many electrons are in an L shell (n=2)?", "urdu_question": "L شیل (n=2) میں کتنے الیکٹران ہوتے ہیں؟", "options": ["2", "4", "6", "8"], "answer": "8"},
        {"question": "A cation has a:", "urdu_question": "ایک کیٹائن رکھتا ہے:", "options": ["Positive charge", "Negative charge", "No charge", "Variable charge"], "answer": "Positive charge"},
        {"question": "How many protons are in a Helium nucleus?", "urdu_question": "ہیلیم کے نیوکلیس میں کتنے پروٹان ہوتے ہیں؟", "options": ["1", "2", "3", "4"], "answer": "2"},
        {"question": "The most stable atoms have how many electrons in their outermost shell?", "urdu_question": "سب سے مستحکم ایٹموں کے سب سے بیرونی شیل میں کتنے الیکٹران ہوتے ہیں؟", "options": ["2", "4", "6", "8"], "answer": "8"},
        {"question": "Who is credited with the first modern atomic theory?", "urdu_question": "پہلی جدید ایٹمی تھیوری کا سہرا کس کو جاتا ہے؟", "options": ["Democritus", "John Dalton", "J.J. Thomson", "Niels Bohr"], "answer": "John Dalton"},
        {"question": "The 'p' subshell has how many orbitals?", "urdu_question": "'p' سب شیل میں کتنے آربیٹلز ہوتے ہیں؟", "options": ["1", "3", "5", "7"], "answer": "3"},
        {"question": "Which particle is responsible for chemical bonding?", "urdu_question": "کیمیائی بانڈنگ کے لیے کون سا ذرہ ذمہ دار ہے؟", "options": ["Proton", "Neutron", "Electron", "Nucleus"], "answer": "Electron"},
        {"question": "The atomic number of an element is 20. Its electronic configuration is:", "urdu_question": "ایک عنصر کا ایٹمی نمبر 20 ہے۔ اس کی الیکٹرانک کنفیگریشن کیا ہے؟", "options": ["2, 8, 10", "2, 8, 8, 2", "2, 10, 8", "2, 8, 6, 4"], "answer": "2, 8, 8, 2"},
        {"question": "Which of these is a noble gas?", "urdu_question": "ان میں سے کون سی ایک نوبل گیس ہے؟", "options": ["Oxygen", "Nitrogen", "Helium", "Hydrogen"], "answer": "Helium"},
        {"question": "The nucleus is held together by the:", "urdu_question": "نیوکلیس کس کے ذریعے جڑا رہتا ہے؟", "options": ["Gravitational force", "Strong nuclear force", "Magnetic force", "Electrostatic force"], "answer": "Strong nuclear force"}
    ];
    
    // --- State and DOM Elements ---
    let phoneRecords = JSON.parse(localStorage.getItem('phoneRecords')) || [];
    let questions = [];
    let current_question_index = 0;
    let score = 0;
    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let userName = '';
    let userDetail = '';
    let userPhone = '';
    let timerId = null;

    const allScreens = document.querySelectorAll('.screen');
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultsScreen = document.getElementById('results-screen');
    
    const nameEntry = document.getElementById('name-entry');
    const detailEntry = document.getElementById('detail-entry');
    const phoneEntry = document.getElementById('phone-entry');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    
    const welcomeText = document.querySelector('.welcome-text');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const feedbackLabel = document.getElementById('feedback-label');
    const answerInput = document.getElementById('answer-input');

    const resultsSummary = document.getElementById('results-summary');
    const playAgainBtn = document.getElementById('play-again-btn');
    const mainMenuBtn = document.getElementById('main-menu-btn');
    
    const recordModal = document.getElementById('record-modal');
    const viewRecordBtn = document.getElementById('view-record-btn');
    const closeBtn = recordModal.querySelector('.close-button');
    const recordDetails = document.getElementById('record-details');
    const printRecordBtn = document.getElementById('print-record-btn');
    
    const sidebarUnlockView = document.getElementById('sidebar-unlock-view');
    const sidebarContentView = document.getElementById('sidebar-content-view');
    const unlockRecordsBtn = document.getElementById('unlock-records-btn');
    const adminPasswordInput = document.getElementById('admin-password');
    const backToMenuBtn = document.getElementById('back-to-menu-btn');

    // --- Core Functions ---
    
    function shuffleArray(array) {
        return [...array].sort(() => Math.random() - 0.5);
    }

    function showScreen(screen) {
        allScreens.forEach(s => s.classList.remove('active'));
        screen.classList.add('active');
    }
    
    // Yahan check hota hai ke form sahi bhara gaya hai ya nahi
    function validateForm() {
        // Naam khali nahi hona chahiye
        const isNameValid = nameEntry.value.trim() !== '';
        // Class/Roll No khali nahi hona chahiye
        const isDetailValid = detailEntry.value.trim() !== '';
        // Phone number poore 11 hindoosn ka hona chahiye
        const isPhoneValid = /^\d{11}$/.test(phoneEntry.value.trim());
        
        // Agar teeno theek hain to button clickable hoga, warna nahi
        startQuizBtn.disabled = !(isNameValid && isDetailValid && isPhoneValid);
    }

    function startQuiz() {
        userName = nameEntry.value.trim();
        userDetail = detailEntry.value.trim();
        userPhone = phoneEntry.value.trim(); 

        const record = { name: userName, phone: userPhone, date: new Date().toLocaleDateString() };
        phoneRecords.push(record);
        localStorage.setItem('phoneRecords', JSON.stringify(phoneRecords));
        if (!sidebarContentView.classList.contains('hidden')) {
            loadRecordsToSidebar();
        }
        
        current_question_index = 0;
        score = 0;
        correctAnswers = 0;
        incorrectAnswers = 0;
        questions = shuffleArray(questions_data);
        
        welcomeText.textContent = `Welcome, ${userName}!`;
        scoreLabel.textContent = `Score: ${score}`;
        
        // Chapter 2 ke titles set kiye ja rahe hain
        document.querySelector('.subtitle').textContent = 'Chapter 2: Structure of Atoms';
        document.querySelector('.quiz-title').textContent = 'Chapter 2 Quiz';
        
        showScreen(quizScreen);
        displayQuestion();
    }

    function displayQuestion() {
        clearTimeout(timerId);
        feedbackLabel.innerHTML = "";
        optionsContainer.innerHTML = "";
        answerInput.value = "";
        answerInput.disabled = false;
        answerInput.focus();

        if (current_question_index < questions.length) {
            const q_data = questions[current_question_index];
            progressLabel.textContent = `Question: ${current_question_index + 1} / ${questions.length}`;
            questionEng.textContent = q_data.question;
            questionUrdu.textContent = q_data.urdu_question;

            q_data.options.forEach(option => {
                const div = document.createElement('div');
                div.className = 'option-display';
                div.textContent = option;
                optionsContainer.appendChild(div);
            });
            
            answerInput.dataset.correct = q_data.answer;
        } else {
            showResults();
        }
    }

    function checkAnswer() {
        const userAnswer = answerInput.value.trim();
        const correctAnswer = answerInput.dataset.correct;
        
        if (answerInput.disabled) return;

        answerInput.disabled = true;

        if (userAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
            score++;
            correctAnswers++;
            feedbackLabel.innerHTML = `<span style="color: var(--correct-color);">Correct! (درست)</span>`;
        } else {
            incorrectAnswers++;
            feedbackLabel.innerHTML = `<span style="color: var(--wrong-color);">Wrong! (غلط)</span><br><span style="color: var(--primary-text);">Correct was: ${correctAnswer}</span>`;
        }
        
        document.querySelectorAll('.option-display').forEach(opt => {
            if (opt.textContent.toLowerCase() === correctAnswer.toLowerCase()) {
                opt.classList.add('correct');
            } else if (opt.textContent.toLowerCase() === userAnswer.toLowerCase()) {
                opt.classList.add('wrong');
            }
        });

        scoreLabel.textContent = `Score: ${score}`;
        timerId = setTimeout(nextQuestion, 2500);
    }
    
    function nextQuestion() {
        current_question_index++;
        displayQuestion();
    }

    function showResults() {
        const percentage = questions.length > 0 ? (score / questions.length) * 100 : 0;
        resultsSummary.innerHTML = `
            You answered ${score} out of ${questions.length} questions correctly.<br>
            <span class="urdu">آپ نے ${questions.length} میں سے ${score} سوالات کے صحیح جواب دیے۔</span><br>
            <strong>Final Score: ${percentage.toFixed(2)}%</strong>
        `;
        showScreen(resultsScreen);
    }

    function showLoginScreen() {
        nameEntry.value = "";
        detailEntry.value = "";
        phoneEntry.value = "";
        startQuizBtn.disabled = true;
        document.querySelector('.subtitle').textContent = 'Chapter 2: Structure of Atoms';
        showScreen(loginScreen);
    }

    function showPlayerRecordModal() {
        const totalAttempted = current_question_index;
        const percentage = totalAttempted > 0 ? (score / totalAttempted) * 100 : 0;
        
        recordDetails.innerHTML = `
            <p><strong>Name (نام):</strong> ${userName}</p>
            <p><strong>Class/Roll No (کلاس/رول نمبر):</strong> ${userDetail}</p>
            <p><strong>Phone No (فون نمبر):</strong> ${userPhone}</p>
            <p><strong>Attempted (حل شدہ سوالات):</strong> ${totalAttempted}</p>
            <p class="correct"><strong>Correct (درست جوابات):</strong> ${correctAnswers}</p>
            <p class="wrong"><strong>Incorrect (غلط جوابات):</strong> ${incorrectAnswers}</p>
            <p><strong>Score (اسکور):</strong> ${score}</p>
            <p class="percentage"><strong>Percentage (فیصد):</strong> ${percentage.toFixed(2)}%</p>
        `;
        recordModal.style.display = "flex";
    }

    function printRecord() {
        const recordText = `Name: ${userName}\nClass/Roll No: ${userDetail}\nPhone No: ${userPhone}\n${recordDetails.innerText}`;
        const blob = new Blob([`Shaheen School & Coaching Center\n--- Player Quiz Record ---\nChapter 2: Structure of Atoms\n\n${recordText}`], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${userName}_ch2_quiz_record.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
    }

    function loadRecordsToSidebar() {
        sidebarContentView.innerHTML = '';
        if (phoneRecords.length === 0) {
            sidebarContentView.innerHTML = "<p>No records yet.</p>";
        } else {
            [...phoneRecords].reverse().forEach((record, index) => {
                const originalIndex = phoneRecords.length - 1 - index;
                const item = document.createElement('div');
                item.className = 'sidebar-record';
                
                const recordText = document.createElement('span');
                recordText.textContent = `${record.name} - ${record.phone}`;

                const deleteBtn = document.createElement('span');
                deleteBtn.className = 'delete-record-btn';
                deleteBtn.innerHTML = '&times;';
                deleteBtn.dataset.index = originalIndex;

                item.appendChild(recordText);
                item.appendChild(deleteBtn);
                sidebarContentView.appendChild(item);
            });
        }
    }
    
    // --- Event Listeners ---
    nameEntry.addEventListener('input', validateForm);
    detailEntry.addEventListener('input', validateForm);
    phoneEntry.addEventListener('input', validateForm);
    
    startQuizBtn.addEventListener('click', startQuiz);
    playAgainBtn.addEventListener('click', startQuiz);
    mainMenuBtn.addEventListener('click', showLoginScreen);
    
    viewRecordBtn.addEventListener('click', showPlayerRecordModal);
    closeBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);
    
    backToMenuBtn.addEventListener('click', showLoginScreen);
    
    answerInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            checkAnswer();
        }
    });

    sidebarContentView.addEventListener('click', (event) => {
        if (event.target.classList.contains('delete-record-btn')) {
            const recordIndex = parseInt(event.target.dataset.index, 10);
            if (confirm('Are you sure you want to delete this record?')) {
                phoneRecords.splice(recordIndex, 1);
                localStorage.setItem('phoneRecords', JSON.stringify(phoneRecords));
                loadRecordsToSidebar();
            }
        }
    });

    unlockRecordsBtn.addEventListener('click', () => {
        if (adminPasswordInput.value === '521') {
            sidebarUnlockView.classList.add('hidden');
            sidebarContentView.classList.remove('hidden');
            loadRecordsToSidebar();
            sessionStorage.setItem('adminUnlocked', 'true');
        } else {
            alert('Incorrect Password!');
            adminPasswordInput.value = '';
        }
    });

    window.addEventListener('click', (event) => {
        if (event.target == recordModal) {
            recordModal.style.display = 'none';
        }
    });

    // Initial load for sidebar
    if (sessionStorage.getItem('adminUnlocked') === 'true') {
        sidebarUnlockView.classList.add('hidden');
        sidebarContentView.classList.remove('hidden');
        loadRecordsToSidebar();
    }
});