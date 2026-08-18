// ================= JavaScript (चैटबॉट की कोडिंग) =================
const chatBody = document.getElementById('chat-body');
const userInput = document.getElementById('user-input');

function sendMessage() {
    let text = userInput.value.trim().toLowerCase();
    if (text === "") return;

    // User Message Show करना
    appendMessage(userInput.value, "user-message");
    userInput.value = "";

    // Bot की रिप्लाई (ऑटोमैटिक जवाब)
    setTimeout(() => {
        let botReply = getBotResponse(text);
        appendMessage(botReply, "bot-message");
    }, 800); // 0.8 सेकंड का डिले 
}

function appendMessage(text, className) {
    let div = document.createElement("div");
    div.className = "message " + className;
    div.innerText = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight; // स्क्रॉल को नीचे रखना
}

function getBotResponse(text) {
    // कीवर्ड्स के आधार पर स्मार्ट जवाब
    if (text.includes("vacancy") || text.includes("job") || text.includes("नौकरी") || text.includes("वैकेंसी")) {
        return "हाँ! अभी SSC CHSL और Bihar Police की वैकेंसी आई हुई है। आप ऊपर 'Latest Jobs' सेक्शन में देख सकते हैं। फॉर्म भरवाने के लिए दुकान पर आएं।";
    } 
    else if (text.includes("admission") || text.includes("एडमिशन") || text.includes("नामांकन") || text.includes("polytechnic")) {
        return "OFSS Bihar 11th Admission और Bihar Polytechnic के फॉर्म भरे जा रहे हैं। 'Admissions' सेक्शन चेक करें।";
    } 
    else if (text.includes("result") || text.includes("रिजल्ट") || text.includes("परिणाम")) {
        return "रिजल्ट की जानकारी के लिए 'Results' बॉक्स देखें। आप दुकान पर आकर भी अपना रिजल्ट और प्रिंटआउट निकलवा सकते हैं।";
    } 
    else if (text.includes("print") || text.includes("photo") || text.includes("प्रिंट")) {
        return "हाँ, हमारे पास EPSON का हाई-क्वालिटी कलर प्रिंटर है। आप डॉक्यूमेंट या फोटो प्रिंट करवा सकते हैं।";
    }
    else if (text.includes("address") || text.includes("दुकान कहाँ है") || text.includes("location")) {
        return "हमारी दुकान बांका, बिहार में है। विस्तृत जानकारी के लिए नीचे Footer में देखें।";
    }
    else {
        return "माफ़ करें, मैं समझ नहीं पाया। कृपया 'vacancy', 'admission', या 'result' लिखकर पूछें, या सीधे दुकान पर संपर्क करें।";
    }
}

// Enter बटन दबाने पर मैसेज सेंड होना
function handleKeyPress(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
}