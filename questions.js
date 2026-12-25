window.QUESTIONS = (window.QUESTIONS || []).concat([
/* ---------------- Units & Dimensions ---------------- */
{id:'units-1', ch:'units', type:'mcq', lvl:'easy',
 q:'Surface tension ka dimensional formula kya hai?',
 o:['[M L T<sup>-2</sup>]','[M T<sup>-2</sup>]','[M L<sup>-1</sup> T<sup>-2</sup>]','[M L<sup>2</sup> T<sup>-2</sup>]'], a:1,
 sol:'Surface tension = force / length = [M L T<sup>-2</sup>] / [L] = [M T<sup>-2</sup>]. (Surface energy per area bhi yahi deta hai: energy/area = M L<sup>2</sup>T<sup>-2</sup> / L<sup>2</sup>.)'},

{id:'units-2', ch:'units', type:'mcq', lvl:'medium',
 q:'Agar force (F), velocity (v) aur time (T) ko fundamental quantities maan lein, to mass ka dimensional formula kya hoga?',
 o:['[F T v<sup>-1</sup>]','[F T v]','[F T<sup>-1</sup> v]','[F v<sup>-1</sup> T<sup>-1</sup>]'], a:0,
 sol:'F = m a = m (v/T) &rArr; m = F T / v. Isliye mass ka formula [F T v<sup>-1</sup>].'},

{id:'units-3', ch:'units', type:'mcq', lvl:'easy',
 q:'Planck constant ke dimensions kis quantity ke dimensions ke barabar hain?',
 o:['Energy','Power','Angular momentum','Pressure'], a:2,
 sol:'h ki unit J&middot;s = [M L<sup>2</sup> T<sup>-1</sup>]. Angular momentum L = m v r = [M L<sup>2</sup> T<sup>-1</sup>]. Dono same.'},

{id:'units-4', ch:'units', type:'mcq', lvl:'medium',
 q:'Ek quantity P = a<sup>3</sup>b<sup>2</sup> / (c&radic;d). a, b, c, d ke measurement me errors 1%, 2%, 3%, 4% hain. P me maximum percentage error kitna hoga?',
 o:['10%','12%','14%','6%'], a:1,
 sol:'Errors add hote hain powers ke saath: 3(1) + 2(2) + 1(3) + (1/2)(4) = 3 + 4 + 3 + 2 = 12%.'},

{id:'units-5', ch:'units', type:'mcq', lvl:'easy',
 q:'Coefficient of viscosity ka dimensional formula kya hai?',
 o:['[M L<sup>-1</sup> T<sup>-1</sup>]','[M L T<sup>-1</sup>]','[M L<sup>-1</sup> T<sup>-2</sup>]','[M L<sup>2</sup> T<sup>-1</sup>]'], a:0,
 sol:'F = &eta;A(dv/dx) &rArr; &eta; = F/(A &middot; velocity gradient) = [M L T<sup>-2</sup>] / ([L<sup>2</sup>][T<sup>-1</sup>]) = [M L<sup>-1</sup> T<sup>-1</sup>].'},

{id:'units-6', ch:'units', type:'num', lvl:'medium',
 q:'Kisi material ki density SI me 128 kg/m<sup>3</sup> hai. Ek aise system me jisme length ka unit 25 cm aur mass ka unit 50 g hai, density ka numerical value kitna hoga? (integer)',
 ans:40, tol:0.01,
 sol:'128 kg/m<sup>3</sup> = 0.128 g/cm<sup>3</sup>. Naya volume unit = 25<sup>3</sup> = 15625 cm<sup>3</sup>, to ek naye volume unit me mass = 0.128 &times; 15625 = 2000 g. Naye mass unit (50 g) me = 2000/50 = 40.'},

/* ---------------- Kinematics ---------------- */
{id:'kin-1', ch:'kinematics', type:'mcq', lvl:'easy',
 q:'Ek ball ko 20 m/s se seedha upar phenka jata hai (g = 10 m/s<sup>2</sup>). Wapas haath me aane me kitna time lagega?',
 o:['2 s','3 s','4 s','5 s'], a:2,
 sol:'Upar jaane ka time = u/g = 2 s. Aane ka bhi 2 s. Total 4 s.'},

{id:'kin-2', ch:'kinematics', type:'num', lvl:'medium',
 q:'Ek body rest se 4 m/s<sup>2</sup> ke constant acceleration se chalti hai. Teesre second (3rd second) me kitni doori tay karegi? (metre me, integer)',
 ans:10, tol:0.01,
 sol:'s<sub>n</sub> = u + (a/2)(2n &minus; 1) = 0 + 2(5) = 10 m. (Ya: 3 s me 18 m, 2 s me 8 m, difference 10 m.)'},

{id:'kin-3', ch:'kinematics', type:'mcq', lvl:'easy',
 q:'Kisi particle ka velocity-time graph time axis ke parallel seedhi line hai. To acceleration kya hai?',
 o:['Increasing','Zero','Constant par non-zero','Non-uniform'], a:1,
 sol:'v constant hai, isliye dv/dt = 0. Acceleration zero.'},

{id:'kin-4', ch:'kinematics', type:'num', lvl:'easy',
 q:'Ek car 20 m/s se uniform deceleration se 5 s me ruk jati hai. Is dauran tay ki gayi doori? (metre me)',
 ans:50, tol:0.01,
 sol:'Average velocity = (20 + 0)/2 = 10 m/s, time 5 s, doori = 50 m. (Ya a = 4 m/s<sup>2</sup>, s = u<sup>2</sup>/2a = 400/8.)'},

{id:'kin-5', ch:'kinematics', type:'mcq', lvl:'hard',
 q:'Ek particle ka n-ve second me displacement s<sub>n</sub> = (2n + 3) metre hai. Uska acceleration kya hai?',
 o:['2 m/s<sup>2</sup>','3 m/s<sup>2</sup>','4 m/s<sup>2</sup>','6 m/s<sup>2</sup>'], a:0,
 sol:'s<sub>n</sub> = u + (a/2)(2n &minus; 1) = (u &minus; a/2) + a n. Isko 2n + 3 se compare karo: a = 2 m/s<sup>2</sup>, aur u = 4 m/s.'},

{id:'kin-6', ch:'kinematics', type:'mcq', lvl:'medium',
 q:'Ek projectile ki maximum height uske range ki 1/4 hai. Projection angle kya hai?',
 o:['30&deg;','45&deg;','60&deg;','tan<sup>-1</sup>(2)'], a:1,
 sol:'H/R = tan&theta;/4. H = R/4 &rArr; tan&theta; = 1 &rArr; &theta; = 45&deg;.'},

/* ---------------- Newton's Laws of Motion ---------------- */
{id:'nlm-1', ch:'nlm', type:'mcq', lvl:'easy',
 q:'Frictionless horizontal surface par rakhe 10 kg block par 20 N ka horizontal force lagta hai. Acceleration?',
 o:['0.5 m/s<sup>2</sup>','2 m/s<sup>2</sup>','20 m/s<sup>2</sup>','10 m/s<sup>2</sup>'], a:1,
 sol:'a = F/m = 20/10 = 2 m/s<sup>2</sup>.'},

{id:'nlm-2', ch:'nlm', type:'num', lvl:'medium',
 q:'60 kg ka aadmi lift me khada hai. Lift 5 m/s<sup>2</sup> se neeche accelerate kar rahi hai (g = 10 m/s<sup>2</sup>). Uska apparent weight? (N me)',
 ans:300, tol:0.01,
 sol:'N = m(g &minus; a) = 60(10 &minus; 5) = 300 N.'},

{id:'nlm-3', ch:'nlm', type:'mcq', lvl:'easy',
 q:'Newton ke third law ke action-reaction pair ke baare me kya sahi hai?',
 o:['Wo ek hi body par lagte hain','Wo alag-alag bodies par lagte hain aur same nature ke hote hain','Wo alag bodies par lagte hain par alag nature ke ho sakte hain','Wo ek doosre ko cancel kar dete hain isliye motion possible nahi'], a:1,
 sol:'Action aur reaction do alag bodies par lagte hain, same type ke (dono force), magnitude barabar, direction ulti. Isliye wo cancel nahi hote.'},

{id:'nlm-4', ch:'nlm', type:'num', lvl:'medium',
 q:'3 kg aur 2 kg ke do blocks ek frictionless pulley ke upar string se latke hain (g = 10 m/s<sup>2</sup>). String me tension kitni hai? (N me)',
 ans:24, tol:0.01,
 sol:'a = (m<sub>1</sub> &minus; m<sub>2</sub>)g/(m<sub>1</sub>+m<sub>2</sub>) = (1)(10)/5 = 2 m/s<sup>2</sup>. T = m<sub>2</sub>(g + a) = 2(12) = 24 N.'},

{id:'nlm-5', ch:'nlm', type:'num', lvl:'hard',
 q:'2 kg ki body rest se chalti hai aur uspar F = 4t (N) force 3 s tak lagta hai. 3 s baad speed? (m/s me)',
 ans:9, tol:0.01,
 sol:'Impulse = &int;4t dt (0 se 3) = 2t<sup>2</sup> = 18 N&middot;s. v = 18/2 = 9 m/s.'},

{id:'nlm-6', ch:'nlm', type:'mcq', lvl:'medium',
 q:'Ek spring balance 5 kg ki body ko latka kar dikha raha hai. Lift 2 m/s<sup>2</sup> se upar accelerate kare to reading kya hogi (g = 10 m/s<sup>2</sup>)?',
 o:['50 N','60 N','40 N','Zero'], a:1,
 sol:'T = m(g + a) = 5(12) = 60 N. Upward acceleration me apparent weight badh jata hai.'},

/* ---------------- Friction ---------------- */
{id:'fric-1', ch:'friction', type:'mcq', lvl:'medium',
 q:'Kisi surface par angle of repose 30&deg; hai. Coefficient of static friction kitna hai?',
 o:['0.5','0.577','0.866','1'], a:1,
 sol:'&mu;<sub>s</sub> = tan&theta; = tan 30&deg; = 1/&radic;3 &asymp; 0.577.'},

{id:'fric-2', ch:'friction', type:'num', lvl:'medium',
 q:'5 kg ka block horizontal floor par rakha hai, &mu;<sub>s</sub> = 0.4. Us par 15 N ka horizontal force lagaya jata hai (g = 10 m/s<sup>2</sup>). Friction force kitni hai? (N me)',
 ans:15, tol:0.01,
 sol:'Maximum static friction = 0.4 &times; 50 = 20 N. Applied 15 N < 20 N, isliye block nahi hilta aur friction applied force ke barabar = 15 N (self-adjusting).'},

{id:'fric-3', ch:'friction', type:'num', lvl:'medium',
 q:'10 m/s se fisalta hua block rough floor par &mu; = 0.5 ke saath rukta hai (g = 10 m/s<sup>2</sup>). Rukne se pehle doori? (metre me)',
 ans:10, tol:0.01,
 sol:'a = &mu;g = 5 m/s<sup>2</sup>. s = u<sup>2</sup>/(2a) = 100/10 = 10 m.'},

{id:'fric-4', ch:'friction', type:'mcq', lvl:'easy',
 q:'Friction ke teen type ki magnitude ka sahi order kya hai?',
 o:['Rolling > sliding > static','Static > sliding > rolling','Sliding > static > rolling','Rolling > static > sliding'], a:1,
 sol:'Static friction sabse bada (tode bina), phir sliding, sabse kam rolling. Isliye rolling friction sabse kam hota hai.'},

{id:'fric-5', ch:'friction', type:'mcq', lvl:'easy',
 q:'Angle of friction aur angle of repose ke baare me kya sahi hai?',
 o:['Dono barabar hote hain','Angle of friction hamesha bada hota hai','Angle of repose hamesha bada hota hai','Dono ka koi relation nahi'], a:0,
 sol:'Dono ke liye tan&theta; = &mu;<sub>s</sub>, isliye dono barabar hote hain.'},

{id:'fric-6', ch:'friction', type:'num', lvl:'medium',
 q:'2 kg ka block rough horizontal surface par hai, &mu;<sub>k</sub> = 0.5. Us par 20 N ka horizontal force lagta hai (g = 10 m/s<sup>2</sup>). Acceleration? (m/s<sup>2</sup> me)',
 ans:5, tol:0.01,
 sol:'Friction = 0.5 &times; 20 = 10 N. Net force = 20 &minus; 10 = 10 N. a = 10/2 = 5 m/s<sup>2</sup>.'}
]);
window.QUESTIONS = (window.QUESTIONS || []).concat([
/* ---------------- Geometrical Optics ---------------- */
{id:'opt-1', ch:'optics', type:'mcq', lvl:'easy',
 q:'Concave mirror ke saamne object centre of curvature (C) par rakha hai. Image kaisi banegi?',
 o:['C par, real, inverted, same size','Focus par, real, chhoti','C par, virtual, seedhi','Anant par, real'], a:0,
 sol:'Object C par ho to image bhi C par banti hai, real, inverted aur same size ki.'},

{id:'opt-2', ch:'optics', type:'num', lvl:'hard',
 q:'Ek convex lens ki focal length hawa me 20 cm hai (glass ka n = 1.5). Pani me (n = 4/3) iski focal length kitni hogi? (cm me)',
 ans:80, tol:0.01,
 sol:'1/f = (n<sub>rel</sub> &minus; 1)(1/R<sub>1</sub> &minus; 1/R<sub>2</sub>). f<sub>water</sub>/f<sub>air</sub> = (1.5 &minus; 1)/((1.5)/(4/3) &minus; 1) = 0.5/0.125 = 4. To f = 80 cm.'},

{id:'opt-3', ch:'optics', type:'mcq', lvl:'easy',
 q:'Total internal reflection kab hota hai?',
 o:['Denser se rarer medium me, angle of incidence critical angle se bada ho','Rarer se denser me, kisi bhi angle par','Denser se rarer me, critical angle se chhota ho','Sirf mirror me'], a:0,
 sol:'Light denser se rarer me jate waqt, agar incidence angle critical angle se bada ho to refraction nahi hota, poori light wapas aa jati hai.'},

{id:'opt-4', ch:'optics', type:'num', lvl:'medium',
 q:'Convex lens (f = 15 cm) ke saamne object 10 cm door rakha hai. Image lens se kitni door banti hai? (cm me, magnitude)',
 ans:30, tol:0.01,
 sol:'1/v &minus; 1/u = 1/f, u = &minus;10: 1/v = 1/15 &minus; 1/10 = &minus;1/30, to v = &minus;30 cm. Image 30 cm door, usi side, virtual aur seedhi.'},

{id:'opt-5', ch:'optics', type:'mcq', lvl:'easy',
 q:'Convex mirror hamesha kaisi image banata hai (real object ke liye)?',
 o:['Real aur inverted','Virtual, seedhi aur chhoti','Real aur same size','Virtual aur badi'], a:1,
 sol:'Convex mirror ka focus peeche hota hai, isliye image hamesha virtual, erect aur diminished banti hai. Isi liye vehicle me rear-view mirror ke roop me lagta hai.'},

{id:'opt-6', ch:'optics', type:'num', lvl:'medium',
 q:'Ek medium ka refractive index &radic;2 hai. Critical angle kitna hoga? (degrees me)',
 ans:45, tol:0.01,
 sol:'sin C = 1/n = 1/&radic;2 &rArr; C = 45&deg;.'},

/* ---------------- Electrostatics ---------------- */
{id:'elec-1', ch:'electrostatics', type:'mcq', lvl:'easy',
 q:'Do point charges ke beech force F hai. Agar unke beech ki doori double kar di jaye to force kya hoga?',
 o:['2F','F/2','F/4','4F'], a:2,
 sol:'F &prop; 1/r<sup>2</sup>. Doori double &rArr; force chauthai (F/4).'},

{id:'elec-2', ch:'electrostatics', type:'mcq', lvl:'easy',
 q:'Electrostatic equilibrium me conductor ke andar electric field kitna hota hai?',
 o:['Zero','Surface se centre tak badhta hai','Uniform non-zero','Charge par depend karta hai'], a:0,
 sol:'Conductor ke andar free electrons aise arrange hote hain ki andar net field zero ho jaye. Charge sirf surface par rukta hai.'},

{id:'elec-3', ch:'electrostatics', type:'num', lvl:'medium',
 q:'2 &mu;C aur 3 &mu;C ke do charges 30 cm door vacuum me rakhe hain. Unke beech force kitna hai? (N me)',
 ans:0.6, tol:0.01,
 sol:'F = kq<sub>1</sub>q<sub>2</sub>/r<sup>2</sup> = 9&times;10<sup>9</sup> &times; (6&times;10<sup>-12</sup>)/(0.3)<sup>2</sup> = 0.054/0.09 = 0.6 N.'},

{id:'elec-4', ch:'electrostatics', type:'mcq', lvl:'easy',
 q:'Parallel plate capacitor ki capacitance C hai. Plates ke beech ki doori double kar dein to capacitance?',
 o:['2C','C/2','4C','Wahi rahegi'], a:1,
 sol:'C = &epsilon;<sub>0</sub>A/d, to d double &rArr; C aadha.'},

{id:'elec-5', ch:'electrostatics', type:'num', lvl:'medium',
 q:'2 &mu;F ka capacitor 100 V tak charge kiya gaya hai. Usme stored energy kitni hai? (mJ me)',
 ans:10, tol:0.01,
 sol:'U = &frac12;CV<sup>2</sup> = 0.5 &times; 2&times;10<sup>-6</sup> &times; 10<sup>4</sup> = 0.01 J = 10 mJ.'},

{id:'elec-6', ch:'electrostatics', type:'mcq', lvl:'easy',
 q:'Gauss law ke hisaab se kisi closed surface se nikalne wala total electric flux kis par depend karta hai?',
 o:['Surface ke andar enclosed total charge par','Surface ke shape par','Bahar ke charges par bhi','Surface ke area par'], a:0,
 sol:'&phi; = q<sub>enclosed</sub>/&epsilon;<sub>0</sub>. Shape aur bahar ke charges se flux nahi badalta.'},

/* ---------------- Current Electricity ---------------- */
{id:'curr-1', ch:'current', type:'mcq', lvl:'easy',
 q:'6 &Omega; aur 3 &Omega; ke do resistors parallel me jode gaye hain. Equivalent resistance?',
 o:['9 &Omega;','4.5 &Omega;','2 &Omega;','3 &Omega;'], a:2,
 sol:'1/R = 1/6 + 1/3 = 1/2 &rArr; R = 2 &Omega;.'},

{id:'curr-2', ch:'current', type:'mcq', lvl:'easy',
 q:'Drift velocity aur current ka relation kya hai?',
 o:['I = neAv<sub>d</sub>','I = neA/v<sub>d</sub>','I = nA/v<sub>d</sub>','I = ne/v<sub>d</sub>'], a:0,
 sol:'Current = charge density &times; area &times; drift velocity: I = n e A v<sub>d</sub>.'},

{id:'curr-3', ch:'current', type:'num', lvl:'medium',
 q:'Ek wire ka resistance 10 &Omega; hai. Ise kheench kar lambai double kar di jati hai (volume same). Naya resistance? (&Omega; me)',
 ans:40, tol:0.01,
 sol:'L double &rArr; A aadha. R = &rho;L/A &rArr; R naya = 4 &times; purana = 40 &Omega;.'},

{id:'curr-4', ch:'current', type:'num', lvl:'medium',
 q:'12 V ki battery (internal resistance 1 &Omega;) 5 &Omega; ke external resistor se judi hai. Circuit me current kitna hai? (A me)',
 ans:2, tol:0.01,
 sol:'I = E/(R + r) = 12/6 = 2 A. (Terminal voltage = 12 &minus; 2 = 10 V.)'},

{id:'curr-5', ch:'current', type:'mcq', lvl:'easy',
 q:'Kirchhoff ka junction rule kis conservation par based hai?',
 o:['Charge conservation','Energy conservation','Momentum conservation','Mass conservation'], a:0,
 sol:'Junction par aane wala current jaane wale current ke barabar hota hai, kyunki charge na banta hai na nasht hota hai.'},

{id:'curr-6', ch:'current', type:'mcq', lvl:'medium',
 q:'Wheatstone bridge ke balance ki condition kya hai?',
 o:['P/Q = R/S','P&middot;Q = R&middot;S','P/S = Q/R','P + Q = R + S'], a:0,
 sol:'Balance par galvanometer me current zero hota hai aur P/Q = R/S.'},

/* ---------------- Rotational Motion ---------------- */
{id:'rot-1', ch:'rotation', type:'mcq', lvl:'easy',
 q:'Ek uniform disc ka mass M aur radius R hai. Uske centre se jane wali axis ke about moment of inertia?',
 o:['MR<sup>2</sup>','MR<sup>2</sup>/2','MR<sup>2</sup>/4','2MR<sup>2</sup>/5'], a:1,
 sol:'Disc ke liye I = MR<sup>2</sup>/2. Diameter ke about MR<sup>2</sup>/4 hota hai.'},

{id:'rot-2', ch:'rotation', type:'num', lvl:'medium',
 q:'2 kg m<sup>2</sup> ke moment of inertia wali body par 10 N&middot;m ka torque lagta hai. Angular acceleration? (rad/s<sup>2</sup> me)',
 ans:5, tol:0.01,
 sol:'&tau; = I&alpha; &rArr; &alpha; = 10/2 = 5 rad/s<sup>2</sup>.'},

{id:'rot-3', ch:'rotation', type:'mcq', lvl:'easy',
 q:'Angular momentum kab conserved rehta hai?',
 o:['Jab net torque zero ho','Jab net force zero ho','Jab angular velocity constant ho','Hamesha'], a:0,
 sol:'dL/dt = &tau;<sub>net</sub>. Net torque zero ho to L constant. (Isliye ice skater haath andar karke spin tez karta hai.)'},

{id:'rot-4', ch:'rotation', type:'num', lvl:'easy',
 q:'2 kg mass aur 0.5 m radius wali uniform disc ka centre se jane wali axis ke about moment of inertia? (kg m<sup>2</sup> me)',
 ans:0.25, tol:0.001,
 sol:'I = MR<sup>2</sup>/2 = 2 &times; 0.25 / 2 = 0.25 kg m<sup>2</sup>.'},

{id:'rot-5', ch:'rotation', type:'mcq', lvl:'easy',
 q:'Rolling without slipping ki condition kya hai?',
 o:['v = &omega;R','v = &omega;/R','v = &omega;R<sup>2</sup>','&omega; = vR'], a:0,
 sol:'Contact point ka velocity zero hone ke liye v = &omega;R.'},

{id:'rot-6', ch:'rotation', type:'mcq', lvl:'medium',
 q:'Ek solid sphere aur ek hollow sphere same incline par bina slip ke roll karte hain. Kaun pehle neeche pahunchega?',
 o:['Solid sphere','Hollow sphere','Dono ek saath','Data kaafi nahi'], a:0,
 sol:'a = g sin&theta;/(1 + I/MR<sup>2</sup>). Solid sphere ka I/MR<sup>2</sup> = 2/5, hollow ka 2/3. Chhota ratio zyada acceleration deta hai, isliye solid sphere pehle.'}
]);
window.QUESTIONS = (window.QUESTIONS || []).concat([
/* ---------------- Mole Concept ---------------- */
{id:'mole-1', ch:'mole', type:'mcq', lvl:'easy',
 q:'22 g CO<sub>2</sub> me kitne mole hain? (C = 12, O = 16)',
 o:['0.25','0.5','1','2'], a:1,
 sol:'Molar mass = 44 g/mol. n = 22/44 = 0.5 mol.'},

{id:'mole-2', ch:'mole', type:'num', lvl:'medium',
 q:'0.5 mole H<sub>2</sub>SO<sub>4</sub> me oxygen ke kitne atoms honge? (10<sup>23</sup> me answer, 1 decimal tak, jaise 12.0)',
 ans:12.0, tol:0.2,
 sol:'Ek molecule me 4 O atoms. Atoms = 0.5 &times; 4 &times; 6.022&times;10<sup>23</sup> = 12.04&times;10<sup>23</sup>.'},

{id:'mole-3', ch:'mole', type:'num', lvl:'easy',
 q:'STP par 2.24 L O<sub>2</sub> gas ka mass kitna hoga? (gram me)',
 ans:3.2, tol:0.01,
 sol:'22.4 L = 1 mol, to 2.24 L = 0.1 mol. Mass = 0.1 &times; 32 = 3.2 g.'},

{id:'mole-4', ch:'mole', type:'mcq', lvl:'medium',
 q:'Ek compound me 40% C, 6.7% H aur 53.3% O hai. Uska molar mass 60 g/mol hai. Molecular formula?',
 o:['CH<sub>2</sub>O','C<sub>2</sub>H<sub>4</sub>O<sub>2</sub>','C<sub>3</sub>H<sub>6</sub>O<sub>3</sub>','C<sub>2</sub>H<sub>6</sub>O'], a:1,
 sol:'Moles: C 40/12 = 3.33, H 6.7/1 = 6.7, O 53.3/16 = 3.33. Ratio 1:2:1, empirical CH<sub>2</sub>O (30). n = 60/30 = 2, to C<sub>2</sub>H<sub>4</sub>O<sub>2</sub>.'},

{id:'mole-5', ch:'mole', type:'num', lvl:'easy',
 q:'500 mL 0.1 M solution me solute ke kitne mole hain?',
 ans:0.05, tol:0.001,
 sol:'n = M &times; V(L) = 0.1 &times; 0.5 = 0.05 mol.'},

{id:'mole-6', ch:'mole', type:'mcq', lvl:'medium',
 q:'Limiting reagent ka matlab kya hai?',
 o:['Jo pehle khatam ho jaye aur product ki matra decide kare','Jo zyada matra me ho','Jo sabse bhaari ho','Jo catalyst ho'], a:0,
 sol:'Jo reactant pehle poori tarah consume ho jata hai, reaction wahin ruk jati hai. Wahi product ki maximum matra decide karta hai.'},

/* ---------------- Periodic Table ---------------- */
{id:'per-1', ch:'periodic', type:'mcq', lvl:'easy',
 q:'Ek period me left se right jate hue atomic radius kya hota hai?',
 o:['Badhta hai','Ghatta hai','Same rehta hai','Pehle badhta phir ghatta'], a:1,
 sol:'Nuclear charge badhta hai aur n same rehta hai, isliye electrons andar khinche aate hain aur radius ghatta hai.'},

{id:'per-2', ch:'periodic', type:'mcq', lvl:'medium',
 q:'Li, Be, B, C ke first ionization enthalpy ka sahi order kaunsa hai?',
 o:['C > Be > B > Li','Be > C > B > Li','Li > Be > B > C','B > Be > C > Li'], a:0,
 sol:'Actual values (kJ/mol): C 1086 > Be 899 > B 801 > Li 520. Be ka 2s<sup>2</sup> full hone se wo B se zyada hai, isliye order seedha left-to-right nahi chalta.'},

{id:'per-3', ch:'periodic', type:'mcq', lvl:'medium',
 q:'Inme se kiski electron affinity sabse zyada hai?',
 o:['F','Cl','Br','I'], a:1,
 sol:'Cl ki electron affinity F se zyada hai, kyunki F me 2p orbital chhota hone se electron repulsion zyada hota hai.'},

{id:'per-4', ch:'periodic', type:'num', lvl:'easy',
 q:'Atomic number 17 wala element periodic table ke kis group me hai?',
 ans:17, tol:0.01,
 sol:'Z = 17 &rArr; electronic configuration [Ne]3s<sup>2</sup>3p<sup>5</sup>. Ye halogen hai, group 17 (VIIA).'},

{id:'per-5', ch:'periodic', type:'mcq', lvl:'medium',
 q:'Na<sup>+</sup>, Mg<sup>2+</sup>, Al<sup>3+</sup> ke ionic radii ka sahi order kya hai?',
 o:['Na<sup>+</sup> > Mg<sup>2+</sup> > Al<sup>3+</sup>','Al<sup>3+</sup> > Mg<sup>2+</sup> > Na<sup>+</sup>','Mg<sup>2+</sup> > Na<sup>+</sup> > Al<sup>3+</sup>','Teeno barabar'], a:0,
 sol:'Teeno isoelectronic hain (10 electrons). Zyada nuclear charge &rArr; zyada attraction &rArr; chhota size. Isliye Na<sup>+</sup> sabse bada, Al<sup>3+</sup> sabse chhota.'},

{id:'per-6', ch:'periodic', type:'mcq', lvl:'easy',
 q:'Period me left se right jane par effective nuclear charge (Z<sub>eff</sub>) kya hota hai?',
 o:['Badhta hai','Ghatta hai','Constant rehta hai','Zero ho jata hai'], a:0,
 sol:'Protons badhte hain par shielding lagbhag same rehti hai, isliye Z<sub>eff</sub> badhta hai.'},

/* ---------------- Atomic Structure ---------------- */
{id:'atom-1', ch:'atomic', type:'num', lvl:'easy',
 q:'n = 3 shell me total kitne orbitals hote hain?',
 ans:9, tol:0.01,
 sol:'n = 3 me 3s (1) + 3p (3) + 3d (5) = 9 orbitals.'},

{id:'atom-2', ch:'atomic', type:'mcq', lvl:'easy',
 q:'4d orbital ke liye azimuthal quantum number (l) kya hai?',
 o:['0','1','2','3'], a:2,
 sol:'d orbital ke liye l = 2 (s = 0, p = 1, d = 2, f = 3).'},

{id:'atom-3', ch:'atomic', type:'num', lvl:'medium',
 q:'Fe (Z = 26) me kitne unpaired electrons hain?',
 ans:4, tol:0.01,
 sol:'[Ar]3d<sup>6</sup>4s<sup>2</sup>. 3d<sup>6</sup> me 5 orbitals me 6 electrons: ek pair + 4 single. Unpaired = 4.'},

{id:'atom-4', ch:'atomic', type:'num', lvl:'medium',
 q:'Ek particle ka momentum 1&times;10<sup>-24</sup> kg m/s hai. Uska de Broglie wavelength kitna hoga? (&Aring; me, 1 decimal)',
 ans:6.6, tol:0.1,
 sol:'&lambda; = h/p = 6.626&times;10<sup>-34</sup>/1&times;10<sup>-24</sup> = 6.626&times;10<sup>-10</sup> m = 6.6 &Aring;.'},

{id:'atom-5', ch:'atomic', type:'mcq', lvl:'easy',
 q:'Hydrogen atom me n = 2 level ki energy kitni hai?',
 o:['&minus;13.6 eV','&minus;3.4 eV','&minus;1.51 eV','+3.4 eV'], a:1,
 sol:'E<sub>n</sub> = &minus;13.6/n<sup>2</sup> eV = &minus;13.6/4 = &minus;3.4 eV.'},

{id:'atom-6', ch:'atomic', type:'mcq', lvl:'medium',
 q:'Photoelectric effect me kinetic energy badhane ka sabse seedha tarika kya hai?',
 o:['Incident light ki frequency badhana','Intensity badhana','Wavelength badhana','Distance kam karna'], a:0,
 sol:'KE<sub>max</sub> = h&nu; &minus; h&nu;<sub>0</sub>. Frequency badhane se KE badhti hai. Intensity sirf electrons ki sankhya badhati hai.'},

/* ---------------- Chemical Bonding ---------------- */
{id:'bond-1', ch:'bonding', type:'mcq', lvl:'easy',
 q:'NH<sub>3</sub> ka shape kya hai?',
 o:['Trigonal planar','Trigonal pyramidal','Tetrahedral','Bent'], a:1,
 sol:'N par 3 bond pair + 1 lone pair, sp<sup>3</sup>. Lone pair ke karan shape trigonal pyramidal (109.5&deg; se thoda kam, 107&deg;).'},

{id:'bond-2', ch:'bonding', type:'mcq', lvl:'easy',
 q:'Ethyne (C<sub>2</sub>H<sub>2</sub>) me carbon ki hybridisation kya hai?',
 o:['sp<sup>3</sup>','sp<sup>2</sup>','sp','sp<sup>3</sup>d'], a:2,
 sol:'Triple bond me ek sigma + do pi. Do sigma bond banane ke liye sp hybridisation.'},

{id:'bond-3', ch:'bonding', type:'num', lvl:'medium',
 q:'O<sub>2</sub><sup>&minus;</sup> (superoxide) ka bond order kitna hai? (1 decimal)',
 ans:1.5, tol:0.01,
 sol:'O<sub>2</sub><sup>&minus;</sup> me 17 electrons. Bonding 10, antibonding 7. Bond order = (10 &minus; 7)/2 = 1.5.'},

{id:'bond-4', ch:'bonding', type:'mcq', lvl:'easy',
 q:'Inme se kaunsa molecule polar hai?',
 o:['CO<sub>2</sub>','CH<sub>4</sub>','H<sub>2</sub>O','BF<sub>3</sub>'], a:2,
 sol:'H<sub>2</sub>O bent hai (lone pairs ki wajah se), isliye dipole cancel nahi hote. Baaki teen symmetric hain, net dipole zero.'},

{id:'bond-5', ch:'bonding', type:'num', lvl:'easy',
 q:'N<sub>2</sub> ka bond order kitna hai?',
 ans:3, tol:0.01,
 sol:'N<sub>2</sub> me 14 electrons: bonding 10, antibonding 4. (10 &minus; 4)/2 = 3. Triple bond.'},

{id:'bond-6', ch:'bonding', type:'mcq', lvl:'medium',
 q:'SF<sub>6</sub> me S ki hybridisation aur shape kya hai?',
 o:['sp<sup>3</sup>d, trigonal bipyramidal','sp<sup>3</sup>d<sup>2</sup>, octahedral','sp<sup>3</sup>, tetrahedral','sp<sup>2</sup>, planar'], a:1,
 sol:'6 bond pairs, koi lone pair nahi. sp<sup>3</sup>d<sup>2</sup> hybridisation, octahedral shape.'},

/* ---------------- Coordination Compounds ---------------- */
{id:'coord-1', ch:'coordination', type:'num', lvl:'medium',
 q:'K<sub>4</sub>[Fe(CN)<sub>6</sub>] me Fe ka oxidation state kya hai? (+2 ke liye 2 likho)',
 ans:2, tol:0.01,
 sol:'4(+1) + x + 6(&minus;1) = 0 &rArr; x = +2.'},

{id:'coord-2', ch:'coordination', type:'num', lvl:'easy',
 q:'[Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> me Co ka coordination number kitna hai?',
 ans:6, tol:0.01,
 sol:'6 NH<sub>3</sub> ligands, har ek monodentate. Coordination number 6.'},

{id:'coord-3', ch:'coordination', type:'mcq', lvl:'medium',
 q:'[Ni(CN)<sub>4</sub>]<sup>2&minus;</sup> ki geometry kya hai?',
 o:['Tetrahedral','Square planar','Octahedral','Linear'], a:1,
 sol:'CN<sup>&minus;</sup> strong field ligand hai, Ni<sup>2+</sup> (d<sup>8</sup>) ke electrons pair ho jate hain, dsp<sup>2</sup> hybridisation &rArr; square planar.'},

{id:'coord-4', ch:'coordination', type:'num', lvl:'hard',
 q:'[Fe(CN)<sub>6</sub>]<sup>3&minus;</sup> me kitne unpaired electrons hain?',
 ans:1, tol:0.01,
 sol:'Fe<sup>3+</sup> = d<sup>5</sup>. CN<sup>&minus;</sup> strong field, low spin: t<sub>2g</sub><sup>5</sup> e<sub>g</sub><sup>0</sup>, to 1 unpaired electron.'},

{id:'coord-5', ch:'coordination', type:'mcq', lvl:'medium',
 q:'[Co(NH<sub>3</sub>)<sub>5</sub>Cl]Cl<sub>2</sub> ka IUPAC naam kya hai?',
 o:['Pentaamminechloridocobalt(III) chloride','Pentaamminechlorocobalt(II) chloride','Chloridopentaamminecobalt(III) chloride','Pentaamminecobalt(III) chloride'], a:0,
 sol:'Ligands alphabetically: ammine pehle, phir chlorido. Co ka charge: x + 0 + (&minus;1) = +2 &rArr; x = +3. Naam: pentaamminechloridocobalt(III) chloride.'},

{id:'coord-6', ch:'coordination', type:'mcq', lvl:'easy',
 q:'Chelate effect kya hai?',
 o:['Polydentate ligands ke complexes zyada stable hote hain','Ek dentate ligands zyada stable banate hain','Complex ka colour badalna','Complex ka tootna'], a:0,
 sol:'Polydentate (chelating) ligand ek se zyada donor atom se judta hai, entropy badhti hai, complex zyada stable ho jata hai.'},

/* ---------------- Chemical Kinetics ---------------- */
{id:'kinet-1', ch:'kinetics', type:'mcq', lvl:'easy',
 q:'First order reaction ke rate constant ki unit kya hai?',
 o:['mol L<sup>-1</sup> s<sup>-1</sup>','s<sup>-1</sup>','L mol<sup>-1</sup> s<sup>-1</sup>','L<sup>2</sup> mol<sup>-2</sup> s<sup>-1</sup>'], a:1,
 sol:'First order me rate = k[A], to k ki unit s<sup>-1</sup> hoti hai.'},

{id:'kinet-2', ch:'kinetics', type:'num', lvl:'easy',
 q:'Ek first order reaction ka k = 0.693 min<sup>-1</sup> hai. Half life kitni hai? (minute me)',
 ans:1, tol:0.01,
 sol:'t<sub>1/2</sub> = 0.693/k = 0.693/0.693 = 1 min.'},

{id:'kinet-3', ch:'kinetics', type:'num', lvl:'medium',
 q:'First order reaction 60 minute me 75% complete hoti hai. Uska half life kitna hai? (minute me)',
 ans:30, tol:0.01,
 sol:'75% complete = 2 half lives (100 &rarr; 50 &rarr; 25). To t<sub>1/2</sub> = 60/2 = 30 min.'},

{id:'kinet-4', ch:'kinetics', type:'mcq', lvl:'easy',
 q:'Temperature badhane par reaction rate kyun badhti hai?',
 o:['Activation energy kam ho jati hai','Effective collisions ki fraction badh jati hai','Concentration badh jati hai','Order badh jata hai'], a:1,
 sol:'Arrhenius ke hisaab se zyada molecules ke paas E<sub>a</sub> se zyada energy hoti hai, isliye effective collisions badhte hain. (E<sub>a</sub> khud usually nahi badalta.)'},

{id:'kinet-5', ch:'kinetics', type:'mcq', lvl:'medium',
 q:'Kisi reaction ka rate concentration double karne par double ho jata hai. Reaction ka order kya hai?',
 o:['Zero','First','Second','Third'], a:1,
 sol:'rate &prop; [A]<sup>n</sup>. Concentration 2&times; karne par rate 2&times; &rArr; 2<sup>n</sup> = 2 &rArr; n = 1.'},

{id:'kinet-6', ch:'kinetics', type:'mcq', lvl:'easy',
 q:'Order aur molecularity ke baare me kya sahi hai?',
 o:['Order experiment se milta hai, molecularity reaction ke mechanism se','Dono same cheez hain','Molecularity fractional ho sakti hai','Order hamesha integer hota hai'], a:0,
 sol:'Order experimentally determined hota hai (fractional ya zero bhi ho sakta hai). Molecularity ek elementary step ke liye theoretical hai, hamesha positive integer.'}
]);
window.QUESTIONS = (window.QUESTIONS || []).concat([
/* ---------------- Matrices ---------------- */
{id:'mat-1', ch:'matrices', type:'mcq', lvl:'easy',
 q:'A ka order 3&times;2 hai aur B ka order 2&times;4 hai. AB ka order kya hoga?',
 o:['3&times;4','2&times;2','4&times;3','Define nahi hai'], a:0,
 sol:'(3&times;2)(2&times;4) &rArr; andar ke 2 match karte hain, product ka order 3&times;4.'},

{id:'mat-2', ch:'matrices', type:'mcq', lvl:'easy',
 q:'Ek square matrix A symmetric kab hoti hai?',
 o:['A<sup>T</sup> = A','A<sup>T</sup> = &minus;A','A<sup>2</sup> = A','A<sup>2</sup> = I'], a:0,
 sol:'Symmetric matrix me a<sub>ij</sub> = a<sub>ji</sub>, matlab A<sup>T</sup> = A. (A<sup>T</sup> = &minus;A wali skew-symmetric hoti hai.)'},

{id:'mat-3', ch:'matrices', type:'num', lvl:'easy',
 q:'Matrix A = [[1, 2], [3, 4]] ka trace kya hai?',
 ans:5, tol:0.01,
 sol:'Trace = diagonal elements ka sum = 1 + 4 = 5.'},

{id:'mat-4', ch:'matrices', type:'num', lvl:'medium',
 q:'A ek 2&times;2 matrix hai jiska determinant 5 hai. |2A| kitna hoga?',
 ans:20, tol:0.01,
 sol:'|kA| = k<sup>n</sup>|A|, yahan n = 2. |2A| = 4 &times; 5 = 20.'},

{id:'mat-5', ch:'matrices', type:'mcq', lvl:'medium',
 q:'Agar A<sup>2</sup> = A ho to A ko kya kehte hain?',
 o:['Idempotent','Nilpotent','Involutory','Orthogonal'], a:0,
 sol:'A<sup>2</sup> = A wali matrix idempotent hoti hai (jaise projection matrix). Nilpotent: A<sup>k</sup> = O, involutory: A<sup>2</sup> = I.'},

{id:'mat-6', ch:'matrices', type:'num', lvl:'medium',
 q:'A = [[2, 0], [0, 3]]. A<sup>2</sup> ka trace kitna hai?',
 ans:13, tol:0.01,
 sol:'Diagonal matrix ka square diagonal hi rehta hai: [[4,0],[0,9]]. Trace = 4 + 9 = 13.'},

/* ---------------- Determinants ---------------- */
{id:'det-1', ch:'determinants', type:'num', lvl:'easy',
 q:'|1 2; 3 4| ka value kya hai?',
 ans:-2, tol:0.01,
 sol:'(1)(4) &minus; (2)(3) = 4 &minus; 6 = &minus;2.'},

{id:'det-2', ch:'determinants', type:'mcq', lvl:'easy',
 q:'Kisi determinant me do rows bilkul same hon to uski value kya hoti hai?',
 o:['Zero','1','Row ke elements ka sum','Depend karta hai'], a:0,
 sol:'Do identical rows (ya columns) ho to determinant zero. Ye determinant ki standard property hai.'},

{id:'det-3', ch:'determinants', type:'num', lvl:'medium',
 q:'A ek 3&times;3 matrix hai aur |A| = 4 hai. |adj A| kitna hoga?',
 ans:16, tol:0.01,
 sol:'|adj A| = |A|<sup>n&minus;1</sup> = 4<sup>2</sup> = 16.'},

{id:'det-4', ch:'determinants', type:'num', lvl:'easy',
 q:'|2 1; 4 3| ka value kitna hai?',
 ans:2, tol:0.01,
 sol:'(2)(3) &minus; (1)(4) = 6 &minus; 4 = 2.'},

{id:'det-5', ch:'determinants', type:'mcq', lvl:'medium',
 q:'Linear equations ke system me agar coefficient matrix ka determinant zero hai aur (adj A)&middot;B bhi zero hai, to system?',
 o:['Unique solution','Infinitely many solutions','Koi solution nahi','Sirf trivial solution'], a:1,
 sol:'|A| = 0 aur (adj A)B = O &rArr; infinitely many solutions (consistent). Agar (adj A)B &ne; O hota to no solution.'},

{id:'det-6', ch:'determinants', type:'mcq', lvl:'easy',
 q:'3&times;3 matrix A ke liye |kA| kitna hota hai?',
 o:['k|A|','k<sup>2</sup>|A|','k<sup>3</sup>|A|','|A|/k'], a:2,
 sol:'n&times;n matrix me har row se k common nikalta hai, isliye |kA| = k<sup>n</sup>|A| = k<sup>3</sup>|A|.'},

/* ---------------- Permutations & Combinations ---------------- */
{id:'pc-1', ch:'pc', type:'num', lvl:'medium',
 q:'"LEVEL" ke letters se kitne different arrangements ban sakte hain?',
 ans:30, tol:0.01,
 sol:'5 letters, L do baar aur E do baar. 5!/(2!&times;2!) = 120/4 = 30.'},

{id:'pc-2', ch:'pc', type:'mcq', lvl:'easy',
 q:'<sup>n</sup>C<sub>r</sub> kis ke barabar hota hai?',
 o:['<sup>n</sup>C<sub>n&minus;r</sub>','<sup>n</sup>P<sub>r</sub>','r! &times; <sup>n</sup>P<sub>r</sub>','<sup>n</sup>P<sub>n&minus;r</sub>'], a:0,
 sol:'<sup>n</sup>C<sub>r</sub> = <sup>n</sup>C<sub>n&minus;r</sub>, kyunki r chunna aur n&minus;r chhodna ek hi baat hai.'},

{id:'pc-3', ch:'pc', type:'num', lvl:'easy',
 q:'1, 2, 3, 4, 5 se kitne 3-digit numbers banenge bina repetition ke?',
 ans:60, tol:0.01,
 sol:'<sup>5</sup>P<sub>3</sub> = 5 &times; 4 &times; 3 = 60.'},

{id:'pc-4', ch:'pc', type:'num', lvl:'medium',
 q:'5 log ek gol mez ke around kitne tarike se baith sakte hain?',
 ans:24, tol:0.01,
 sol:'Circular arrangement = (n&minus;1)! = 4! = 24.'},

{id:'pc-5', ch:'pc', type:'num', lvl:'easy',
 q:'<sup>7</sup>C<sub>3</sub> ka value kya hai?',
 ans:35, tol:0.01,
 sol:'7!/(3!4!) = (7&times;6&times;5)/(3&times;2&times;1) = 35.'},

{id:'pc-6', ch:'pc', type:'mcq', lvl:'medium',
 q:'Ek regular octagon me kitne diagonals hote hain?',
 o:['16','20','28','8'], a:1,
 sol:'Har do vertices ko jodne wali lines <sup>8</sup>C<sub>2</sub> = 28, inme 8 sides hain. Diagonals = 28 &minus; 8 = 20.'},

/* ---------------- Sets ---------------- */
{id:'set-1', ch:'sets', type:'mcq', lvl:'easy',
 q:'n(A &cup; B) ka formula kya hai?',
 o:['n(A) + n(B) &minus; n(A &cap; B)','n(A) + n(B)','n(A) + n(B) + n(A &cap; B)','n(A) &minus; n(B)'], a:0,
 sol:'Union me overlap do baar count ho jata hai, isliye intersection ek baar ghata dete hain.'},

{id:'set-2', ch:'sets', type:'num', lvl:'easy',
 q:'n(A) = 20, n(B) = 15, n(A &cap; B) = 5. n(A &cup; B) kitna hai?',
 ans:30, tol:0.01,
 sol:'20 + 15 &minus; 5 = 30.'},

{id:'set-3', ch:'sets', type:'num', lvl:'easy',
 q:'4 elements wale set ke power set me kitne elements hote hain?',
 ans:16, tol:0.01,
 sol:'Power set me 2<sup>n</sup> subsets hote hain = 2<sup>4</sup> = 16.'},

{id:'set-4', ch:'sets', type:'mcq', lvl:'medium',
 q:'A &cap; (B &cup; C) kis ke barabar hai?',
 o:['(A &cap; B) &cup; (A &cap; C)','(A &cup; B) &cap; (A &cup; C)','(A &cap; B) &cap; C','A &cup; (B &cap; C)'], a:0,
 sol:'Intersection, union par distribute karta hai: A &cap; (B &cup; C) = (A &cap; B) &cup; (A &cap; C).'},

{id:'set-5', ch:'sets', type:'num', lvl:'medium',
 q:'3 elements wale set ke kitne proper subsets hote hain?',
 ans:7, tol:0.01,
 sol:'Total subsets 2<sup>3</sup> = 8. Proper subsets me set khud nahi ginta, to 8 &minus; 1 = 7.'},

{id:'set-6', ch:'sets', type:'mcq', lvl:'easy',
 q:'De Morgan ka law kya kehta hai?',
 o:['(A &cup; B)<sup>c</sup> = A<sup>c</sup> &cap; B<sup>c</sup>','(A &cup; B)<sup>c</sup> = A<sup>c</sup> &cup; B<sup>c</sup>','(A &cap; B)<sup>c</sup> = A<sup>c</sup> &cap; B<sup>c</sup>','A &cup; A<sup>c</sup> = A'], a:0,
 sol:'Complement union ko intersection me badal deta hai: (A &cup; B)<sup>c</sup> = A<sup>c</sup> &cap; B<sup>c</sup>, aur (A &cap; B)<sup>c</sup> = A<sup>c</sup> &cup; B<sup>c</sup>.'}
]);
window.QUESTIONS = (window.QUESTIONS || []).concat([
/* ---------------- Statistics ---------------- */
{id:'stat-1', ch:'statistics', type:'num', lvl:'easy',
 q:'Pehle 10 natural numbers ka mean kitna hai? (1 decimal)',
 ans:5.5, tol:0.01,
 sol:'Sum = 55, n = 10, mean = 5.5. (Formula (n+1)/2 bhi yahi deta hai.)'},

{id:'stat-2', ch:'statistics', type:'num', lvl:'medium',
 q:'Data 2, 4, 6, 8, 10 ka variance kitna hai?',
 ans:8, tol:0.01,
 sol:'Mean = 6. Deviations &minus;4, &minus;2, 0, 2, 4. Squares ka sum = 16+4+0+4+16 = 40. Variance = 40/5 = 8.'},

{id:'stat-3', ch:'statistics', type:'num', lvl:'easy',
 q:'Data 3, 5, 7, 9, 11 ka median kitna hai?',
 ans:7, tol:0.01,
 sol:'5 values, beech wali value 7.'},

{id:'stat-4', ch:'statistics', type:'mcq', lvl:'easy',
 q:'Standard deviation aur variance ka relation kya hai?',
 o:['SD = variance<sup>2</sup>','SD = &radic;variance','SD = variance/2','Koi relation nahi'], a:1,
 sol:'Variance, SD ka square hota hai. Isliye SD = &radic;variance.'},

{id:'stat-5', ch:'statistics', type:'num', lvl:'medium',
 q:'5 numbers ka mean 20 hai. Ek number hatane par baaki 4 ka mean 18 ho jata hai. Hataya gaya number kya hai?',
 ans:28, tol:0.01,
 sol:'Total = 100. Baaki 4 ka total = 72. Hataya number = 100 &minus; 72 = 28.'},

{id:'stat-6', ch:'statistics', type:'mcq', lvl:'easy',
 q:'Mode kya hota hai?',
 o:['Sabse zyada baar aane wali value','Beech wali value','Average','Sabse badi value'], a:0,
 sol:'Mode wo observation hai jo sabse zyada baar aata hai.'},

/* ---------------- Sequence & Series ---------------- */
{id:'seq-1', ch:'sequence', type:'num', lvl:'easy',
 q:'Ek AP ka pehla term 3 aur common difference 4 hai. 10th term kya hai?',
 ans:39, tol:0.01,
 sol:'a<sub>n</sub> = a + (n&minus;1)d = 3 + 9(4) = 39.'},

{id:'seq-2', ch:'sequence', type:'num', lvl:'medium',
 q:'GP 2, 1, 1/2, 1/4, ... ka sum to infinity kitna hai?',
 ans:4, tol:0.01,
 sol:'S<sub>&infin;</sub> = a/(1&minus;r) = 2/(1&minus;1/2) = 4.'},

{id:'seq-3', ch:'sequence', type:'num', lvl:'easy',
 q:'Pehle 20 natural numbers ka sum kitna hai?',
 ans:210, tol:0.01,
 sol:'S = n(n+1)/2 = 20&times;21/2 = 210.'},

{id:'seq-4', ch:'sequence', type:'mcq', lvl:'easy',
 q:'Kisi bhi positive numbers ke liye AM aur GM ke beech kya relation hota hai?',
 o:['AM &ge; GM','AM &le; GM','AM = GM hamesha','Koi relation nahi'], a:0,
 sol:'AM &ge; GM, aur equality sirf tab jab saare numbers barabar hon.'},

{id:'seq-5', ch:'sequence', type:'num', lvl:'medium',
 q:'AP me a = 5, d = 3 hai. Pehle 10 terms ka sum kitna hai?',
 ans:185, tol:0.01,
 sol:'S<sub>n</sub> = n/2[2a + (n&minus;1)d] = 5[10 + 27] = 185.'},

{id:'seq-6', ch:'sequence', type:'num', lvl:'medium',
 q:'GP 3, 6, 12, 24, ... ka 6th term kya hai?',
 ans:96, tol:0.01,
 sol:'a<sub>n</sub> = a r<sup>n&minus;1</sup> = 3 &times; 2<sup>5</sup> = 96.'},

/* ---------------- Quadratic Equations ---------------- */
{id:'quad-1', ch:'quadratic', type:'mcq', lvl:'easy',
 q:'x<sup>2</sup> &minus; 5x + 6 = 0 ke roots kya hain?',
 o:['2 aur 3','&minus;2 aur &minus;3','1 aur 6','&minus;1 aur 6'], a:0,
 sol:'(x&minus;2)(x&minus;3) = 0, to x = 2, 3. Check: sum 5, product 6.'},

{id:'quad-2', ch:'quadratic', type:'mcq', lvl:'easy',
 q:'ax<sup>2</sup> + bx + c = 0 ke roots &alpha;, &beta; ke liye &alpha; + &beta; kitna hota hai?',
 o:['&minus;b/a','b/a','c/a','&minus;c/a'], a:0,
 sol:'Sum of roots = &minus;b/a, product = c/a.'},

{id:'quad-3', ch:'quadratic', type:'num', lvl:'easy',
 q:'Agar roots 2 aur 3 hain, to equation x<sup>2</sup> &minus; 5x + 6 = 0 me roots ka sum kitna hai?',
 ans:5, tol:0.01,
 sol:'Sum = 2 + 3 = 5, jo &minus;b/a = 5 se match karta hai.'},

{id:'quad-4', ch:'quadratic', type:'mcq', lvl:'easy',
 q:'Real aur distinct roots ke liye discriminant (D) ki condition kya hai?',
 o:['D > 0','D = 0','D < 0','D &ge; 0'], a:0,
 sol:'D = b<sup>2</sup> &minus; 4ac. D > 0 &rArr; real distinct, D = 0 &rArr; real equal, D < 0 &rArr; imaginary.'},

{id:'quad-5', ch:'quadratic', type:'num', lvl:'medium',
 q:'x<sup>2</sup> &minus; 4x + 4 = 0 ka root kya hai?',
 ans:2, tol:0.01,
 sol:'D = 16 &minus; 16 = 0, to equal roots: x = 4/2 = 2.'},

{id:'quad-6', ch:'quadratic', type:'num', lvl:'medium',
 q:'Agar &alpha;, &beta; equation x<sup>2</sup> &minus; 7x + 12 = 0 ke roots hain, to &alpha;<sup>2</sup> + &beta;<sup>2</sup> kitna hai?',
 ans:25, tol:0.01,
 sol:'&alpha;+&beta; = 7, &alpha;&beta; = 12. &alpha;<sup>2</sup>+&beta;<sup>2</sup> = 7<sup>2</sup> &minus; 2(12) = 49 &minus; 24 = 25.'},

/* ---------------- Three Dimensional Geometry ---------------- */
{id:'td-1', ch:'threeD', type:'num', lvl:'easy',
 q:'Points (1, 2, 3) aur (4, 6, 3) ke beech ki doori kitni hai?',
 ans:5, tol:0.01,
 sol:'&radic;(3<sup>2</sup> + 4<sup>2</sup> + 0) = &radic;25 = 5.'},

{id:'td-2', ch:'threeD', type:'mcq', lvl:'easy',
 q:'z-axis ke along line ke direction cosines kya honge?',
 o:['(1, 0, 0)','(0, 1, 0)','(0, 0, 1)','(1, 1, 1)'], a:2,
 sol:'z-axis ki direction (0, 0, 1) hai, isliye DCs (0, 0, 1).'},

{id:'td-3', ch:'threeD', type:'num', lvl:'easy',
 q:'Point (1, 2, 2) ki origin se doori kitni hai?',
 ans:3, tol:0.01,
 sol:'&radic;(1 + 4 + 4) = 3.'},

{id:'td-4', ch:'threeD', type:'mcq', lvl:'easy',
 q:'Plane z = 0 kya hai?',
 o:['xy-plane','yz-plane','xz-plane','z-axis'], a:0,
 sol:'z = 0 par saare points ka z-coordinate zero hai, matlab xy-plane.'},

{id:'td-5', ch:'threeD', type:'num', lvl:'easy',
 q:'(1, 2, 3) aur (3, 4, 5) ke midpoint ke coordinates ka sum kitna hai?',
 ans:9, tol:0.01,
 sol:'Midpoint = (2, 3, 4). Sum = 9.'},

{id:'td-6', ch:'threeD', type:'mcq', lvl:'medium',
 q:'Do planes ke normals ka dot product zero ho to planes kaisi hoti hain?',
 o:['Perpendicular','Parallel','Coincident','Intersect karti hain par 45&deg; par'], a:0,
 sol:'Dot product zero &rArr; normals perpendicular &rArr; planes bhi perpendicular.'}
]);
window.QUESTIONS = (window.QUESTIONS || []).concat([
/* ---------------- Definite Integration ---------------- */
{id:'def-1', ch:'definite', type:'num', lvl:'easy',
 q:'&int;<sub>0</sub><sup>1</sup> x dx ka value kya hai? (decimal me)',
 ans:0.5, tol:0.01,
 sol:'[x<sup>2</sup>/2] 0 se 1 = 1/2 = 0.5.'},

{id:'def-2', ch:'definite', type:'num', lvl:'easy',
 q:'&int;<sub>0</sub><sup>&pi;/2</sup> sin x dx kitna hai?',
 ans:1, tol:0.01,
 sol:'[&minus;cos x] 0 se &pi;/2 = &minus;(0) + 1 = 1.'},

{id:'def-3', ch:'definite', type:'mcq', lvl:'easy',
 q:'&int;<sub>a</sub><sup>a</sup> f(x) dx kitna hota hai?',
 o:['Zero','f(a)','2f(a)','a'], a:0,
 sol:'Upper aur lower limit same ho to integral zero, chahe f kuch bhi ho.'},

{id:'def-4', ch:'definite', type:'num', lvl:'easy',
 q:'&int;<sub>0</sub><sup>1</sup> x<sup>2</sup> dx ka value kitna hai? (decimal, 2 jagah)',
 ans:0.33, tol:0.01,
 sol:'[x<sup>3</sup>/3] 0 se 1 = 1/3 &asymp; 0.33.'},

{id:'def-5', ch:'definite', type:'mcq', lvl:'medium',
 q:'Kaunsi property sahi hai?',
 o:['&int;<sub>0</sub><sup>a</sup> f(x)dx = &int;<sub>0</sub><sup>a</sup> f(a&minus;x)dx','&int;<sub>0</sub><sup>a</sup> f(x)dx = &int;<sub>0</sub><sup>a</sup> f(x+a)dx','&int;<sub>0</sub><sup>a</sup> f(x)dx = 2&int;<sub>0</sub><sup>a</sup> f(x)dx','&int;<sub>0</sub><sup>a</sup> f(x)dx = &minus;&int;<sub>0</sub><sup>a</sup> f(a&minus;x)dx'], a:0,
 sol:'x ko a&minus;x se replace karne par definite integral ki value nahi badalti. Ye king property hai.'},

{id:'def-6', ch:'definite', type:'num', lvl:'medium',
 q:'&int;<sub>0</sub><sup>2</sup> (2x + 1) dx kitna hai?',
 ans:6, tol:0.01,
 sol:'[x<sup>2</sup> + x] 0 se 2 = 4 + 2 = 6.'},

/* ---------------- Vector Algebra ---------------- */
{id:'vec-1', ch:'vectoralgebra', type:'mcq', lvl:'easy',
 q:'|&icirc; + &jcirc; + k&#770;| ka value kya hai?',
 o:['1','&radic;2','&radic;3','3'], a:2,
 sol:'Magnitude = &radic;(1+1+1) = &radic;3.'},

{id:'vec-2', ch:'vectoralgebra', type:'mcq', lvl:'easy',
 q:'Do non-zero vectors ke dot product zero hone ka matlab kya hai?',
 o:['Wo perpendicular hain','Wo parallel hain','Wo equal hain','Ek zero vector hai'], a:0,
 sol:'A&middot;B = |A||B|cos&theta;. Zero hone ke liye cos&theta; = 0, matlab &theta; = 90&deg;.'},

{id:'vec-3', ch:'vectoralgebra', type:'num', lvl:'easy',
 q:'a = 2&icirc; + 3&jcirc; aur b = &icirc; &minus; &jcirc;. a&middot;b kitna hai?',
 ans:-1, tol:0.01,
 sol:'(2)(1) + (3)(&minus;1) = 2 &minus; 3 = &minus;1.'},

{id:'vec-4', ch:'vectoralgebra', type:'mcq', lvl:'easy',
 q:'&icirc; &times; &jcirc; kis ke barabar hai?',
 o:['k&#770;','&minus;k&#770;','0','&icirc;'], a:0,
 sol:'Right hand rule se &icirc; &times; &jcirc; = k&#770;. (&jcirc; &times; &icirc; = &minus;k&#770;.)'},

{id:'vec-5', ch:'vectoralgebra', type:'num', lvl:'easy',
 q:'|3&icirc; + 4&jcirc;| kitna hai?',
 ans:5, tol:0.01,
 sol:'&radic;(9 + 16) = 5.'},

{id:'vec-6', ch:'vectoralgebra', type:'mcq', lvl:'medium',
 q:'Teen vectors coplanar hote hain jab unka scalar triple product?',
 o:['Zero ho','1 ho','Positive ho','Infinite ho'], a:0,
 sol:'[a b c] = 0 ka matlab teeno ek hi plane me hain (volume zero).'},

/* ---------------- Trigonometric Ratios ---------------- */
{id:'tr-1', ch:'trigratios', type:'mcq', lvl:'easy',
 q:'sin 30&deg; ka value kya hai?',
 o:['1/2','&radic;3/2','1/&radic;2','1'], a:0,
 sol:'sin 30&deg; = 1/2. (sin 45&deg; = 1/&radic;2, sin 60&deg; = &radic;3/2.)'},

{id:'tr-2', ch:'trigratios', type:'mcq', lvl:'easy',
 q:'sin<sup>2</sup>&theta; + cos<sup>2</sup>&theta; kitna hota hai?',
 o:['1','0','2','tan<sup>2</sup>&theta;'], a:0,
 sol:'Ye fundamental identity hai, har &theta; ke liye 1.'},

{id:'tr-3', ch:'trigratios', type:'num', lvl:'easy',
 q:'tan 45&deg; ka value kya hai?',
 ans:1, tol:0.01,
 sol:'tan 45&deg; = sin45/cos45 = 1.'},

{id:'tr-4', ch:'trigratios', type:'mcq', lvl:'easy',
 q:'sin(90&deg; &minus; &theta;) kis ke barabar hai?',
 o:['cos &theta;','sin &theta;','&minus;cos &theta;','tan &theta;'], a:0,
 sol:'Complementary angle: sin(90&deg;&minus;&theta;) = cos&theta;.'},

{id:'tr-5', ch:'trigratios', type:'num', lvl:'medium',
 q:'sin 15&deg; cos 15&deg; ka value kitna hai? (decimal)',
 ans:0.25, tol:0.01,
 sol:'2 sin&theta; cos&theta; = sin2&theta; &rArr; sin15 cos15 = &frac12; sin30&deg; = &frac12; &times; &frac12; = 0.25.'},

{id:'tr-6', ch:'trigratios', type:'mcq', lvl:'medium',
 q:'cos 2&theta; ka formula kaunsa sahi hai?',
 o:['1 &minus; 2sin<sup>2</sup>&theta;','2sin<sup>2</sup>&theta; &minus; 1','1 + 2sin<sup>2</sup>&theta;','2cos<sup>2</sup>&theta; + 1'], a:0,
 sol:'cos2&theta; = 1 &minus; 2sin<sup>2</sup>&theta; = 2cos<sup>2</sup>&theta; &minus; 1 = cos<sup>2</sup>&theta; &minus; sin<sup>2</sup>&theta;.'},

/* ---------------- Trigonometric Equations ---------------- */
{id:'te-1', ch:'trigeq', type:'mcq', lvl:'easy',
 q:'sin x = 0 ka general solution kya hai?',
 o:['x = n&pi;','x = 2n&pi;','x = (2n+1)&pi;/2','x = n&pi;/2'], a:0,
 sol:'sin x zero hota hai x = 0, &pi;, 2&pi;, ... par, matlab x = n&pi;, n &isin; Z.'},

{id:'te-2', ch:'trigeq', type:'num', lvl:'medium',
 q:'2 sin x = 1 ke [0, 2&pi;) me kitne solutions hain?',
 ans:2, tol:0.01,
 sol:'sin x = 1/2 &rArr; x = &pi;/6 aur 5&pi;/6. Do solutions.'},

{id:'te-3', ch:'trigeq', type:'mcq', lvl:'easy',
 q:'cos x = 0 ka general solution kya hai?',
 o:['x = (2n+1)&pi;/2','x = n&pi;','x = 2n&pi;','x = n&pi;/4'], a:0,
 sol:'cos x zero hota hai &pi;/2, 3&pi;/2, ... par, matlab x = (2n+1)&pi;/2.'},

{id:'te-4', ch:'trigeq', type:'mcq', lvl:'medium',
 q:'tan x = 1 ka general solution kya hai?',
 o:['x = n&pi; + &pi;/4','x = 2n&pi; + &pi;/4','x = n&pi; &minus; &pi;/4','x = n&pi;/2 + &pi;/4'], a:0,
 sol:'tan ka period &pi; hai, isliye x = n&pi; + &pi;/4.'},

{id:'te-5', ch:'trigeq', type:'num', lvl:'medium',
 q:'sin<sup>2</sup>x = 1 ke [0, 2&pi;] me kitne solutions hain?',
 ans:2, tol:0.01,
 sol:'sin x = &plusmn;1 &rArr; x = &pi;/2 aur 3&pi;/2. Do solutions.'},

{id:'te-6', ch:'trigeq', type:'mcq', lvl:'medium',
 q:'sin x = cos x ka [0, 2&pi;) me solution kaunsa hai?',
 o:['&pi;/4 aur 5&pi;/4','&pi;/6 aur 5&pi;/6','&pi;/3 aur 4&pi;/3','Sirf &pi;/4'], a:0,
 sol:'tan x = 1 &rArr; x = &pi;/4 aur &pi;/4 + &pi; = 5&pi;/4.'}
]);
window.QUESTIONS = (window.QUESTIONS || []).concat([
/* ---------------- Matrices (round 2) ---------------- */
{id:'mat-7', ch:'matrices', type:'mcq', lvl:'medium',
 q:'Ek 3&times;3 skew-symmetric matrix ka trace kya hota hai?',
 o:['0','1','3','Matrix par depend karta hai'], a:0,
 sol:'Skew-symmetric me a<sub>ii</sub> = &minus;a<sub>ii</sub>, to har diagonal element zero. Isliye trace 0.'},

{id:'mat-8', ch:'matrices', type:'mcq', lvl:'easy',
 q:'A = [[0, 1], [1, 0]]. A<sup>2</sup> kya hai?',
 o:['A','I (identity)','Zero matrix','2A'], a:1,
 sol:'A<sup>2</sup> = [[0+1, 0+0], [0+0, 1+0]] = [[1,0],[0,1]] = I.'},

{id:'mat-9', ch:'matrices', type:'num', lvl:'medium',
 q:'A = [[1, 2], [3, 4]]. adj A ka trace kitna hai?',
 ans:5, tol:0.01,
 sol:'adj [[1,2],[3,4]] = [[4, &minus;2], [&minus;3, 1]]. Trace = 4 + 1 = 5. (2&times;2 me adj ka trace hamesha A ke trace ke barabar hota hai.)'},

{id:'mat-10', ch:'matrices', type:'mcq', lvl:'medium',
 q:'Agar do non-zero matrices A aur B ke liye AB = O ho, to kya keh sakte hain?',
 o:['A ya B me se koi ek zero hona hi chahiye','A aur B dono non-zero ho sakti hain','A = B','AB = BA hoga'], a:1,
 sol:'Zero divisors exist karte hain: jaise A = [[1,0],[0,0]], B = [[0,0],[1,0]] ka product zero hai, dono non-zero hone ke bawajood.'},

{id:'mat-11', ch:'matrices', type:'num', lvl:'medium',
 q:'Matrix [[1, 2], [2, 4]] ka rank kitna hai?',
 ans:1, tol:0.01,
 sol:'Doosri row pehli ki 2 guna hai, to dono rows dependent hain. Sirf ek independent row bachi, rank = 1.'},

{id:'mat-12', ch:'matrices', type:'mcq', lvl:'easy',
 q:'(A + B)<sup>T</sup> kis ke barabar hai?',
 o:['A<sup>T</sup> + B<sup>T</sup>','A<sup>T</sup> &minus; B<sup>T</sup>','A<sup>T</sup>B<sup>T</sup>','AB'], a:0,
 sol:'Transpose sum par distribute karta hai: (A + B)<sup>T</sup> = A<sup>T</sup> + B<sup>T</sup>. (Product me order ulta hota hai: (AB)<sup>T</sup> = B<sup>T</sup>A<sup>T</sup>.)'},

/* ---------------- Determinants (round 2) ---------------- */
{id:'det-7', ch:'determinants', type:'num', lvl:'medium',
 q:'A ek 2&times;2 matrix hai jiska |A| = 5 hai. |A<sup>&minus;1</sup>| kitna hai? (decimal)',
 ans:0.2, tol:0.01,
 sol:'A A<sup>&minus;1</sup> = I &rArr; |A||A<sup>&minus;1</sup>| = 1 &rArr; |A<sup>&minus;1</sup>| = 1/5 = 0.2.'},

{id:'det-8', ch:'determinants', type:'mcq', lvl:'easy',
 q:'Upper triangular matrix ka determinant kis ke barabar hota hai?',
 o:['Diagonal elements ka product','Diagonal elements ka sum','Zero','Trace ka square'], a:0,
 sol:'Triangular matrix me sirf diagonal ka product bachta hai, baaki terms zero ho jate hain.'},

{id:'det-9', ch:'determinants', type:'num', lvl:'easy',
 q:'|2 3; 1 4| ka value kya hai?',
 ans:5, tol:0.01,
 sol:'(2)(4) &minus; (3)(1) = 8 &minus; 3 = 5.'},

{id:'det-10', ch:'determinants', type:'mcq', lvl:'easy',
 q:'Kisi determinant ki ek row ko 3 se multiply karein to determinant par kya asar hota hai?',
 o:['Determinant 3 guna ho jata hai','Determinant 9 guna','Koi asar nahi','Determinant 1/3 ho jata hai'], a:0,
 sol:'Ek row (ya column) ko k se multiply karne par determinant k guna hota hai. Isliye 3 guna.'},

{id:'det-11', ch:'determinants', type:'num', lvl:'medium',
 q:'Triangle ke vertices (0,0), (4,0), (0,3) hain. Uska area kitna hai?',
 ans:6, tol:0.01,
 sol:'Area = &frac12;|x<sub>1</sub>(y<sub>2</sub>&minus;y<sub>3</sub>) + x<sub>2</sub>(y<sub>3</sub>&minus;y<sub>1</sub>) + x<sub>3</sub>(y<sub>1</sub>&minus;y<sub>2</sub>)| = &frac12;|0 + 4(3) + 0| = 6.'},

{id:'det-12', ch:'determinants', type:'mcq', lvl:'easy',
 q:'Agar |A| = 0 ho to A kaisi matrix hai?',
 o:['Singular, inverse exist nahi karta','Identity','Symmetric','Orthogonal'], a:0,
 sol:'Determinant zero &rArr; singular &rArr; inverse nahi hota, kyunki A<sup>&minus;1</sup> = adj A/|A| me division by zero aata hai.'},

/* ---------------- Sequence & Series (round 2) ---------------- */
{id:'seq-7', ch:'sequence', type:'num', lvl:'medium',
 q:'AP 3, 7, 11, ... ka kaunsa term 99 hai?',
 ans:25, tol:0.01,
 sol:'a<sub>n</sub> = 3 + (n&minus;1)4 = 99 &rArr; (n&minus;1) = 24 &rArr; n = 25.'},

{id:'seq-8', ch:'sequence', type:'mcq', lvl:'easy',
 q:'Pehle n odd numbers ka sum kis ke barabar hai?',
 o:['n<sup>2</sup>','n(n+1)/2','2n','n<sup>3</sup>'], a:0,
 sol:'1 + 3 + 5 + ... + (2n&minus;1) = n<sup>2</sup>.'},

{id:'seq-9', ch:'sequence', type:'num', lvl:'medium',
 q:'Ek GP ka teesra term 12 aur paanchva term 48 hai. Common ratio (positive) kitna hai?',
 ans:2, tol:0.01,
 sol:'ar<sup>2</sup> = 12, ar<sup>4</sup> = 48. Divide karo: r<sup>2</sup> = 4 &rArr; r = 2.'},

{id:'seq-10', ch:'sequence', type:'num', lvl:'easy',
 q:'1 + 1/2 + 1/4 + 1/8 + ... ka sum kitna hai?',
 ans:2, tol:0.01,
 sol:'a = 1, r = 1/2, S = a/(1&minus;r) = 1/(1/2) = 2.'},

{id:'seq-11', ch:'sequence', type:'mcq', lvl:'easy',
 q:'Agar a, b, c AP me hain to kya sahi hai?',
 o:['2b = a + c','b<sup>2</sup> = ac','b = a + c','a + b + c = 0'], a:0,
 sol:'AP me beech ka term dono ka average hota hai: b = (a+c)/2 &rArr; 2b = a + c. (b<sup>2</sup> = ac GP ki baat hai.)'},

{id:'seq-12', ch:'sequence', type:'num', lvl:'medium',
 q:'AP me a = 1, d = 2. Pehle 10 terms ka sum kitna hai?',
 ans:100, tol:0.01,
 sol:'S = 10/2[2(1) + 9(2)] = 5(2 + 18) = 100.'},

/* ---------------- Mole Concept (round 2) ---------------- */
{id:'mole-7', ch:'mole', type:'num', lvl:'medium',
 q:'4.4 g CO<sub>2</sub> me kitne molecules honge? (10<sup>22</sup> me answer, 2 decimal tak)',
 ans:6.02, tol:0.05,
 sol:'4.4/44 = 0.1 mol. Molecules = 0.1 &times; 6.022&times;10<sup>23</sup> = 6.022&times;10<sup>22</sup>.'},

{id:'mole-8', ch:'mole', type:'num', lvl:'easy',
 q:'CaCO<sub>3</sub> ka molar mass kitna hai? (g/mol, Ca = 40, C = 12, O = 16)',
 ans:100, tol:0.01,
 sol:'40 + 12 + 3(16) = 100 g/mol.'},

{id:'mole-9', ch:'mole', type:'mcq', lvl:'easy',
 q:'STP par kisi bhi ideal gas ke 1 mole ka volume kitna hota hai?',
 o:['22.4 L','11.2 L','24 L','1 L'], a:0,
 sol:'STP (273 K, 1 bar/1 atm) par molar volume 22.4 L.'},

{id:'mole-10', ch:'mole', type:'mcq', lvl:'medium',
 q:'NH<sub>3</sub> me nitrogen ka mass percentage kitna hai? (N = 14, H = 1)',
 o:['82.4%','17.6%','50%','75%'], a:0,
 sol:'Molar mass 17. N ka hissa = 14/17 = 0.8235 = 82.4%.'},

{id:'mole-11', ch:'mole', type:'num', lvl:'easy',
 q:'250 mL 2 M HCl solution me kitne mole HCl hain? (decimal)',
 ans:0.5, tol:0.01,
 sol:'n = M &times; V(L) = 2 &times; 0.25 = 0.5 mol.'},

{id:'mole-12', ch:'mole', type:'mcq', lvl:'medium',
 q:'Inme se kis 1 g sample me atoms ki sankhya sabse zyada hai?',
 o:['H<sub>2</sub>','O<sub>2</sub>','N<sub>2</sub>','CO<sub>2</sub>'], a:0,
 sol:'1 g H<sub>2</sub> = 0.5 mol = 1 mol atoms. 1 g O<sub>2</sub> = 0.031 mol = 0.0625 mol atoms. Halka molecule zyada mole deta hai, isliye H<sub>2</sub>.'},

/* ---------------- Periodic Table (round 2) ---------------- */
{id:'per-7', ch:'periodic', type:'mcq', lvl:'easy',
 q:'Li, Na, K, Rb me sabse bada atomic radius kiski hai?',
 o:['Li','Na','K','Rb'], a:3,
 sol:'Group me neeche jane par n badhta hai, isliye size badhta hai. Rb sabse bada.'},

{id:'per-8', ch:'periodic', type:'num', lvl:'easy',
 q:'Atomic number 20 wala element kis period me hai?',
 ans:4, tol:0.01,
 sol:'Z = 20 &rArr; [Ar]4s<sup>2</sup>. Sabse bahar 4s hai, isliye period 4 (aur group 2, calcium).'},

{id:'per-9', ch:'periodic', type:'mcq', lvl:'easy',
 q:'Periodic table me sabse electronegative element kaunsa hai?',
 o:['O','F','Cl','N'], a:1,
 sol:'Fluorine ki electronegativity 3.98 hai, sabse zyada.'},

{id:'per-10', ch:'periodic', type:'mcq', lvl:'easy',
 q:'Ek period me left se right jane par metallic character kya hota hai?',
 o:['Ghatta hai','Badhta hai','Same rehta hai','Pehle badhta phir ghatta'], a:0,
 sol:'Left me metals, right me non-metals. Isliye period me left se right metallic character ghatta hai.'},

{id:'per-11', ch:'periodic', type:'num', lvl:'easy',
 q:'Atomic number 10 wala element kis group me hai?',
 ans:18, tol:0.01,
 sol:'Z = 10 &rArr; 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>, neon. Noble gas, group 18.'},

{id:'per-12', ch:'periodic', type:'mcq', lvl:'medium',
 q:'Group me upar se neeche jane par ionization enthalpy kya hoti hai?',
 o:['Ghatti hai','Badhti hai','Same rehti hai','Zero ho jati hai'], a:0,
 sol:'Neeche jane par size badhta hai aur outer electron nucleus se door ho jata hai, isliye nikalna aasan hota hai: IE ghatti hai.'},

/* ---------------- Geometrical Optics (round 2) ---------------- */
{id:'opt-7', ch:'optics', type:'mcq', lvl:'easy',
 q:'Plane mirror ka magnification kitna hota hai?',
 o:['+1','&minus;1','0','2'], a:0,
 sol:'Image size object ke barabar aur seedhi hoti hai, isliye m = +1.'},

{id:'opt-8', ch:'optics', type:'num', lvl:'easy',
 q:'20 cm focal length wale convex lens ki power kitni hai? (dioptre me)',
 ans:5, tol:0.01,
 sol:'P = 100/f(cm) = 100/20 = 5 D.'},

{id:'opt-9', ch:'optics', type:'mcq', lvl:'easy',
 q:'Light jab hawa se kaanch me jati hai to kya hoti hai?',
 o:['Speed ghatti hai, wavelength ghatti hai','Speed badhti hai','Frequency badhti hai','Kuch nahi badalta'], a:0,
 sol:'v = c/n, kaanch me n > 1 to speed ghatti hai. Frequency same rehti hai, isliye wavelength bhi ghatti hai.'},

{id:'opt-10', ch:'optics', type:'mcq', lvl:'medium',
 q:'+10 cm aur &minus;10 cm focal length ke do thin lenses contact me rakhe hain. Combination ki power kya hogi?',
 o:['Zero','20 D','5 D','&minus;20 D'], a:0,
 sol:'P = 100/10 + 100/(&minus;10) = 10 &minus; 10 = 0. Combination ki focal length infinite, matlab wo na converge karta hai na diverge.'},

{id:'opt-11', ch:'optics', type:'num', lvl:'hard',
 q:'Concave mirror ki focal length 10 cm hai. Object mirror se 15 cm door hai. Image mirror se kitni door banti hai? (cm me)',
 ans:30, tol:0.01,
 sol:'1/v + 1/u = 1/f, u = &minus;15, f = &minus;10: 1/v = &minus;1/10 + 1/15 = &minus;1/30 &rArr; v = &minus;30 cm. Image 30 cm saamne, real aur inverted.'},

{id:'opt-12', ch:'optics', type:'mcq', lvl:'medium',
 q:'Concave lens se bani image hamesha kaisi hoti hai (real object ke liye)?',
 o:['Virtual, seedhi aur chhoti','Real aur inverted','Real aur badi','Virtual aur badi'], a:0,
 sol:'Concave lens diverge karta hai, isliye image hamesha virtual, erect aur diminished banti hai.'}
]);
window.QUESTIONS = (window.QUESTIONS || []).concat([
/* ---------------- Permutations & Combinations (round 2) ---------------- */
{id:'pc-7', ch:'pc', type:'num', lvl:'medium',
 q:'5 boys aur 3 girls ek line me kitne tarike se khade ho sakte hain agar saari girls saath rahein?',
 ans:4320, tol:0.01,
 sol:'Girls ko ek block maano: 6 units (5 boys + 1 block) = 6! tarike, aur block ke andar 3! tarike. 720 &times; 6 = 4320.'},

{id:'pc-8', ch:'pc', type:'mcq', lvl:'easy',
 q:'<sup>n</sup>P<sub>r</sub> kis ke barabar hai?',
 o:['n!/(n&minus;r)!','n!/r!','n!/(r!(n&minus;r)!)','n<sup>r</sup>'], a:0,
 sol:'Permutation me order matter karta hai: <sup>n</sup>P<sub>r</sub> = n!/(n&minus;r)!. Combination me r! se divide karte hain.'},

{id:'pc-9', ch:'pc', type:'num', lvl:'easy',
 q:'Ek 4-letter word ke letters se kitne arrangements banenge agar saare letters different hon?',
 ans:24, tol:0.01,
 sol:'4! = 24.'},

{id:'pc-10', ch:'pc', type:'mcq', lvl:'medium',
 q:'Ek 5-question true/false test ke kitne different answer patterns possible hain?',
 o:['2<sup>5</sup>','5<sup>2</sup>','5!','2&times;5'], a:0,
 sol:'Har question ke 2 options, 5 questions: 2<sup>5</sup> = 32.'},

{id:'pc-11', ch:'pc', type:'num', lvl:'medium',
 q:'Ek committee me 6 logon me se 2 chunne hain. Kitne tarike?',
 ans:15, tol:0.01,
 sol:'<sup>6</sup>C<sub>2</sub> = 15.'},

{id:'pc-12', ch:'pc', type:'mcq', lvl:'medium',
 q:'Ek bag me 5 red aur 4 blue balls hain. 1 red aur 1 blue nikalne ke kitne tarike hain?',
 o:['20','9','45','5'], a:0,
 sol:'5 &times; 4 = 20 (independent choices, isliye multiply).'},

/* ---------------- Units & Dimensions (round 2) ---------------- */
{id:'units-7', ch:'units', type:'mcq', lvl:'easy',
 q:'Impulse ka dimensional formula kya hai?',
 o:['[M L T<sup>-1</sup>]','[M L T<sup>-2</sup>]','[M L<sup>2</sup> T<sup>-1</sup>]','[M T<sup>-1</sup>]'], a:0,
 sol:'Impulse = force &times; time = [M L T<sup>-2</sup>][T] = [M L T<sup>-1</sup>], jo momentum ke barabar hai.'},

{id:'units-8', ch:'units', type:'num', lvl:'medium',
 q:'Ek cube ka side 2.0 cm hai. Uska volume SI (m<sup>3</sup>) me kitna hai? (10<sup>-6</sup> m<sup>3</sup> me answer)',
 ans:8, tol:0.01,
 sol:'Volume = (0.02 m)<sup>3</sup> = 8&times;10<sup>-6</sup> m<sup>3</sup>.'},

{id:'units-9', ch:'units', type:'mcq', lvl:'easy',
 q:'Dimensionless quantity kaunsi hai?',
 o:['Strain','Force','Pressure','Momentum'], a:0,
 sol:'Strain = change in length / original length, dono length, to ratio dimensionless hai.'},

{id:'units-10', ch:'units', type:'mcq', lvl:'medium',
 q:'Kisi measurement me systematic error ka kya effect hota hai?',
 o:['Result ek hi taraf shift ho jata hai','Errors random tarike se failte hain','Error zero ho jata hai','Sirf precision ghatti hai'], a:0,
 sol:'Systematic error (kharab instrument, zero error) hamesha ek hi direction me hota hai. Random error idhar-udhar hota hai aur average se kam hota hai.'},

{id:'units-11', ch:'units', type:'num', lvl:'medium',
 q:'Ek rod ki length 5 measurements se 2.01, 2.02, 2.00, 2.03, 2.04 cm mili. Mean length kitni hai? (cm, 2 decimal)',
 ans:2.02, tol:0.01,
 sol:'Sum = 10.10 cm, mean = 10.10/5 = 2.02 cm.'},

{id:'units-12', ch:'units', type:'mcq', lvl:'easy',
 q:'1 N kis ke barabar hai?',
 o:['1 kg m/s<sup>2</sup>','1 kg m/s','1 kg m<sup>2</sup>/s<sup>2</sup>','1 g cm/s<sup>2</sup>'], a:0,
 sol:'F = ma, isliye 1 N = 1 kg &times; 1 m/s<sup>2</sup>.'},

/* ---------------- Kinematics (round 2) ---------------- */
{id:'kin-7', ch:'kinematics', type:'num', lvl:'medium',
 q:'Ek car 0 se 20 m/s tak 4 s me uniformly accelerate karti hai. Acceleration kitna hai? (m/s<sup>2</sup>)',
 ans:5, tol:0.01,
 sol:'a = (v &minus; u)/t = 20/4 = 5 m/s<sup>2</sup>.'},

{id:'kin-8', ch:'kinematics', type:'mcq', lvl:'medium',
 q:'Kisi particle ke liye displacement-time graph ek parabola hai. Uska acceleration kaisa hai?',
 o:['Constant','Zero','Badhta hua','Ghatta hua'], a:0,
 sol:'s = ut + &frac12;at<sup>2</sup> parabola deta hai jab a constant ho. Isliye uniform acceleration.'},

{id:'kin-9', ch:'kinematics', type:'num', lvl:'medium',
 q:'Ek stone 45 m unchi building se gira diya jata hai (g = 10 m/s<sup>2</sup>). Zameen par pahunchne me kitna time lagega? (s)',
 ans:3, tol:0.01,
 sol:'h = &frac12;gt<sup>2</sup> &rArr; 45 = 5t<sup>2</sup> &rArr; t = 3 s.'},

{id:'kin-10', ch:'kinematics', type:'mcq', lvl:'medium',
 q:'Projectile ke highest point par velocity ka kya hota hai?',
 o:['Sirf horizontal component bachta hai','Zero ho jati hai','Sirf vertical component bachta hai','Dono components barabar hote hain'], a:0,
 sol:'Highest point par vertical velocity zero ho jati hai, horizontal (u cos&theta;) bani rehti hai.'},

{id:'kin-11', ch:'kinematics', type:'num', lvl:'medium',
 q:'Ek body 10 m/s se chalti hai aur 2 m/s<sup>2</sup> se 3 s tak accelerate karti hai. Final velocity? (m/s)',
 ans:16, tol:0.01,
 sol:'v = u + at = 10 + 6 = 16 m/s.'},

{id:'kin-12', ch:'kinematics', type:'mcq', lvl:'easy',
 q:'Distance aur displacement ke baare me kya sahi hai?',
 o:['Displacement ka magnitude distance se bada nahi ho sakta','Distance hamesha displacement se chhoti hoti hai','Dono hamesha barabar hote hain','Displacement scalar hai'], a:0,
 sol:'Seedhi line ki doori (displacement ka magnitude) actual raaste (distance) se zyada nahi ho sakti. Displacement vector hai.'},

/* ---------------- Newton's Laws of Motion (round 2) ---------------- */
{id:'nlm-7', ch:'nlm', type:'num', lvl:'easy',
 q:'5 kg ke block par 15 N ka net force lagta hai. Acceleration? (m/s<sup>2</sup>)',
 ans:3, tol:0.01,
 sol:'a = F/m = 15/5 = 3 m/s<sup>2</sup>.'},

{id:'nlm-8', ch:'nlm', type:'mcq', lvl:'medium',
 q:'Ek body constant velocity se chal rahi hai. Us par net force kya hai?',
 o:['Zero','Constant non-zero','Badhta hua','Velocity ke opposite'], a:0,
 sol:'Constant velocity &rArr; acceleration zero &rArr; net force zero. (Yehi Newton ka first law hai.)'},

{id:'nlm-9', ch:'nlm', type:'num', lvl:'medium',
 q:'2 kg aur 3 kg ke blocks ko 10 N se push kiya jata hai (frictionless, ek doosre se chipke hue). Common acceleration? (m/s<sup>2</sup>)',
 ans:2, tol:0.01,
 sol:'a = F/(m<sub>1</sub>+m<sub>2</sub>) = 10/5 = 2 m/s<sup>2</sup>.'},

{id:'nlm-10', ch:'nlm', type:'mcq', lvl:'medium',
 q:'Lift jab constant velocity se upar ja rahi ho to usme khade aadmi ka apparent weight kya hota hai?',
 o:['Actual weight ke barabar','Actual se zyada','Actual se kam','Zero'], a:0,
 sol:'Constant velocity &rArr; a = 0 &rArr; N = mg. Sirf acceleration se apparent weight badalta hai, velocity se nahi.'},

{id:'nlm-11', ch:'nlm', type:'num', lvl:'hard',
 q:'10 kg ke block ko 30&deg; ke frictionless incline par upar dhakelne ke liye kitna force chahiye (constant speed ke liye)? (N, g = 10, sin30 = 0.5)',
 ans:50, tol:0.01,
 sol:'Constant speed &rArr; net force zero. F = mg sin&theta; = 10 &times; 10 &times; 0.5 = 50 N.'},

{id:'nlm-12', ch:'nlm', type:'mcq', lvl:'easy',
 q:'Newton ka second law kya kehta hai?',
 o:['F = dp/dt','F = ma sirf jab mass constant ho, aur F = dp/dt generally','Action = reaction','Body rest me rehti hai jab tak force na lage'], a:0,
 sol:'Asli statement momentum ke rate of change ki hai: F = dp/dt. F = ma usi ka special case hai jab mass constant ho.'},

/* ---------------- Friction (round 2) ---------------- */
{id:'fric-7', ch:'friction', type:'num', lvl:'medium',
 q:'10 kg ke block ko horizontal floor par constant speed se kheenchne ke liye 20 N chahiye (g = 10). &mu;<sub>k</sub> kitna hai? (decimal)',
 ans:0.2, tol:0.01,
 sol:'Constant speed &rArr; friction = applied = 20 N. &mu; = 20/(10&times;10) = 0.2.'},

{id:'fric-8', ch:'friction', type:'mcq', lvl:'easy',
 q:'Rolling friction sliding friction se chhota kyun hota hai?',
 o:['Contact area kam hota hai aur deformation kam hoti hai','Weight kam ho jata hai','Normal force zero ho jata hai','Surface smooth ho jati hai'], a:0,
 sol:'Rolling me contact point continuously badalta hai aur deformation bahut kam hoti hai, isliye energy loss kam. Isi liye wheels use hote hain.'},

{id:'fric-9', ch:'friction', type:'num', lvl:'hard',
 q:'Ek block 30&deg; incline par ruk kar fisalne lagta hai. &mu;<sub>s</sub> kitna hai? (2 decimal)',
 ans:0.58, tol:0.02,
 sol:'Angle of repose par &mu;<sub>s</sub> = tan&theta; = tan30&deg; = 0.577 &asymp; 0.58.'},

{id:'fric-10', ch:'friction', type:'mcq', lvl:'medium',
 q:'Static friction ki direction kya hoti hai?',
 o:['Applied force ke opposite','Motion ke along','Hamesha neeche','Normal ke along'], a:0,
 sol:'Static friction lagne wale force ko rokne ke liye uske opposite lagta hai, jitna zaroori ho utna hi (self-adjusting).'},

{id:'fric-11', ch:'friction', type:'num', lvl:'medium',
 q:'5 kg ka block 20 m/s se fisalta hai, &mu;<sub>k</sub> = 0.4 (g = 10). Rukne me kitna time lagega? (s)',
 ans:5, tol:0.01,
 sol:'a = &mu;g = 4 m/s<sup>2</sup>. t = u/a = 20/4 = 5 s.'},

{id:'fric-12', ch:'friction', type:'mcq', lvl:'medium',
 q:'Friction kis par depend karta hai?',
 o:['Surface ki nature aur normal force par','Sirf contact area par','Sirf weight par','Sirf velocity par'], a:0,
 sol:'f = &mu;N. &mu; surface ki nature par, N normal force par. Contact area par (usually) nahi.'},

/* ---------------- Statistics (round 2) ---------------- */
{id:'stat-7', ch:'statistics', type:'num', lvl:'easy',
 q:'Data 4, 8, 6, 10, 12 ka mean kitna hai?',
 ans:8, tol:0.01,
 sol:'Sum = 40, n = 5, mean = 8.'},

{id:'stat-8', ch:'statistics', type:'num', lvl:'medium',
 q:'Data 1, 3, 5, 7, 9 ka standard deviation kitna hai? (2 decimal)',
 ans:2.83, tol:0.02,
 sol:'Mean = 5. Deviations ka square: 16, 4, 0, 4, 16 = 40. Variance = 8, SD = &radic;8 = 2.828 &asymp; 2.83.'},

{id:'stat-9', ch:'statistics', type:'mcq', lvl:'easy',
 q:'Median nikalne ke liye data ko kya karna padta hai?',
 o:['Ascending ya descending order me arrange karna','Sirf average nikalna','Sabse badi value dekhna','Duplicate hatana'], a:0,
 sol:'Median beech ki value hai, isliye pehle data ko order me lagana padta hai.'},

{id:'stat-10', ch:'statistics', type:'mcq', lvl:'medium',
 q:'Agar har observation me 5 add kar dein to mean par kya asar hoga?',
 o:['Mean bhi 5 badh jayega','Mean same rahega','Mean 5 guna ho jayega','Mean 5 kam ho jayega'], a:0,
 sol:'Mean shift hota hai: naya mean = purana mean + 5. (Standard deviation same rehta hai.)'},

{id:'stat-11', ch:'statistics', type:'num', lvl:'medium',
 q:'Data 2, 3, 3, 4, 4, 4, 5, 5 ka mode kitna hai?',
 ans:4, tol:0.01,
 sol:'4 sabse zyada baar (3 baar) aaya hai, isliye mode 4.'},

{id:'stat-12', ch:'statistics', type:'mcq', lvl:'medium',
 q:'Variance ki unit kya hoti hai?',
 o:['Data ki unit ka square','Data ki unit','Koi unit nahi','Data ki unit ka square root'], a:0,
 sol:'Variance deviations ke square ka average hai, isliye unit bhi square hoti hai. SD wapas original unit me hota hai.'},

/* ---------------- Sets (round 2) ---------------- */
{id:'set-7', ch:'sets', type:'num', lvl:'medium',
 q:'Ek class me 40 students hain, 25 cricket khelte hain, 20 football, aur 10 dono. Kitne koi bhi khel nahi khelte?',
 ans:5, tol:0.01,
 sol:'Union = 25 + 20 &minus; 10 = 35. Koi nahi = 40 &minus; 35 = 5.'},

{id:'set-8', ch:'sets', type:'mcq', lvl:'easy',
 q:'A &cup; A<sup>c</sup> kis ke barabar hota hai?',
 o:['Universal set','Empty set','A','A<sup>c</sup>'], a:0,
 sol:'Koi bhi element ya to A me hai ya A me nahi, isliye union universal set hota hai.'},

{id:'set-9', ch:'sets', type:'num', lvl:'medium',
 q:'Set A me 3 elements aur B me 4 elements hain. A&times;B me kitne elements honge?',
 ans:12, tol:0.01,
 sol:'Cartesian product me n(A) &times; n(B) elements = 12 ordered pairs.'},

{id:'set-10', ch:'sets', type:'mcq', lvl:'medium',
 q:'A &sube; B hone ka matlab kya hai?',
 o:['A ka har element B me hai','B ka har element A me hai','A aur B barabar hain','A aur B disjoint hain'], a:0,
 sol:'Subset ka matlab: A ka har element B me bhi hai. Barabar hona zaroori nahi.'},

{id:'set-11', ch:'sets', type:'num', lvl:'easy',
 q:'n(A) = 10, n(B) = 8 aur A, B disjoint hain. n(A &cup; B) kitna hai?',
 ans:18, tol:0.01,
 sol:'Disjoint me intersection zero, isliye union = 10 + 8 = 18.'},

{id:'set-12', ch:'sets', type:'mcq', lvl:'easy',
 q:'Empty set ke kitne subsets hote hain?',
 o:['1','0','2','Infinite'], a:0,
 sol:'Empty set ka sirf ek subset hota hai: khud empty set. (Power set = {&phi;}, isliye 2<sup>0</sup> = 1.)'}
]);
window.QUESTIONS = (window.QUESTIONS || []).concat([
/* ---------------- Electrostatics (round 2) ---------------- */
{id:'elec-7', ch:'electrostatics', type:'num', lvl:'medium',
 q:'2 &mu;C ke point charge se 30 cm door electric potential kitna hai? (V me, k = 9&times;10<sup>9</sup>)',
 ans:60000, tol:1,
 sol:'V = kq/r = 9&times;10<sup>9</sup> &times; 2&times;10<sup>-6</sup> / 0.3 = 6&times;10<sup>4</sup> V.'},

{id:'elec-8', ch:'electrostatics', type:'mcq', lvl:'easy',
 q:'Electric field lines ek doosre ko intersect kyun nahi karti?',
 o:['Intersection par do directions ka field matlab hota, jo possible nahi','Wo seedhi hoti hain','Wo hamesha parallel hoti hain','Unme energy nahi hoti'], a:0,
 sol:'Har point par field ki ek hi direction hoti hai. Intersection ka matlab ek point par do directions, jo impossible hai.'},

{id:'elec-9', ch:'electrostatics', type:'num', lvl:'easy',
 q:'2 &mu;F aur 3 &mu;F ke capacitors parallel me jude hain. Equivalent capacitance? (&mu;F me)',
 ans:5, tol:0.01,
 sol:'Parallel me capacitance add hoti hai: 2 + 3 = 5 &mu;F.'},

{id:'elec-10', ch:'electrostatics', type:'mcq', lvl:'medium',
 q:'Uniform electric field me rakhe electric dipole par kya lagta hai?',
 o:['Torque lagta hai par net force zero','Net force lagta hai par torque zero','Dono lagte hain','Kuch nahi lagta'], a:0,
 sol:'Dono charges par barabar aur ulti force lagti hai, isliye net force zero, par unke beech separation se torque banta hai (&tau; = pE sin&theta;).'},

{id:'elec-11', ch:'electrostatics', type:'num', lvl:'easy',
 q:'2 C charge ko 10 V potential difference ke through le jane me kitna work hota hai? (J me)',
 ans:20, tol:0.01,
 sol:'W = qV = 2 &times; 10 = 20 J.'},

{id:'elec-12', ch:'electrostatics', type:'mcq', lvl:'easy',
 q:'Charged spherical shell ke andar electric field kitna hota hai?',
 o:['Zero','Surface par maximum','Andar badhta hai','Uniform non-zero'], a:0,
 sol:'Gauss law se, shell ke andar koi charge enclosed nahi, isliye E = 0. Potential andar constant rehta hai.'},

/* ---------------- Current Electricity (round 2) ---------------- */
{id:'curr-7', ch:'current', type:'num', lvl:'easy',
 q:'Teen 3 &Omega; ke resistors parallel me jode gaye. Equivalent resistance? (&Omega;)',
 ans:1, tol:0.01,
 sol:'1/R = 1/3 + 1/3 + 1/3 = 1 &rArr; R = 1 &Omega;.'},

{id:'curr-8', ch:'current', type:'num', lvl:'easy',
 q:'5 &Omega; ke resistor me 2 A current beh raha hai. Usme power loss kitni hai? (W)',
 ans:20, tol:0.01,
 sol:'P = I<sup>2</sup>R = 4 &times; 5 = 20 W.'},

{id:'curr-9', ch:'current', type:'mcq', lvl:'easy',
 q:'Kirchhoff ka voltage law kis conservation par based hai?',
 o:['Energy conservation','Charge conservation','Momentum conservation','Mass conservation'], a:0,
 sol:'Closed loop me potential changes ka sum zero hota hai, kyunki energy conserve rehti hai.'},

{id:'curr-10', ch:'current', type:'num', lvl:'medium',
 q:'10 V EMF aur 2 &Omega; internal resistance wali battery 3 &Omega; ke resistor se judi hai. Terminal voltage kitna hai? (V)',
 ans:6, tol:0.01,
 sol:'I = 10/(3+2) = 2 A. Terminal voltage = E &minus; Ir = 10 &minus; 4 = 6 V.'},

{id:'curr-11', ch:'current', type:'mcq', lvl:'easy',
 q:'Resistivity kis par depend karti hai?',
 o:['Material aur temperature par','Sirf lambai par','Sirf area par','Sirf voltage par'], a:0,
 sol:'&rho; material ka property hai (temperature se badalta hai). Resistance R = &rho;L/A dimensions par depend karta hai.'},

{id:'curr-12', ch:'current', type:'num', lvl:'medium',
 q:'100 W ka bulb 200 V par chalta hai. Uska resistance kitna hai? (&Omega;)',
 ans:400, tol:0.01,
 sol:'R = V<sup>2</sup>/P = 40000/100 = 400 &Omega;.'},

/* ---------------- Rotational Motion (round 2) ---------------- */
{id:'rot-7', ch:'rotation', type:'num', lvl:'easy',
 q:'0.5 m door point par 10 N ka force perpendicular lagta hai. Torque kitna hai? (N&middot;m)',
 ans:5, tol:0.01,
 sol:'&tau; = r F sin&theta; = 0.5 &times; 10 &times; 1 = 5 N&middot;m.'},

{id:'rot-8', ch:'rotation', type:'mcq', lvl:'easy',
 q:'Moment of inertia kis par depend karta hai?',
 o:['Mass distribution aur axis ki position par','Sirf mass par','Sirf angular velocity par','Sirf torque par'], a:0,
 sol:'I = &Sigma;mr<sup>2</sup>. Mass axis se jitna door, I utna zyada. Isliye axis badalne par I badal jata hai.'},

{id:'rot-9', ch:'rotation', type:'num', lvl:'medium',
 q:'Ek wheel 20 rad/s se 4 s me ruk jata hai. Angular deceleration kitna hai? (rad/s<sup>2</sup>)',
 ans:5, tol:0.01,
 sol:'&alpha; = (&omega;<sub>f</sub> &minus; &omega;<sub>i</sub>)/t = (0 &minus; 20)/4 = &minus;5, magnitude 5 rad/s<sup>2</sup>.'},

{id:'rot-10', ch:'rotation', type:'mcq', lvl:'medium',
 q:'Radius of gyration k ka formula kya hai?',
 o:['k = &radic;(I/M)','k = I/M','k = IM','k = &radic;(M/I)'], a:0,
 sol:'I = Mk<sup>2</sup> se k = &radic;(I/M). Ye batata hai ki poori mass axis se kitni door concentrated ho.'},

{id:'rot-11', ch:'rotation', type:'num', lvl:'easy',
 q:'I = 2 kg m<sup>2</sup> aur &omega; = 3 rad/s. Angular momentum kitna hai?',
 ans:6, tol:0.01,
 sol:'L = I&omega; = 2 &times; 3 = 6 kg m<sup>2</sup>/s.'},

{id:'rot-12', ch:'rotation', type:'mcq', lvl:'medium',
 q:'Rolling body ki total kinetic energy kya hoti hai?',
 o:['&frac12;mv<sup>2</sup> + &frac12;I&omega;<sup>2</sup>','Sirf &frac12;mv<sup>2</sup>','Sirf &frac12;I&omega;<sup>2</sup>','mv<sup>2</sup>'], a:0,
 sol:'Rolling me translation aur rotation dono hote hain, isliye dono energies add hoti hain.'},

/* ---------------- Atomic Structure (round 2) ---------------- */
{id:'atom-7', ch:'atomic', type:'num', lvl:'easy',
 q:'n = 2 shell me maximum kitne electrons ho sakte hain?',
 ans:8, tol:0.01,
 sol:'2n<sup>2</sup> = 2(4) = 8.'},

{id:'atom-8', ch:'atomic', type:'mcq', lvl:'easy',
 q:'Heisenberg uncertainty principle kya kehta hai?',
 o:['Position aur momentum dono ko ek saath exactly nahi jaan sakte','Energy aur time hamesha exact hote hain','Electron ka path fixed hota hai','Sirf position measure nahi kar sakte'], a:0,
 sol:'&Delta;x&middot;&Delta;p &ge; h/4&pi;. Ek jitna exact, doosra utna hi uncertain.'},

{id:'atom-9', ch:'atomic', type:'num', lvl:'medium',
 q:'620 nm wavelength ke photon ki energy kitni hai? (eV me, 2 decimal)',
 ans:2.0, tol:0.05,
 sol:'E = 1240/&lambda;(nm) = 1240/620 = 2.0 eV.'},

{id:'atom-10', ch:'atomic', type:'mcq', lvl:'easy',
 q:'Hund ka rule kya kehta hai?',
 o:['Pehle har degenerate orbital me ek electron, phir pairing','Pehle pairing hoti hai','Electrons sirf s orbital me jate hain','Orbitals ka order fixed nahi'], a:0,
 sol:'Same energy ke orbitals me electrons pehle singly bharte hain (same spin), phir pairing hoti hai. Isliye half-filled orbitals stable hote hain.'},

{id:'atom-11', ch:'atomic', type:'mcq', lvl:'medium',
 q:'Hydrogen atom me n-ve orbit ka radius kis ke proportional hai?',
 o:['n<sup>2</sup>','n','1/n','1/n<sup>2</sup>'], a:0,
 sol:'r<sub>n</sub> = 0.529 n<sup>2</sup> &Aring;. Radius n<sup>2</sup> se badhta hai.'},

{id:'atom-12', ch:'atomic', type:'num', lvl:'hard',
 q:'3p orbital me kitne radial nodes hote hain?',
 ans:1, tol:0.01,
 sol:'Radial nodes = n &minus; l &minus; 1 = 3 &minus; 1 &minus; 1 = 1.'},

/* ---------------- Chemical Bonding (round 2) ---------------- */
{id:'bond-7', ch:'bonding', type:'num', lvl:'medium',
 q:'C<sub>2</sub>H<sub>4</sub> (ethene) me total kitne sigma bonds hain?',
 ans:5, tol:0.01,
 sol:'4 C&ndash;H sigma + 1 C&ndash;C sigma = 5. (C=C ka doosra bond pi hai.)'},

{id:'bond-8', ch:'bonding', type:'mcq', lvl:'medium',
 q:'Bond angle ka sahi order kaunsa hai?',
 o:['H<sub>2</sub>O < NH<sub>3</sub> < CH<sub>4</sub>','CH<sub>4</sub> < NH<sub>3</sub> < H<sub>2</sub>O','NH<sub>3</sub> < H<sub>2</sub>O < CH<sub>4</sub>','Teeno barabar'], a:0,
 sol:'Lone pairs bond angle ghatate hain. CH<sub>4</sub> 109.5&deg;, NH<sub>3</sub> 107&deg;, H<sub>2</sub>O 104.5&deg;.'},

{id:'bond-9', ch:'bonding', type:'num', lvl:'hard',
 q:'NH<sub>4</sub><sup>+</sup> me nitrogen ka formal charge kitna hai?',
 ans:1, tol:0.01,
 sol:'Formal charge = valence electrons &minus; (lone pair electrons + &frac12; bonding electrons) = 5 &minus; (0 + 4) = +1.'},

{id:'bond-10', ch:'bonding', type:'mcq', lvl:'easy',
 q:'N<sub>2</sub> aur O<sub>2</sub> me kiska bond order zyada hai?',
 o:['N<sub>2</sub> (3)','O<sub>2</sub> (2)','Dono barabar','Compare nahi kar sakte'], a:0,
 sol:'N<sub>2</sub> ka bond order 3 (triple bond), O<sub>2</sub> ka 2 (double bond).'},

{id:'bond-11', ch:'bonding', type:'mcq', lvl:'easy',
 q:'Ionic bond kaise banta hai?',
 o:['Electron transfer se','Electron sharing se','Proton transfer se','Neutron sharing se'], a:0,
 sol:'Ek atom electron deta hai, doosra leta hai, aur ions ke beech electrostatic attraction se bond banta hai.'},

{id:'bond-12', ch:'bonding', type:'num', lvl:'easy',
 q:'H<sub>2</sub>O molecule me total kitne lone pairs hain?',
 ans:2, tol:0.01,
 sol:'Oxygen ke paas 6 valence electrons me se 2 bond banate hain, baaki 4 do lone pairs banate hain.'},

/* ---------------- Coordination Compounds (round 2) ---------------- */
{id:'coord-7', ch:'coordination', type:'num', lvl:'medium',
 q:'[Co(NH<sub>3</sub>)<sub>6</sub>]Cl<sub>3</sub> solution me total kitne ions deta hai?',
 ans:4, tol:0.01,
 sol:'Ek [Co(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> aur teen Cl<sup>&minus;</sup>, total 4 ions.'},

{id:'coord-8', ch:'coordination', type:'mcq', lvl:'easy',
 q:'EDTA kaunsa ligand hai?',
 o:['Hexadentate','Bidentate','Monodentate','Tridentate'], a:0,
 sol:'EDTA apne 6 donor atoms (2 N + 4 O) se judta hai, isliye hexadentate. Isi liye chelate complexes bahut stable banate hain.'},

{id:'coord-9', ch:'coordination', type:'num', lvl:'medium',
 q:'[Ni(CO)<sub>4</sub>] me Ni ka oxidation state kya hai?',
 ans:0, tol:0.01,
 sol:'CO neutral ligand hai, isliye complex neutral hone ke liye Ni ka oxidation state 0 hoga.'},

{id:'coord-10', ch:'coordination', type:'mcq', lvl:'hard',
 q:'[Fe(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> me kitne unpaired electrons hain?',
 o:['4','0','2','5'], a:0,
 sol:'Fe<sup>2+</sup> = d<sup>6</sup>. H<sub>2</sub>O weak field ligand hai, isliye high spin: t<sub>2g</sub><sup>4</sup>e<sub>g</sub><sup>2</sup>, matlab 4 unpaired.'},

{id:'coord-11', ch:'coordination', type:'mcq', lvl:'medium',
 q:'Ambidentate ligand ka example kaunsa hai?',
 o:['SCN<sup>&minus;</sup>','NH<sub>3</sub>','H<sub>2</sub>O','Cl<sup>&minus;</sup>'], a:0,
 sol:'SCN<sup>&minus;</sup> S ya N se jud sakta hai (thiocyanato ya isothiocyanato). Aise ligand ambidentate kehlate hain.'},

{id:'coord-12', ch:'coordination', type:'num', lvl:'medium',
 q:'[Fe(C<sub>2</sub>O<sub>4</sub>)<sub>3</sub>]<sup>3&minus;</sup> me Fe ka coordination number kitna hai?',
 ans:6, tol:0.01,
 sol:'Oxalate bidentate hai, teen ligands &rArr; 3 &times; 2 = 6 donor atoms.'}
]);
window.QUESTIONS = (window.QUESTIONS || []).concat([
/* ---------------- Chemical Kinetics (round 2) ---------------- */
{id:'kinet-7', ch:'kinetics', type:'mcq', lvl:'medium',
 q:'Second order reaction (rate = k[A]<sup>2</sup>) ke rate constant ki unit kya hai?',
 o:['L mol<sup>-1</sup> s<sup>-1</sup>','s<sup>-1</sup>','mol L<sup>-1</sup> s<sup>-1</sup>','mol<sup>2</sup> L<sup>-2</sup> s<sup>-1</sup>'], a:0,
 sol:'k = rate/[A]<sup>2</sup> = (mol L<sup>-1</sup> s<sup>-1</sup>)/(mol L<sup>-1</sup>)<sup>2</sup> = L mol<sup>-1</sup> s<sup>-1</sup>.'},

{id:'kinet-8', ch:'kinetics', type:'num', lvl:'medium',
 q:'Zero order reaction me k = 0.1 M/s hai aur initial concentration 1 M hai. Poori tarah khatam hone me kitna time lagega? (s)',
 ans:10, tol:0.01,
 sol:'Zero order me [A] = [A]<sub>0</sub> &minus; kt. [A] = 0 rakhne par t = 1/0.1 = 10 s.'},

{id:'kinet-9', ch:'kinetics', type:'num', lvl:'medium',
 q:'First order reaction ki half life 20 min hai. 60 min baad kitna percentage bachega?',
 ans:12.5, tol:0.1,
 sol:'60 min = 3 half lives. 100 &rarr; 50 &rarr; 25 &rarr; 12.5%.'},

{id:'kinet-10', ch:'kinetics', type:'mcq', lvl:'easy',
 q:'Catalyst reaction par kya asar karta hai?',
 o:['Activation energy kam karke rate badhata hai, equilibrium nahi badalta','Equilibrium ko product side shift karta hai','Reaction ko rukwa deta hai','Sirf temperature badhata hai'], a:0,
 sol:'Catalyst alternative path deta hai jiski E<sub>a</sub> kam hoti hai, isliye rate badhti hai. Equilibrium constant aur position nahi badalte.'},

{id:'kinet-11', ch:'kinetics', type:'num', lvl:'easy',
 q:'First order reaction ka k = 0.0693 min<sup>-1</sup>. Half life kitni hai? (min)',
 ans:10, tol:0.01,
 sol:'t<sub>1/2</sub> = 0.693/k = 0.693/0.0693 = 10 min.'},

{id:'kinet-12', ch:'kinetics', type:'mcq', lvl:'easy',
 q:'Reaction rate ko kaise define karte hain?',
 o:['Reactant ki concentration me kami per unit time','Product ki total concentration','Reactant ka mass','Reaction ka temperature'], a:0,
 sol:'Rate = reactant ki concentration ghatne ki dar (ya product badhne ki dar), per unit time. Ye hamesha positive hoti hai.'},

/* ---------------- Quadratic Equations (round 2) ---------------- */
{id:'quad-7', ch:'quadratic', type:'num', lvl:'medium',
 q:'2x<sup>2</sup> &minus; 7x + 3 = 0 ke roots ka product kitna hai? (decimal)',
 ans:1.5, tol:0.01,
 sol:'Product = c/a = 3/2 = 1.5.'},

{id:'quad-8', ch:'quadratic', type:'mcq', lvl:'medium',
 q:'Agar equation ke roots ek doosre ke reciprocal hon to kya sach hai?',
 o:['a = c','a = b','b = c','a + c = 0'], a:0,
 sol:'Product of roots = c/a = 1 &rArr; a = c.'},

{id:'quad-9', ch:'quadratic', type:'num', lvl:'easy',
 q:'x<sup>2</sup> &minus; 6x + 9 = 0 ke equal roots hain. Root kya hai?',
 ans:3, tol:0.01,
 sol:'(x&minus;3)<sup>2</sup> = 0 &rArr; x = 3. (Ya x = &minus;b/2a = 6/2 = 3.)'},

{id:'quad-10', ch:'quadratic', type:'mcq', lvl:'easy',
 q:'Agar discriminant negative ho to roots kaisi hoti hain?',
 o:['Complex conjugate','Real aur equal','Real aur distinct','Zero'], a:0,
 sol:'D < 0 &rArr; square root negative &rArr; roots complex conjugate pair hote hain.'},

{id:'quad-11', ch:'quadratic', type:'num', lvl:'easy',
 q:'x<sup>2</sup> + 4x &minus; 5 = 0 ke roots ka sum kitna hai?',
 ans:-4, tol:0.01,
 sol:'Sum = &minus;b/a = &minus;4.'},

{id:'quad-12', ch:'quadratic', type:'mcq', lvl:'medium',
 q:'Agar &alpha; aur &beta; roots hain to equation kaunsa hai?',
 o:['x<sup>2</sup> &minus; (&alpha;+&beta;)x + &alpha;&beta; = 0','x<sup>2</sup> + (&alpha;+&beta;)x + &alpha;&beta; = 0','x<sup>2</sup> &minus; &alpha;&beta;x + (&alpha;+&beta;) = 0','x<sup>2</sup> + &alpha;&beta;x &minus; (&alpha;+&beta;) = 0'], a:0,
 sol:'x<sup>2</sup> &minus; (sum)x + (product) = 0. Sum &alpha;+&beta;, product &alpha;&beta;.'},

/* ---------------- Three Dimensional Geometry (round 2) ---------------- */
{id:'td-7', ch:'threeD', type:'num', lvl:'easy',
 q:'Points (2, 3, 4) aur (2, 3, 10) ke beech ki doori kitni hai?',
 ans:6, tol:0.01,
 sol:'Sirf z badla: |10 &minus; 4| = 6.'},

{id:'td-8', ch:'threeD', type:'mcq', lvl:'easy',
 q:'Plane x = 0 kya hai?',
 o:['yz-plane','xy-plane','xz-plane','x-axis'], a:0,
 sol:'x = 0 par saare points ka x-coordinate zero, matlab poora yz-plane.'},

{id:'td-9', ch:'threeD', type:'num', lvl:'medium',
 q:'Point (3, 4, 0) ki z-axis se doori kitni hai?',
 ans:5, tol:0.01,
 sol:'z-axis se doori = &radic;(x<sup>2</sup> + y<sup>2</sup>) = &radic;(9+16) = 5.'},

{id:'td-10', ch:'threeD', type:'mcq', lvl:'easy',
 q:'x-axis ke parallel line ke direction ratios kya honge?',
 o:['(1, 0, 0)','(0, 1, 0)','(0, 0, 1)','(1, 1, 0)'], a:0,
 sol:'x-axis ki direction (1, 0, 0) hai, isliye parallel line ke DRs bhi usi ke proportional honge.'},

{id:'td-11', ch:'threeD', type:'num', lvl:'easy',
 q:'Planes z = 3 aur z = 7 ke beech ki doori kitni hai?',
 ans:4, tol:0.01,
 sol:'Dono parallel planes hain, doori = |7 &minus; 3| = 4.'},

{id:'td-12', ch:'threeD', type:'mcq', lvl:'medium',
 q:'Agar line ke direction ratios plane ke normal ke proportional hon to line aur plane ke beech ka angle kya hai?',
 o:['90&deg; (line plane ke perpendicular)','0&deg; (line plane me)','45&deg;','60&deg;'], a:0,
 sol:'Line normal ke along hai, matlab plane ke perpendicular. Isi liye line plane ko 90&deg; par kaatti hai.'},

/* ---------------- Definite Integration (round 2) ---------------- */
{id:'def-7', ch:'definite', type:'num', lvl:'easy',
 q:'&int;<sub>0</sub><sup>2</sup> x<sup>3</sup> dx kitna hai?',
 ans:4, tol:0.01,
 sol:'[x<sup>4</sup>/4] 0 se 2 = 16/4 = 4.'},

{id:'def-8', ch:'definite', type:'mcq', lvl:'medium',
 q:'Agar f(x) odd function ho to &int;<sub>&minus;a</sub><sup>a</sup> f(x)dx kitna hota hai?',
 o:['Zero','2&int;<sub>0</sub><sup>a</sup> f(x)dx','a','f(a)'], a:0,
 sol:'Odd function ka symmetric interval par integral zero hota hai, kyunki dono taraf ke hisse cancel ho jate hain.'},

{id:'def-9', ch:'definite', type:'num', lvl:'easy',
 q:'&int;<sub>0</sub><sup>&pi;</sup> sin x dx kitna hai?',
 ans:2, tol:0.01,
 sol:'[&minus;cos x] 0 se &pi; = &minus;(&minus;1) + 1 = 2.'},

{id:'def-10', ch:'definite', type:'mcq', lvl:'medium',
 q:'&int;<sub>0</sub><sup>1</sup> dx/(1+x<sup>2</sup>) kitna hai?',
 o:['&pi;/4','&pi;/2','1','&pi;'], a:0,
 sol:'[tan<sup>&minus;1</sup>x] 0 se 1 = &pi;/4 &minus; 0 = &pi;/4.'},

{id:'def-11', ch:'definite', type:'num', lvl:'medium',
 q:'&int;<sub>1</sub><sup>2</sup> (1/x) dx kitna hai? (2 decimal)',
 ans:0.69, tol:0.01,
 sol:'[ln x] 1 se 2 = ln2 &asymp; 0.693.'},

{id:'def-12', ch:'definite', type:'mcq', lvl:'medium',
 q:'Agar f(x) even function ho to &int;<sub>&minus;a</sub><sup>a</sup> f(x)dx kitna hota hai?',
 o:['2&int;<sub>0</sub><sup>a</sup> f(x)dx','Zero','&int;<sub>0</sub><sup>a</sup> f(x)dx','a&middot;f(a)'], a:0,
 sol:'Even function symmetric hota hai, isliye dono taraf ka area barabar hota hai aur total double ho jata hai.'}
]);
window.QUESTIONS = (window.QUESTIONS || []).concat([
/* ---------------- Vector Algebra (round 2) ---------------- */
{id:'vec-7', ch:'vectoralgebra', type:'num', lvl:'easy',
 q:'|2&icirc; &minus; 3&jcirc; + 6k&#770;| kitna hai?',
 ans:7, tol:0.01,
 sol:'&radic;(4 + 9 + 36) = &radic;49 = 7.'},

{id:'vec-8', ch:'vectoralgebra', type:'mcq', lvl:'easy',
 q:'Vector a ki direction me unit vector kya hota hai?',
 o:['a/|a|','a&middot;|a|','a &times; |a|','|a|/a'], a:0,
 sol:'Unit vector = vector / uski magnitude, isliye a/|a|. Iski magnitude 1 hoti hai.'},

{id:'vec-9', ch:'vectoralgebra', type:'num', lvl:'easy',
 q:'a = &icirc; + &jcirc; aur b = &icirc; &minus; &jcirc;. a&middot;b kitna hai?',
 ans:0, tol:0.01,
 sol:'(1)(1) + (1)(&minus;1) = 0. Matlab dono perpendicular hain.'},

{id:'vec-10', ch:'vectoralgebra', type:'mcq', lvl:'easy',
 q:'a &times; a kitna hota hai?',
 o:['Zero vector','a<sup>2</sup>','2a','Unit vector'], a:0,
 sol:'Same vector ka cross product zero hota hai, kyunki unke beech angle 0 aur sin 0 = 0.'},

{id:'vec-11', ch:'vectoralgebra', type:'num', lvl:'medium',
 q:'Vector a = 3&icirc; + 4&jcirc; ka x-axis ke along component kitna hai?',
 ans:3, tol:0.01,
 sol:'x-component seedha coefficient hai: 3.'},

{id:'vec-12', ch:'vectoralgebra', type:'mcq', lvl:'medium',
 q:'Do vectors parallel kab hote hain?',
 o:['Jab ek doosre ka scalar multiple ho','Jab unka dot product zero ho','Jab unki magnitude barabar ho','Jab unka cross product maximum ho'], a:0,
 sol:'a = &lambda;b (&lambda; &ne; 0) matlab parallel. Dot product zero hone ka matlab perpendicular hota hai.'},

/* ---------------- Trigonometric Ratios (round 2) ---------------- */
{id:'tr-7', ch:'trigratios', type:'num', lvl:'easy',
 q:'cos 60&deg; ka value kya hai? (decimal)',
 ans:0.5, tol:0.01,
 sol:'cos 60&deg; = 1/2 = 0.5.'},

{id:'tr-8', ch:'trigratios', type:'mcq', lvl:'medium',
 q:'sin(A + B) ka formula kaunsa hai?',
 o:['sinA cosB + cosA sinB','sinA cosB &minus; cosA sinB','cosA cosB &minus; sinA sinB','sinA sinB + cosA cosB'], a:0,
 sol:'sin(A+B) = sinA cosB + cosA sinB. Minus wala sin(A&minus;B) ke liye hota hai.'},

{id:'tr-9', ch:'trigratios', type:'num', lvl:'easy',
 q:'tan 30&deg; ka value kya hai? (2 decimal)',
 ans:0.58, tol:0.02,
 sol:'tan 30&deg; = 1/&radic;3 = 0.577 &asymp; 0.58.'},

{id:'tr-10', ch:'trigratios', type:'mcq', lvl:'easy',
 q:'sin 2&theta; kis ke barabar hai?',
 o:['2 sin&theta; cos&theta;','2 sin&theta;','sin<sup>2</sup>&theta;','1 &minus; 2cos<sup>2</sup>&theta;'], a:0,
 sol:'sin2&theta; = 2 sin&theta; cos&theta;. (1 &minus; 2cos<sup>2</sup>&theta; = &minus;cos2&theta; hota hai.)'},

{id:'tr-11', ch:'trigratios', type:'num', lvl:'easy',
 q:'sin 90&deg; + cos 0&deg; kitna hai?',
 ans:2, tol:0.01,
 sol:'1 + 1 = 2.'},

{id:'tr-12', ch:'trigratios', type:'mcq', lvl:'medium',
 q:'cos(90&deg; + &theta;) kis ke barabar hai?',
 o:['&minus;sin&theta;','sin&theta;','cos&theta;','&minus;cos&theta;'], a:0,
 sol:'Doosre quadrant me cos negative hota hai: cos(90&deg;+&theta;) = &minus;sin&theta;.'},

/* ---------------- Trigonometric Equations (round 2) ---------------- */
{id:'te-7', ch:'trigeq', type:'num', lvl:'medium',
 q:'cos x = 1/2 ke [0, 2&pi;] me kitne solutions hain?',
 ans:2, tol:0.01,
 sol:'x = &pi;/3 aur 5&pi;/3. Do solutions.'},

{id:'te-8', ch:'trigeq', type:'mcq', lvl:'easy',
 q:'tan x = 0 ka general solution kya hai?',
 o:['x = n&pi;','x = n&pi;/2','x = (2n+1)&pi;/2','x = 2n&pi;'], a:0,
 sol:'tan x zero hota hai x = 0, &pi;, 2&pi; ... par, matlab x = n&pi;.'},

{id:'te-9', ch:'trigeq', type:'num', lvl:'easy',
 q:'sin x = 1 ka [0, 2&pi;] me solution kitna hai? (radian me, 2 decimal)',
 ans:1.57, tol:0.02,
 sol:'sin x = 1 sirf x = &pi;/2 par. &pi;/2 = 1.5708 &asymp; 1.57.'},

{id:'te-10', ch:'trigeq', type:'mcq', lvl:'easy',
 q:'sin x = 2 ka kya solution hai?',
 o:['Koi real solution nahi','x = &pi;/2','x = 0','x = &pi;'], a:0,
 sol:'sin x ki range [&minus;1, 1] hai, isliye 2 kabhi nahi mil sakta. Real solution nahi.'},

{id:'te-11', ch:'trigeq', type:'num', lvl:'medium',
 q:'tan x = 1 ke [0, 2&pi;) me kitne solutions hain?',
 ans:2, tol:0.01,
 sol:'x = &pi;/4 aur 5&pi;/4. Do solutions.'},

{id:'te-12', ch:'trigeq', type:'mcq', lvl:'medium',
 q:'sin 2x = 0 ka general solution kya hai?',
 o:['x = n&pi;/2','x = n&pi;','x = 2n&pi;','x = (2n+1)&pi;/4'], a:0,
 sol:'2x = n&pi; &rArr; x = n&pi;/2.'}
]);
