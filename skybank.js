// Each teaching block has a recall prompt, a model answer and eight independent questions.
// Source rows put the answer first. Stored questions use a reproducible permutation.
const skyTopics=[]
function topic(subject,title,prompt,model,lines){
 const id=skyTopics.length
 const cards=lines.trim().split('\n').map((line,n)=>{
  const [q,ans,b,c,d,why]=line.split('|'),opts=[ans,b,c,d]
  const correct=[2,0,3,1,0,2,1,3][(n+id*3)%8]
  ;[opts[0],opts[correct]]=[opts[correct],opts[0]]
  return [subject,q,...opts,correct+1,why]
 })
 skyTopics.push({subject,title,prompt,model,cards})
}
topic('화학','결합과 자발성','Does a negative ΔG mean a reaction is fast?','No. At constant temperature and pressure, ΔG predicts the thermodynamically favored direction. The activation barrier influences the rate.',`
Which expression gives the Gibbs energy change at constant temperature?|ΔH − TΔS|ΔH + TΔS|ΔS − TΔH|TΔH − ΔS|절대 온도 T와 단위를 맞춘 엔트로피 변화량을 곱해 ΔH에서 빼요.
A process has ΔH = −40 kJ/mol and ΔS = −100 J/(mol·K). What is ΔG at 300 K?|−10 kJ/mol|−70 kJ/mol|+10 kJ/mol|+260 kJ/mol|−100 J는 −0.100 kJ예요. −40 − 300 × (−0.100) = −10이에요.
At what temperature is ΔG zero if ΔH = 24 kJ/mol and ΔS = 80 J/(mol·K)? Assume both remain constant.|300 K|3 K|0.3 K|1920 K|ΔG = 0일 때 T = ΔH/ΔS예요. 24000/80 = 300 K예요.
At fixed temperature and pressure, a reaction has ΔG < 0 but is extremely slow. What best explains this?|A high activation barrier|A positive ΔG|A lack of products at equilibrium|An impossible energy balance|반응 속도와 자발성을 구분하세요. 높은 활성화 장벽은 열역학적으로 유리한 반응도 느리게 만들어요.
What happens to potential energy as separated gaseous Na⁺ and Cl⁻ ions approach their equilibrium distance from far apart?|It decreases.|It increases continuously.|It stays constant.|It becomes equal to the mass of the ions.|반대 전하가 끌어당겨 퍼텐셜 에너지가 낮아져요. 평형 거리보다 더 가까워지면 반발이 커져요.
Which step releases energy in forming crystalline NaCl from separated gaseous ions?|Formation of the ionic lattice|Ionization of gaseous sodium|Dissociation of Cl₂|Sublimation of sodium metal|격자 형성은 발열이에요. 격자를 기체 이온으로 분리하는 과정은 반대로 흡열이에요.
Which combination favors spontaneity at all positive temperatures, assuming constant ΔH and ΔS?|ΔH < 0 and ΔS > 0|ΔH > 0 and ΔS < 0|ΔH > 0 and ΔS = 0|ΔH = 0 and ΔS < 0|ΔH가 음수이고 −TΔS도 음수이면 ΔG는 항상 음수예요.
A catalyst is added to a reversible reaction at a fixed temperature. What changes?|The activation barriers for both directions|The equilibrium constant|The standard Gibbs energy change|The enthalpy difference between reactants and products|촉매는 순반응과 역반응의 장벽을 모두 낮춰요. 평형 위치는 유지돼요.
`)
topic('화학','전자와 주기율','Why does atomic radius generally decrease across a period?','The effective nuclear charge increases while electrons enter the same principal shell.',`
What is the ground-state electron configuration of Cu?|[Ar] 3d¹⁰ 4s¹|[Ar] 3d⁹ 4s²|[Ar] 3d¹⁰ 4s²|[Ar] 3d⁸ 4s¹|Cu는 원자번호 29로 3d가 채워지고 4s에 하나가 남아요.
Which configuration describes Au in its ground state?|[Xe] 4f¹⁴ 5d¹⁰ 6s¹|[Xe] 4f¹⁴ 5d⁹ 6s²|[Xe] 4f¹⁴ 5d¹⁰ 6s²|[Xe] 4f¹³ 5d¹⁰ 6s²|금은 은과 같은 11족이며 바닥상태에서 5d¹⁰ 6s¹이에요.
How many unpaired electrons are in an isolated oxygen atom in its ground state?|2|0|1|4|2p⁴는 세 칸을 먼저 한 개씩 채운 후 하나가 짝을 이루므로 홀전자는 두 개예요.
Which set of quantum numbers (n, l, mₗ) is allowed?|(3, 2, −2)|(2, 2, 0)|(3, 1, 2)|(1, 0, 1)|l은 0부터 n−1까지이고 mₗ은 −l부터 +l까지예요.
How many orbitals are in a 4d subshell?|5|4|7|10|d는 l=2이므로 mₗ이 −2에서 +2까지 다섯 값이에요. 전자는 최대 10개예요.
Which ion has the smallest radius among these isoelectronic ions?|Al³⁺|Mg²⁺|F⁻|Na⁺|전자 수가 같을 때 양성자가 많을수록 전자를 더 강하게 끌어당겨요.
A large jump occurs between the third and fourth ionization energies of a main-group element. Which group is most likely?|13|2|15|16|원자가 전자 3개를 떼고 나면 안쪽 전자를 떼야 하므로 13족이 적합해요.
Why is the first ionization energy of O lower than that of N?|O has a pair of electrons in one 2p orbital.|O has a smaller nuclear charge.|N has a filled 2p subshell.|O loses a 3s electron.|O의 2p 오비탈 중 하나에 전자가 짝지어 있어 반발이 생겨요. N은 반쯤 채워진 2p³예요.
`)
topic('화학','이온과 명명법','How do you determine the Roman numeral in iron(III) sulfate?','Three sulfate ions have a total charge of −6. Two iron ions must each have a charge of +3.',`
What is the correct formula for iron(III) sulfate?|Fe₂(SO₄)₃|FeSO₄|Fe₃(SO₄)₂|Fe₂SO₄|Fe³⁺ 2개와 SO₄²⁻ 3개의 총전하가 0이에요.
What is the name of HClO₂ in water?|Chlorous acid|Chloric acid|Hypochlorous acid|Perchloric acid|Chlorite의 -ite가 산에서는 -ous로 바뀌어요.
Which anion is permanganate?|MnO₄⁻|MnO₄²⁻|MnO₃²⁻|Mn²⁺|MnO₄⁻는 permanganate이고 MnO₄²⁻는 manganate예요.
What is the formula for mercury(I) chloride?|Hg₂Cl₂|HgCl₂|Hg₂Cl|HgCl₄|수은(I)은 Hg₂²⁺ 단위로 존재하므로 염화 이온이 2개 필요해요.
How many neutrons are in a chlorine-37 ion with a charge of −1? Atomic number = 17.|20|17|18|19|중성자 수는 37−17이에요. 이온이 되면서 변하는 것은 전자 수예요.
Which sample contains both covalent and ionic bonds?|NH₄Cl|Cl₂|CH₄|O₂|NH₄⁺ 내부의 N-H는 공유 결합이고 이온 사이에는 정전기적 인력이 작용해요.
Which is the empirical formula of C₆H₁₂O₆?|CH₂O|C₆H₁₂O₆|C₂H₄O₂|CHO|세 아래 첨자를 최대공약수 6으로 나누세요.
What is the formula for sodium hydrogen carbonate?|NaHCO₃|Na₂CO₃|NaHSO₃|NaOH|HCO₃⁻ 하나와 Na⁺ 하나가 결합해요. 탄산나트륨은 Na₂CO₃예요.
`)
topic('화학','유기 반응','How do the oxidation products of primary and secondary alcohols differ?','A primary alcohol can form an aldehyde and then a carboxylic acid. A secondary alcohol forms a ketone.',`
What is the main product of mild oxidation of propan-2-ol?|Propanone|Propanal|Propanoic acid|Propene|2차 알코올의 OH가 붙은 탄소가 산화되어 케톤이 돼요.
Which compound is a tertiary alcohol?|2-Methylpropan-2-ol|Butan-2-ol|2-Methylpropan-1-ol|Butan-1-ol|OH가 붙은 탄소에 다른 탄소 3개가 직접 연결돼 있어요.
Which product forms when ethanol and ethanoic acid undergo Fischer esterification?|Ethyl ethanoate|Methyl propanoate|Ethyl methanoate|Ethanamide|알코올에서 ethyl, 산에서 ethanoate 부분이 와요.
Which products form in the complete saponification of a triglyceride with NaOH?|Glycerol and sodium salts of fatty acids|Glycerol and three aldehydes|Glucose and fatty acids|Glycerol and amino acids|에스터 결합 세 개가 가수분해되어 글리세롤과 지방산 염이 생겨요.
What is the major product of adding HBr to propene in the absence of peroxides?|2-Bromopropane|1-Bromopropane|1,2-Dibromopropane|Propan-1-ol|일반적인 친전자성 첨가에서는 더 안정한 2차 탄소 양이온을 거쳐요.
Which pair consists of functional group isomers?|Ethanol and dimethyl ether|Ethane and ethene|Propanone and propan-2-ol|Butane and 2-methylpropane|둘 다 C₂H₆O이지만 알코올과 에터로 작용기가 달라요.
What is the hybridization of each carbon in ethyne?|sp|sp²|sp³|sp³d|각 탄소 주위에 전자 영역이 두 개라 선형 구조를 이뤄요.
Which is a secondary amine?|(CH₃)₂NH|CH₃NH₂|(CH₃)₃N|CH₃CONH₂|질소에 탄소기가 두 개 연결돼요. 마지막 물질은 아마이드예요.
`)
topic('생물','세포호흡','Why does a proton leak reduce ATP production?','Protons return to the matrix without passing through ATP synthase. The proton gradient decreases and more energy is released as heat.',`
What is formed directly when hexokinase transfers a phosphate to glucose?|Glucose 6-phosphate|Fructose 1,6-bisphosphate|Pyruvate|Glycerol|포도당의 6번 탄소에 인산기가 붙고 ATP는 ADP가 돼요.
How many molecules of G3P enter the payoff phase per glucose molecule?|2|1|3|6|6탄당이 3탄당 두 분자로 나뉘고 DHAP도 G3P로 전환돼요.
How many ATP molecules are formed in the payoff phase of glycolysis per glucose, before subtracting the investment?|4|2|6|8|G3P 한 분자당 2개씩 총 4개를 만들고 앞서 쓴 2개를 빼면 순생산량은 2개예요.
Where do protons accumulate during electron transport in mitochondria?|Intermembrane space|Matrix|Nucleolus|Cytosol only|복합체 I, III, IV가 H⁺를 기질에서 막사이공간으로 펌프질해요.
Why do electrons entering through complex II generally yield less ATP than electrons entering through complex I?|They bypass a proton-pumping step.|They never reach oxygen.|They cross the outer membrane instead.|They prevent the formation of water.|복합체 II는 양성자를 펌프질하지 않기 때문에 I을 지나는 경우보다 적은 양성자가 이동해요.
A proton leak increases across the inner mitochondrial membrane. What is the most direct result?|A smaller proton gradient|A larger proton gradient|More ATP per oxygen molecule|A complete stop to glycolysis|양성자가 ATP 합성효소를 우회해서 돌아가므로 기울기가 약해져요.
How many CO₂ molecules are released when two pyruvate molecules are converted into two acetyl-CoA molecules?|2|0|4|6|피루브산 한 분자당 탄소가 하나씩 CO₂로 빠져요.
What is regenerated when pyruvate is reduced to lactate?|NAD⁺|FADH₂|Acetyl-CoA|Oxygen|NADH가 산화되어 NAD⁺를 공급하므로 해당과정을 계속할 수 있어요.
`)
topic('생물','막과 세포소기관','Trace the route of a secreted protein.','A ribosome on the rough ER synthesizes the protein. Vesicles transport it to the Golgi apparatus and then to the plasma membrane for exocytosis.',`
Which structure is directly involved in the synthesis of secretory proteins?|Ribosomes bound to rough ER|Smooth ER without ribosomes|Centrioles|Lysosomal hydrolases|분비 단백질은 거친면 소포체에 결합한 리보솜에서 합성돼요.
Which organelle is especially abundant in liver cells involved in drug detoxification?|Smooth endoplasmic reticulum|Nucleolus|Central vacuole|Cell wall|간세포의 활면 소포체에는 약물 대사 효소가 발달해 있어요.
Which side of the Golgi apparatus normally receives vesicles from the ER?|Cis face|Trans face|Nuclear surface|Cristae|cis 쪽으로 받아 가공하고 trans 쪽에서 분류해 내보내요.
Which structure is made mainly of tubulin?|Mitotic spindle fibers|Actin filaments|Nuclear lamina|Collagen fibrils|방추사는 튜불린으로 된 미세소관으로 구성돼요.
A cell doubles its radius while keeping its spherical shape. What happens to its surface-area-to-volume ratio?|It is halved.|It doubles.|It quadruples.|It stays constant.|구의 표면적과 부피의 비는 3/r이에요.
Which substance crosses a pure phospholipid bilayer most readily by simple diffusion?|O₂|Na⁺|Glucose|A large protein|작은 비극성 분자는 지질 이중층의 소수성 내부를 쉽게 통과해요.
An animal cell is placed in a solution with a higher concentration of nonpenetrating solutes than its cytosol. What happens?|It loses water and shrinks.|It gains water and bursts.|Water cannot move.|The cell wall expands.|고장액에서는 물이 세포 밖으로 순이동해요.
Which observation supports the endosymbiotic origin of mitochondria?|They have their own DNA and bacterial-type ribosomes.|They contain nuclear pores.|They are part of the Golgi apparatus.|They have a cellulose wall.|독자적인 DNA와 세균형 리보솜은 세균에서 유래했다는 근거예요.
`)
topic('생물','분열과 유전','What is the difference between a chromosome and a chromatid after S phase?','After replication, one duplicated chromosome consists of two sister chromatids joined at the centromeric region.',`
A diploid cell has 2n = 8. How many chromosomes are present at metaphase of mitosis?|8|4|16|32|복제 뒤에도 자매 염색분체가 분리되기 전까지 염색체 수는 8개예요.
How many chromatids are present at metaphase I if 2n = 8?|16|4|8|32|복제된 염색체 8개가 각 2개의 염색분체로 구성돼요.
How many bivalents form in prophase I in a cell with 2n = 12?|6|12|24|3|상동 염색체가 둘씩 한 쌍을 이뤄 6개예요.
In a cell with 2n = 10, how many chromosomes does each cell have immediately after meiosis I and cytokinesis?|5|10|20|2|상동 염색체 쌍이 분리되어 염색체 수가 절반이 돼요.
Which event occurs in anaphase II but normally not in anaphase I?|Separation of sister chromatids|Synapsis|Separation of homologous chromosomes|DNA replication|자매 염색분체의 분리는 감수 2분열 후기와 유사분열 후기에 일어나요.
How many chromosome combinations are possible from independent assortment alone if n = 3?|8|3|6|9|상동 염색체 쌍마다 두 선택이 있으므로 2³이에요.
For Aa × Aa with complete dominance, what is the probability of the recessive phenotype?|1/4|1/2|3/4|1|aa만 열성 표현형이므로 1/2 × 1/2이에요.
In a testcross of Aa with aa, what fraction of offspring are expected to be heterozygous?|1/2|1/4|3/4|0|Aa 부모가 A를 줄 확률이 1/2이고 다른 부모는 a만 줘요.
`)
topic('생물','면역과 방어','How do helper and cytotoxic T cells recognize antigens?','Helper T cells typically recognize peptides on MHC II, while cytotoxic T cells recognize peptides on MHC I.',`
Which cells typically release histamine during an immediate local allergic response?|Mast cells|Red blood cells|Plasma cells|Cytotoxic T cells|비만세포의 히스타민은 혈관 확장과 투과성 증가에 관여해요.
Why does local swelling occur in acute inflammation?|Increased vascular permeability allows fluid to enter tissues.|All blood vessels close permanently.|Erythrocytes produce antibodies.|The tissue stops receiving water.|혈관 밖 조직에 체액이 축적되면서 부종이 생겨요.
Which cells commonly arrive early and engulf bacteria during acute inflammation?|Neutrophils|Platelets|Plasma cells|Memory B cells|호중구는 선천면역의 대표적인 식세포예요.
A target cell has reduced expression of MHC class I. Which innate immune cell can respond to this change?|Natural killer cell|Helper T cell|Plasma cell|Memory B cell|NK 세포는 MHC I에 의한 억제 신호 감소를 감지할 수 있어요.
Which molecule usually presents peptides from extracellular proteins to CD4⁺ T cells?|MHC class II|MHC class I|Perforin|Histamine|전문 항원제시세포는 외부에서 받아들인 단백질 조각을 주로 MHC II에 제시해요.
What is the main function of a plasma cell?|Secretion of antibodies|Formation of platelet plugs|Transport of oxygen|Release of digestive bile|형질세포는 분화한 B세포로 항체를 분비해요.
Which complement structure forms pores in a target membrane?|Membrane attack complex|Antigen receptor|Spindle apparatus|Tight junction|보체의 최종 단계에서 막공격복합체가 표적 막에 구멍을 만들어요.
Why is a secondary antibody response often faster than a primary response?|Antigen-specific memory cells are already present.|All innate barriers disappear.|Antigens become antibodies.|MHC molecules no longer function.|첫 면역반응에서 만들어진 기억세포가 같은 항원에 빠르게 반응해요.
`)
topic('영어','동사와 수동태','How does the causative verb make change in the passive voice?','The active form uses a bare infinitive. The passive form uses a to-infinitive, as in They were made to wait.',`
The speaker ___ the problem during the lecture.|mentioned|mentioned about|referred|discussed about|mention은 타동사라 목적어 앞에 about을 붙이지 않아요.
The students were made ___ the report.|to rewrite|rewrite|rewritten|to rewriting|사역동사 make의 수동태에는 to부정사를 써요.
The committee ___ five members.|consists of|is consisted of|consists|is consisting from|consist of는 수동태로 쓰지 않아요.
The assistant informed me ___ the change in schedule.|of|to|for|with|inform A of B를 기억하세요.
The delay resulted ___ a shortage of staff.|from|to|by|at|원인이 뒤에 오면 result from, 결과는 result in이에요.
They replaced the old lens ___ a new one.|with|for|of|into|replace A with B는 A를 B로 교체한다는 뜻이에요.
Our success depends ___ how carefully we plan.|on|with|at|by|depend on 뒤에 의문사절도 올 수 있어요.
The scientist explained the results ___ the audience.|to|with|from|by|explain B to A 구조예요.
`)
topic('영어','수일치와 대명사','Why is each of the students followed by a singular verb?','The head of the subject is each. The plural noun belongs to the prepositional phrase.',`
Each of the samples ___ a different color.|has|have|are|having|주어의 핵심은 단수 each예요.
There ___ very little traffic on the road yesterday.|was|were|have been|are|traffic은 불가산이고 yesterday에 맞는 과거 단수형이 필요해요.
The number of applicants ___ increased since March.|has|have|are|were|the number는 수 자체가 주어이므로 단수예요.
A number of students ___ absent yesterday.|were|was|has been|is|a number of는 여러 명을 뜻하므로 복수예요.
Neither of the two proposals ___ acceptable to the committee at present. Choose the formal singular form.|is|are|were|have been|격식 있는 단수 일치 문제에서는 neither of 뒤에 단수 동사를 써요.
The equipment in both laboratories ___ checked every morning.|is|are|have|were being|equipment는 불가산이에요. laboratories는 전치사구 안에 있어요.
The young ___ often more comfortable with new technology.|are|is|has|was|the young은 젊은 사람들 전체를 가리키는 복수 표현이에요.
Only one of these two keys works, but I do not know ___ one it is.|which|whose|where|when|한정된 선택지 중 하나를 물을 때 which one을 써요.
`)
topic('영어','동명사와 부정사','How do used to do and be used to doing differ?','Used to do describes a past habit or state. Be used to doing means to be accustomed to an activity.',`
The team agreed ___ the trial until Monday.|to postpone|postponing|postpone|to postponing|agree to do를 써요.
She denied ___ the window.|breaking|to break|break|to breaking|deny는 동명사를 목적어로 받아요.
We look forward to ___ you in Budapest.|meeting|meet|met|be meeting|look forward to의 to는 전치사예요.
He used to ___ a small restaurant before he changed careers.|run|running|ran|runs|과거의 습관이나 상태를 나타내는 used to 뒤에는 동사원형이 와요.
This instrument is used ___ the pH of a solution.|to measure|measure|measured|to measuring|사용 목적을 나타내므로 be used to + 동사원형이에요.
She is committed to ___ her pronunciation.|improving|improve|improved|have improved|be committed to의 to는 전치사예요.
Please remember ___ the door when you leave tomorrow.|to lock|locking|locked|to locking|앞으로 할 일을 기억할 때 remember to do를 써요.
He stopped ___ his shoelace and then continued running.|to tie|tie|tied|to tying|하던 일을 멈추고 다른 일을 하기 위해서는 stop to do예요.
`)
topic('영어','시제와 가정법','What form expresses an unreal past condition and its past result?','Use if plus the past perfect, followed by would have and a past participle.',`
By the time I arrived yesterday, the train ___ already left.|had|has|would|is|과거의 도착 시점보다 앞선 일이므로 과거완료예요.
I ___ her twice last week.|met|have met|had been meeting|meet|끝난 과거 시점 last week에는 단순과거를 써요.
She promised yesterday that she ___ call me the next day.|would|will have|had|is|과거 시점에서 본 미래를 would로 표현해요.
If I had known about the lecture, I ___ attended it yesterday.|would have|would|will have|had|과거 사실에 반대되는 가정의 결과절은 would have p.p.예요.
If I ___ you, I would check the units again.|were|am|have been|will be|현재의 가정법에서 If I were you를 써요.
By next June, I ___ completed the course.|will have|would|had|am|미래 기준 시점까지의 완료는 will have p.p.예요.
When I called her, she ___ dinner and could not answer.|was cooking|has cooked|will cook|cooks|전화한 과거 시점에 진행 중이던 동작이에요.
He was exhausted because he ___ for six hours without a break before the exam started.|had been studying|has been studying|will study|studies|더 이른 시점부터 과거 기준점까지 이어진 동작을 과거완료진행으로 표현해요.
`)
