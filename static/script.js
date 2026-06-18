```javascript
function getTime() {
    let now = new Date();
    return now.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
    });
}

async function sendMessage() {

    let input = document.getElementById("userInput");
    let message = input.value.trim();

    if (message === "") return;

    let chatBox = document.getElementById("chat-box");

    // User Message
    let userDiv = document.createElement("div");
    userDiv.className = "message user";
    userDiv.innerHTML = `
        ${message}
        <br>
        <small>${getTime()}</small>
    `;
    chatBox.appendChild(userDiv);

    input.value = "";

    chatBox.scrollTop = chatBox.scrollHeight;

    // Typing Animation
    let typingDiv = document.createElement("div");
    typingDiv.className = "message bot";
    typingDiv.innerHTML = "🤖 Typing...";
    chatBox.appendChild(typingDiv);

    chatBox.scrollTop = chatBox.scrollHeight;

    try {

        let response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        let data = await response.json();

        typingDiv.remove();

        let botDiv = document.createElement("div");
        botDiv.className = "message bot";

        botDiv.innerHTML = `
            🤖 ${data.response}
            <br>
            <small>${getTime()}</small>
        `;

        chatBox.appendChild(botDiv);

        chatBox.scrollTop = chatBox.scrollHeight;

    } catch (error) {

        typingDiv.remove();

        let errorDiv = document.createElement("div");
        errorDiv.className = "message bot";
        errorDiv.innerHTML = `
            ⚠️ Server Error
            <br>
            <small>${getTime()}</small>
        `;

        chatBox.appendChild(errorDiv);
    }
}

document.getElementById("userInput")
.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        sendMessage();
    }

});
```
