(function () {
    "use strict";

    const dataElement = document.getElementById("assistant-data");
    const assistant = dataElement ? JSON.parse(dataElement.textContent) : {};
    const panel = document.getElementById("assistant-panel");
    const closeButton = document.getElementById("assistant-close");
    const toggleButton = document.getElementById("assistant-toggle");
    const messages = document.getElementById("assistant-messages");
    const form = document.getElementById("assistant-form");
    const input = document.getElementById("assistant-input");
    const suggestionGroup = document.querySelector(".assistant-suggestions");

    function scrollMessagesToBottom() {
        if (messages) messages.scrollTop = messages.scrollHeight;
    }

    function appendMessage(text, sender) {
        const message = document.createElement("div");
        message.className = "assistant-message assistant-message-" + sender;
        message.textContent = text;
        messages.appendChild(message);
        scrollMessagesToBottom();
        return message;
    }

    function submitQuestion(question) {
        const value = String(question || "").trim();
        if (!value || !messages) return false;
        appendMessage(value, "user");
        if (input) input.value = "";

        const typing = document.createElement("div");
        typing.className = "assistant-message assistant-message-assistant assistant-typing";
        typing.setAttribute("role", "status");
        typing.setAttribute("aria-label", assistant.typing_label);
        for (let index = 0; index < 3; index += 1) {
            typing.appendChild(document.createElement("span"));
        }
        messages.appendChild(typing);
        scrollMessagesToBottom();

        window.setTimeout(() => {
            typing.remove();
            appendMessage(assistant.placeholder_reply, "assistant");
        }, 700);
        return true;
    }

    function setCollapsed(collapsed, { focus = false } = {}) {
        if (!panel) return;
        panel.classList.toggle("assistant-collapsed", collapsed);
        panel.setAttribute("aria-hidden", collapsed ? "true" : "false");
        document.body.classList.toggle("search-ai-collapsed", collapsed);
        toggleButton?.setAttribute("aria-pressed", collapsed ? "false" : "true");
        if (!collapsed && focus) {
            window.setTimeout(() => input?.focus(), 80);
        }
    }

    function openAssistant({ focus = true } = {}) {
        setCollapsed(false, { focus });
        return true;
    }

    function closeAssistant() {
        if (!panel || panel.classList.contains("assistant-collapsed")) return false;
        setCollapsed(true);
        return true;
    }

    function toggleAssistant() {
        if (!panel) return false;
        const willCollapse = !panel.classList.contains("assistant-collapsed");
        setCollapsed(willCollapse, { focus: !willCollapse });
        return !willCollapse;
    }

    window.openAssistant = openAssistant;
    window.closeAssistant = closeAssistant;
    window.toggleAssistant = toggleAssistant;

    closeButton?.addEventListener("click", closeAssistant);
    toggleButton?.addEventListener("click", toggleAssistant);

    form?.addEventListener("submit", (event) => {
        event.preventDefault();
        submitQuestion(input?.value);
    });

    suggestionGroup?.addEventListener("click", (event) => {
        const button = event.target.closest("[data-assistant-suggestion]");
        if (!button) return;
        submitQuestion(button.dataset.assistantSuggestion);
        input?.focus();
    });
})();
