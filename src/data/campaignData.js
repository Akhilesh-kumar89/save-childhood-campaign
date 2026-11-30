import { Smartphone, Share2, Swords, Gamepad2, BookX, Trees, BookOpen, Palette, Music, Mic2, Library, MessagesSquare, Hammer, ShieldCheck, Clock, HeartHandshake, School, Users, Trophy, Brain, Eye } from 'lucide-react'
const p = (hi, en) => ({ hi, en })
export const CONTACT = {
  phone: '9555925682', whatsapp: '919555925682', facebook: 'https://www.facebook.com/jagruknagrikmanchup',
  instagram: '', // add your real Instagram URL here to show the icon
  mapQuery: 'Jafra Bazar, Kalyanpur, Gorakhpur', // editable map location
}
export const orgs = [p('जागरूक नागरिक मंच', 'Jagruk Nagrik Manch'), p('नौजवान भारत सभा', 'Naujawan Bharat Sabha'), p('शहीद भगतसिंह पुस्तकालय', 'Shaheed Bhagat Singh Library')]
export const aboutPoints = [
  { icon: Smartphone, t: p('बढ़ती मोबाइल लत', 'Rising mobile addiction') },
  { icon: Share2, t: p('अत्यधिक सोशल मीडिया', 'Excess social media') },
  { icon: Swords, t: p('हिंसक व अनुचित सामग्री', 'Violent & inappropriate content') },
  { icon: Gamepad2, t: p('ऑनलाइन गेमिंग की लत', 'Online gaming addiction') },
  { icon: BookX, t: p('किताबों और खेलों से दूरी', 'Distance from books & outdoor play') },
  { icon: Users, t: p('परिवार व सामाजिक रिश्तों पर असर', 'Impact on family & social bonds') },
]
export const problems = [
  { icon: Smartphone, t: p('मोबाइल की लत', 'Mobile Addiction'), d: p('बच्चे घंटों स्क्रीन में डूबे रहते हैं और ध्यान, नींद व पढ़ाई प्रभावित होती है।', 'Children sink into screens for hours, hurting focus, sleep and studies.'), m: p('हर समय फोन हाथ में होना एक आदत बन जाता है। इसे धीरे-धीरे घटाने के लिए तय समय और विकल्प ज़रूरी हैं।', 'Constant phone use becomes a habit. Fixed timings and alternatives help reduce it gradually.') },
  { icon: Share2, t: p('सोशल मीडिया की लत', 'Social Media Addiction'), d: p('लाइक और रील की होड़ बच्चों को असली दुनिया और रिश्तों से दूर करती है।', 'The race for likes and reels pulls children away from real life and relationships.'), m: p('तुलना, दिखावा और अकेलापन बढ़ सकता है। बच्चों से खुलकर बात करना सबसे असरदार तरीका है।', 'Comparison, show-off culture and loneliness can grow. Open conversation with children works best.') },
  { icon: Swords, t: p('हिंसक डिजिटल सामग्री', 'Violent Digital Content'), d: p('हिंसा और अश्लीलता के दृश्य बच्चों की संवेदनशीलता और सोच को बिगाड़ सकते हैं।', 'Violent and vulgar scenes can dull children\'s sensitivity and distort their thinking.'), m: p('आयु-उपयुक्त सामग्री चुनें और बच्चों के साथ बैठकर देखें व चर्चा करें।', 'Choose age-appropriate content and watch and discuss it together with children.') },
  { icon: Gamepad2, t: p('ऑनलाइन गेमिंग की लत', 'Online Gaming Addiction'), d: p('गेम की दुनिया में समय, पैसा और मानसिक शांति तीनों दांव पर लग जाते हैं।', 'Time, money and peace of mind all get staked in the world of games.'), m: p('गेम के समय की सीमा तय करें और मैदान के खेलों को आकर्षक बनाएं।', 'Set game-time limits and make outdoor games attractive.') },
  { icon: BookX, t: p('पढ़ने की आदत का खोना', 'Loss of Reading Habits'), d: p('किताबों की जगह स्क्रीन लेने से कल्पना और भाषा की समझ कमज़ोर पड़ती है।', 'When screens replace books, imagination and language skills weaken.'), m: p('रोज़ थोड़ी देर साथ पढ़ना और पुस्तकालय ले जाना आदत बना सकता है।', 'Reading together daily and visiting a library can build the habit.') },
  { icon: Trees, t: p('खुले खेलों की कमी', 'Lack of Outdoor Activities'), d: p('मैदान से दूरी शरीर, दोस्ती और आत्मविश्वास तीनों को कमज़ोर करती है।', 'Staying away from playgrounds weakens health, friendships and confidence.'), m: p('रोज़ कम से कम एक घंटा बाहर खेलने का समय तय करें।', 'Fix at least one hour of outdoor play every day.') },
]
// Figures as claimed in the pamphlet (unverified)
export const stats = [
  { v: 8000, t: p('स्कूल छोड़ने तक औसत स्क्रीन घंटे', 'Avg. screen hours before leaving school') },
  { v: 100000, t: p('देखे गए हिंसक दृश्य', 'Violent scenes watched') },
  { v: 200000, t: p('18 वर्ष की आयु तक हिंसक दृश्य', 'Violent scenes by age 18') },
  { v: 40000, t: p('हत्या से जुड़े दृश्य', 'Murder-related scenes') },
  { v: 8000, t: p('महिलाओं के विरुद्ध अपराध के दृश्य', 'Scenes of crimes against women') },
]
export const mission = [
  { icon: ShieldCheck, t: p('बच्चों को डिजिटल लत से बचाना।', 'Protect children from digital addiction.') },
  { icon: BookOpen, t: p('बच्चों में पढ़ने की आदत विकसित करना।', 'Build a reading habit in children.') },
  { icon: Library, t: p('पुस्तकालयों और शिक्षा को बढ़ावा देना।', 'Promote libraries and education.') },
  { icon: Trophy, t: p('खेलकूद और रचनात्मक गतिविधियों को प्रोत्साहित करना।', 'Encourage sports and creative activities.') },
  { icon: School, t: p('माता-पिता और शिक्षकों को जागरूक करना।', 'Make parents and teachers aware.') },
  { icon: Users, t: p('बच्चों को सामाजिक और सांस्कृतिक गतिविधियों से जोड़ना।', 'Connect children with social and cultural activities.') },
]
export const solutions = [
  { icon: BookOpen, t: p('किताबें पढ़ने को प्रेरित करें', 'Encourage reading books') },
  { icon: Trophy, t: p('मैदानी खेलों को बढ़ावा दें', 'Promote outdoor sports') },
  { icon: Clock, t: p('स्क्रीन-टाइम की स्वस्थ सीमा तय करें', 'Set healthy screen-time limits') },
  { icon: HeartHandshake, t: p('परिवार के साथ गुणवत्तापूर्ण समय बिताएं', 'Spend quality family time') },
  { icon: Library, t: p('पुस्तकालय गतिविधियां आयोजित करें', 'Organize library activities') },
  { icon: Palette, t: p('कला, संगीत, नृत्य व रचनात्मकता', 'Art, music, dance and creativity') },
  { icon: Users, t: p('स्वस्थ दोस्ती को बढ़ावा दें', 'Promote healthy friendships') },
  { icon: School, t: p('स्कूलों में जागरूकता फैलाएं', 'Create awareness in schools') },
]
export const activities = [
  { icon: BookOpen, t: p('किताबें पढ़ना', 'Reading Books'), c: 'from-amber-400 to-orange-500' },
  { icon: Trophy, t: p('फुटबॉल और क्रिकेट', 'Football & Cricket'), c: 'from-green-500 to-emerald-700' },
  { icon: Palette, t: p('चित्रकला', 'Drawing & Painting'), c: 'from-sky-400 to-blue-500' },
  { icon: Music, t: p('संगीत और नृत्य', 'Music & Dance'), c: 'from-purple-500 to-indigo-600' },
  { icon: Mic2, t: p('कहानी सुनाना', 'Storytelling'), c: 'from-amber-400 to-orange-600' },
  { icon: Library, t: p('पुस्तकालय गतिविधियां', 'Library Activities'), c: 'from-sky-500 to-blue-700' },
  { icon: MessagesSquare, t: p('समूह चर्चा', 'Group Discussions'), c: 'from-teal-500 to-cyan-700' },
  { icon: Hammer, t: p('रचनात्मक कार्यशालाएं', 'Creative Workshops'), c: 'from-lime-500 to-green-700' },
]
export const faqs = [
  { q: p('बच्चों को मोबाइल का अधिक उपयोग क्यों कम करना चाहिए?', 'Why should children reduce excessive mobile usage?'), a: p('अधिक स्क्रीन-टाइम नींद, ध्यान, पढ़ाई और शारीरिक सक्रियता को घटा सकता है, और बच्चे अनुचित सामग्री तक पहुंच सकते हैं।', 'Too much screen time can reduce sleep, focus, studies and physical activity, and expose children to inappropriate content.') },
  { q: p('सोशल मीडिया बचपन को कैसे प्रभावित करता है?', 'How does social media affect childhood?'), a: p('यह तुलना, दिखावे और असली रिश्तों से दूरी को बढ़ावा दे सकता है तथा बच्चों का समय खींच लेता है।', 'It can encourage comparison, show-off culture and distance from real relationships, and consumes children\'s time.') },
  { q: p('माता-पिता स्क्रीन-टाइम कैसे संभालें?', 'How can parents manage screen time?'), a: p('साफ़ समय-सीमा तय करें, भोजन और सोने के समय फोन दूर रखें, खुद उदाहरण बनें और विकल्प दें।', 'Set clear limits, keep phones away at meals and bedtime, lead by example and offer alternatives.') },
  { q: p('किताबें और पुस्तकालय क्यों ज़रूरी हैं?', 'Why are books and libraries important?'), a: p('किताबें कल्पना, भाषा और एकाग्रता बढ़ाती हैं; पुस्तकालय बच्चों को सुरक्षित, प्रेरक माहौल और साथी देते हैं।', 'Books grow imagination, language and concentration; libraries give children a safe, inspiring space and companions.') },
  { q: p('मोबाइल गेमिंग की जगह कौन सी गतिविधियां हो सकती हैं?', 'What activities can replace mobile gaming?'), a: p('फुटबॉल, क्रिकेट, चित्रकला, संगीत, कहानी, पुस्तकालय की गतिविधियां और रचनात्मक कार्यशालाएं।', 'Football, cricket, drawing, music, storytelling, library activities and creative workshops.') },
  { q: p('इस अभियान से कैसे जुड़ें?', 'How can someone join this campaign?'), a: p('संपर्क पेज से फॉर्म भरें, WhatsApp पर लिखें या 9555925682 पर कॉल करें, और अपने आसपास जागरूकता फैलाएं।', 'Use the contact form, message on WhatsApp or call 9555925682, and spread awareness around you.') },
]
export const galleryCats = [
  { id: 'aware', t: p('जागरूकता अभियान', 'Awareness Campaigns') }, { id: 'kids', t: p('बच्चों की गतिविधियां', 'Children\'s Activities') },
  { id: 'lib', t: p('पुस्तकालय कार्यक्रम', 'Library Events') }, { id: 'edu', t: p('शैक्षणिक कार्यक्रम', 'Educational Programs') }, { id: 'out', t: p('बाहरी खेल', 'Outdoor Games') },
]
// Illustrated images live in /public/images (replace with real photos anytime by changing src).
export const gallery = [
  { cat: 'aware', src: '/images/school.svg', t: p('विद्यालय में जागरूकता', 'Awareness at school') },
  { cat: 'aware', src: '/images/family.svg', t: p('माता-पिता और बच्चे साथ', 'Parents and children together') },
  { cat: 'kids', src: '/images/art.svg', t: p('चित्रकला', 'Drawing and painting') },
  { cat: 'kids', src: '/images/music.svg', t: p('संगीत और नृत्य', 'Music and dance') },
  { cat: 'lib', src: '/images/library.svg', t: p('पुस्तकालय में पठन', 'Reading in the library') },
  { cat: 'lib', src: '/images/story.svg', t: p('कहानी सत्र', 'Story hour') },
  { cat: 'edu', src: '/images/workshop.svg', t: p('रचनात्मक कार्यशाला', 'Creative workshop') },
  { cat: 'edu', src: '/images/discuss.svg', t: p('समूह चर्चा', 'Group discussion') },
  { cat: 'out', src: '/images/playing.svg', t: p('फुटबॉल और क्रिकेट', 'Football and cricket') },
  { cat: 'out', src: '/images/reading.svg', t: p('पेड़ों के नीचे पढ़ना', 'Reading under the trees') },
]
const pimg = ['p-mobile', 'p-social', 'p-violence', 'p-gaming', 'p-reading', 'p-outdoor']
problems.forEach((x, i) => { x.img = `/images/${pimg[i]}.svg` })
const aimg = ['reading', 'playing', 'art', 'music', 'story', 'library', 'discuss', 'workshop']
activities.forEach((x, i) => { x.img = `/images/${aimg[i]}.svg` })
