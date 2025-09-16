// Global variables
let isPlaying = false;
let currentLanguage = 'english';

// Content translations for different languages
const translations = {
    english: {
        mainContent: "Rumtek Monastery, also known as the Dharma Chakra Centre, is one of the most significant monasteries in Sikkim and a cornerstone of Tibetan Buddhism. Located approximately 24 kilometers from Gangtok, this magnificent monastery serves as the main seat of the Karma Kagyu lineage, one of the four major schools of Tibetan Buddhism.",
        secondaryContent: "Built in the 1960s by the 16th Karmapa, Rangjung Rigpe Dorje, Rumtek was constructed as a replica of the original Tsurphu Monastery in Tibet. The monastery houses some of the most sacred Buddhist relics and artifacts, including the Golden Stupa containing the remains of the 16th Karmapa.",
        architectureContent: "The architecture of Rumtek Monastery is a perfect blend of traditional Tibetan and modern construction techniques. The main temple, known as the Golden Stupa, is adorned with intricate paintings, sculptures, and tapestries that represent various aspects of Buddhist philosophy and the Karma Kagyu tradition.",
        modernContent: "Today, Rumtek continues to be a center of learning and spiritual practice, attracting pilgrims and scholars from around the world. The monastery plays a crucial role in preserving Tibetan Buddhist culture and traditions while adapting to the modern world."
    },
    hindi: {
        mainContent: "रुमटेक मठ, जिसे धर्म चक्र केंद्र के नाम से भी जाना जाता है, सिक्किम के सबसे महत्वपूर्ण मठों में से एक है और तिब्बती बौद्ध धर्म की आधारशिला है। गंगटोक से लगभग 24 किलोमीटर दूर स्थित, यह शानदार मठ कर्म काग्यू वंश की मुख्य सीट के रूप में कार्य करता है।",
        secondaryContent: "1960 के दशक में 16वें कर्मापा रंगजंग रिग्पे दोर्जे द्वारा निर्मित, रुमटेक को तिब्बत के मूल त्सुर्फू मठ की प्रतिकृति के रूप में बनाया गया था। यह मठ कुछ सबसे पवित्र बौद्ध अवशेषों और कलाकृतियों का घर है।",
        architectureContent: "रुमटेक मठ की वास्तुकला पारंपरिक तिब्बती और आधुनिक निर्माण तकनीकों का एक आदर्श मिश्रण है। मुख्य मंदिर, जिसे गोल्डन स्तूप के नाम से जाना जाता है, जटिल चित्रों, मूर्तियों और टेपेस्ट्री से सुशोभित है।",
        modernContent: "आज, रुमटेक एक शिक्षा और आध्यात्मिक अभ्यास केंद्र के रूप में जारी है, जो दुनिया भर से तीर्थयात्रियों और विद्वानों को आकर्षित करता है। यह मठ तिब्बती बौद्ध संस्कृति और परंपराओं को संरक्षित करने में महत्वपूर्ण भूमिका निभाता है।"
    },
    nepali: {
        mainContent: "रुम्टेक गुम्बा, जसलाई धर्म चक्र केन्द्र पनि भनिन्छ, सिक्किमका सबैभन्दा महत्वपूर्ण गुम्बाहरू मध्ये एक हो र तिब्बती बौद्ध धर्मको आधारशिला हो। गान्तोकबाट लगभग २४ किलोमिटर टाढा अवस्थित, यो भव्य गुम्बा कर्म काग्यू वंशको मुख्य सीटको रूपमा काम गर्छ।",
        secondaryContent: "१९६० को दशकमा १६औं कर्मापा रङ्गजुङ रिग्पे दोर्जेद्वारा निर्मित, रुम्टेक तिब्बतको मूल त्सुर्फू गुम्बाको प्रतिकृतिको रूपमा निर्माण गरिएको थियो। यस गुम्बामा केही सबैभन्दा पवित्र बौद्ध अवशेष र कलाकृतिहरू छन्।",
        architectureContent: "रुम्टेक गुम्बाको वास्तुकला परम्परागत तिब्बती र आधुनिक निर्माण प्रविधिहरूको एक उत्कृष्ट मिश्रण हो। मुख्य मन्दिर, जसलाई गोल्डेन स्तूप भनिन्छ, जटिल चित्रहरू, मूर्तिहरू र टेपेस्ट्रीहरूले सजाइएको छ।",
        modernContent: "आज, रुम्टेक शिक्षा र आध्यात्मिक अभ्यासको केन्द्रको रूपमा जारी छ, जसले संसारभरका तीर्थयात्री र विद्वानहरूलाई आकर्षित गर्छ। यो गुम्बाले तिब्बती बौद्ध संस्कृति र परम्पराहरूको संरक्षणमा महत्वपूर्ण भूमिका खेल्छ।"
    },
    bhutia: {
        mainContent: "རུམ་ཏེག་དགོན་པ། དཀར་མ་ཆོས་འཁོར་ལྟེ་གནས་ཞེས་ཀྱང་གྲགས། འབྲས་ལྗོངས་ཀྱི་དགོན་པ་གལ་ཆེན་ཤོས་ཅིག་དང་བོད་བརྒྱུད་ནང་བསྟན་གྱི་གཞི་རྟེན་ཡིན། སྒང་ཏོག་ནས་ཀི་ལོ་མི་ཊར་ ༢༤ ཙམ་རིང་བར་ཡོད་པ་འདི་ནི་ཀར་མ་བཀའ་བརྒྱུད་ཀྱི་གདན་ས་གཙོ་བོ་ཡིན།",
        secondaryContent: "ལོ་ངོ་ ༡༩༦༠ ལོའི་སྐབས་སུ་ཀར་མ་པ་སྐུ་ཕྲེང་བཅུ་དྲུག་པ་རང་བྱུང་རིག་པའི་རྡོ་རྗེས་གསར་འཛུགས་གནང་། འདི་ནི་བོད་ཀྱི་མཚུར་ཕུ་དགོན་པའི་བཟོ་ལྟར་བཟོས་པ་ཡིན། དགོན་པ་འདིར་ནང་བསྟན་གྱི་རིང་བསྲེལ་དང་ཡིག་ཆ་གལ་ཆེན་ཁག་ཉར་ཚགས་ཡོད།",
        architectureContent: "རུམ་ཏེག་དགོན་པའི་གཟུགས་པོའི་བཟོ་བཀོད་ནི་བོད་ཀྱི་གཏུབ་རིག་དང་འཕྲུལ་རིག་གསར་པའི་མཉམ་སྦྱོར་ཞིག་ཡིན། གཙོ་ཁང་གསེར་གྱི་མཆོད་རྟེན་ལ་རི་མོ་དང་སྐུ་འདྲ། གོས་ཆེན་སོགས་ཀྱིས་བརྒྱན་པ་ཡོད།",
        modernContent: "དེང་སང་རུམ་ཏེག་དགོན་པ་ནི་མཁས་པ་དང་ལམ་སྟོན་པའི་སྨིན་གྲོལ་གྱི་ལྟེ་གནས་ཤིག་ཡིན། འཇིག་རྟེན་ཁྱོན་ནས་གཡེར་བ་དང་མཁས་པ་ཚོ་འདིར་ཕེབས་ཀྱི་ཡོད། འདིས་བོད་བརྒྱུད་ནང་བསྟན་གྱི་རིག་གནས་སྲུང་སྐྱོབ་ལ་འགན་དབང་ཆེན་པོ་བླངས་ཡོད།"
    }
};

