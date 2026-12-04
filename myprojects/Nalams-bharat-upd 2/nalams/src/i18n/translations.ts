export type Lang = 'en' | 'hi' | 'te'

export const translations: Record<Lang, Record<string, string>> = {
  en: {
    'home.title': 'See every land case clearly — in real time.',
    'home.subtitle':
      'National Land Acquisition & Management System. One map, one timeline, and one status language so officers decide faster and landowners are not left in the dark.',
    'nav.signup': 'Sign up',
    'nav.login': 'Log in',
    'home.featuresTitle': 'What NALAMS gives every portal',
    'home.portalsTitle': 'Six portals, one system',
    'footer.tagline': 'Built for transparent, faster land acquisition across India.',
  },
  hi: {
    'home.title': 'हर भूमि मामला स्पष्ट रूप से — वास्तविक समय में देखें।',
    'home.subtitle':
      'राष्ट्रीय भूमि अधिग्रहण और प्रबंधन प्रणाली। एक मानचित्र, एक समयरेखा, एक स्थिति भाषा।',
    'nav.signup': 'साइन अप करें',
    'nav.login': 'लॉग इन करें',
    'home.featuresTitle': 'हर पोर्टल को NALAMS क्या देता है',
    'home.portalsTitle': 'छह पोर्टल, एक प्रणाली',
    'footer.tagline': 'पूरे भारत में पारदर्शी, तेज़ भूमि अधिग्रहण के लिए निर्मित।',
  },
  te: {
    'home.title': 'ప్రతి భూమి కేసును స్పష్టంగా — నిజ సమయంలో చూడండి.',
    'home.subtitle':
      'జాతీయ భూమి సేకరణ & నిర్వహణ వ్యవస్థ. ఒకే మ్యాప్, ఒకే టైమ్‌లైన్, ఒకే స్టేటస్ భాష.',
    'nav.signup': 'సైన్ అప్',
    'nav.login': 'లాగిన్',
    'home.featuresTitle': 'ప్రతి పోర్టల్‌కు NALAMS ఏమి ఇస్తుంది',
    'home.portalsTitle': 'ఆరు పోర్టల్స్, ఒకే వ్యవస్థ',
    'footer.tagline': 'భారతదేశం అంతటా పారదర్శక, వేగవంతమైన భూసేకరణ కోసం నిర్మించబడింది.',
  },
}