/**
 * Toggle play/pause functionality for audio
 */
function togglePlayPause() {
    const btn = document.getElementById('playPauseBtn');
    isPlaying = !isPlaying;
    
    // Update button text
    btn.textContent = isPlaying ? '⏸' : '▶';
    
    // Add visual feedback
    if (isPlaying) {
        btn.style.background = 'linear-gradient(45deg, #4caf50, #8bc34a)';
    } else {
        btn.style.background = 'linear-gradient(45deg, #ff7043, #ffb400)';
    }
    
    // Here you would integrate with your audio system
    if (isPlaying) {
        console.log('Playing audio for language:', currentLanguage);
        // Example: playAudio(currentLanguage);
    } else {
        console.log('Pausing audio...');
        // Example: pauseAudio();
    }
}

/**
 * Toggle the language menu dropdown
 */
function toggleMenu() {
    const dropdown = document.getElementById('menuDropdown');
    dropdown.classList.toggle('show');
}

/**
 * Select a language and update content
 * @param {string} language - The selected language
 */
function selectLanguage(language) {
    currentLanguage = language;
    
    // Remove active class from all items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => item.classList.remove('active'));
    
    // Add active class to selected item
    event.target.classList.add('active');
    
    // Close dropdown
    document.getElementById('menuDropdown').classList.remove('show');
    
    // Update content based on language
    updateContent(language);
    
    // Reset audio if playing
    if (isPlaying) {
        togglePlayPause(); // Stop current audio
        console.log(`Language changed to: ${language}`);
        // Here you would load new audio file for the selected language
    } else {
        console.log(`Language changed to: ${language}`);
    }
}

/**
 * Update page content based on selected language
 * @param {string} language - The language to display
 */
function updateContent(language) {
    if (translations[language]) {
        // Update main content paragraphs
        document.getElementById('mainContent').textContent = translations[language].mainContent;
        document.getElementById('secondaryContent').textContent = translations[language].secondaryContent;
        document.getElementById('architectureContent').textContent = translations[language].architectureContent;
        document.getElementById('modernContent').textContent = translations[language].modernContent;
    }
}

/**
 * Initialize the page when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    // Set default language
    updateContent(currentLanguage);
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const menuContainer = document.querySelector('.menu-container');
        const dropdown = document.getElementById('menuDropdown');
        
        if (!menuContainer.contains(event.target)) {
            dropdown.classList.remove('show');
        }
    });
    
    console.log('Rumtek Monastery page loaded successfully');
});