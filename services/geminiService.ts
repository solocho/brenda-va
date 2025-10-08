import type { Message } from '../types';

// IMPORTANT: This service is a generic n8n webhook handler.
// Despite the filename, it works perfectly with ANY AI model you configure in n8n,
// including OpenAI. The key is that your n8n workflow must return a JSON object
// with a "reply" field containing the AI's text response.
// FIX: Add an explicit `: string` type to widen the type from a literal and allow the comparison below.
const N8N_WEBHOOK_URL: string = 'https://brendablablabla.app.n8n.cloud/webhook-test/chat-assistant';

/**
 * Sends the user's message and chat history to an n8n webhook for processing by an AI agent.
 * @param history The entire chat history, including the latest user message.
 * @returns A promise that resolves to the AI's text response.
 */
export const getAIChatResponse = async (history: Message[]): Promise<string> => {
  // DEVELOPER NOTE: n8n "Test" webhooks will likely fail when called from a browser due to CORS security policies.
  // For a reliable connection, the user must activate their n8n workflow and use the "Production" URL.
  // See `n8n_troubleshooting.md` for a detailed explanation.
  if (N8N_WEBHOOK_URL === 'YOUR_N8N_AI_AGENT_WEBHOOK_URL_HERE') {
    console.warn("n8n webhook URL is not set in services/geminiService.ts. AI features will not work.");
    return "I'm sorry, my AI capabilities are currently offline. Please ask the site administrator to configure the n8n webhook.";
  }

  try {
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      // Your n8n workflow will receive the entire chat history.
      body: JSON.stringify({ history }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error("Webhook responded with an error:", response.status, errorBody);
      // More descriptive error for CORS or network issues.
      if (response.status === 0) {
        return "I'm sorry, I couldn't connect to the AI service. This might be due to a network issue or a security policy (CORS). Please ensure you are using the n8n Production URL, as Test URLs often don't work from a browser.";
      }
      throw new Error(`Webhook responded with status: ${response.status}`);
    }

    // FIX: Proactively handle empty or malformed responses from n8n to prevent JSON parsing errors.
    // This gives the user clear, actionable feedback to fix their workflow.
    const responseText = await response.text();
    if (!responseText) {
        console.error("Empty response from n8n webhook. This usually means the workflow completed but did not return data.");
        const debugMessage = `**Debugging Info:**\nI received an empty response from your n8n workflow. This is a common issue! Please check the following in your n8n setup:\n\n1.  **Webhook Node:** Is 'Response Mode' set to 'Last Node'?\n2.  **Final Node:** Is your final node a 'Set' node that is correctly configured to output a JSON object?\n3.  **Set Node Config:** In your 'Set' node, is 'Keep Only Set' enabled, and do you have a value named 'reply'?\n\nFor a step-by-step guide, please review the \`n8n_guide.md\` file.`;
        return debugMessage;
    }

    let data;
    try {
        data = JSON.parse(responseText);
    } catch (e) {
        console.error("Failed to parse JSON response from webhook:", responseText);
        const debugMessage = `**Debugging Info:**\nI received a response that wasn't valid JSON. Please check your n8n workflow's 'Set' node.\n\n**Expected format:**\n\`{ "reply": "Your AI response here..." }\`\n\n**Actual response received:**\n\`\`\`\n${responseText}\n\`\`\``;
        return debugMessage;
    }
    
    // IMPORTANT: Your n8n workflow should return a JSON object with a 'reply' field.
    // Example: { "reply": "This is the AI's answer." }
    if (typeof data.reply !== 'string') {
        console.error("Invalid response format from webhook. Expected a 'reply' field with a string value.", data);
        const debugMessage = `**Debugging Info:**\nI received an unexpected JSON structure from the automated workflow. Please check your n8n 'Set' node configuration.\n\n**Expected format:**\n\`{ "reply": "Your AI response here..." }\`\n\n**Actual data received:**\n\`\`\`json\n${JSON.stringify(data, null, 2)}\n\`\`\``;
        return debugMessage;
    }

    return data.reply;
  } catch (error: any) {
    console.error("Error getting response from n8n webhook:", error);
     // Provide a more helpful error message for common network failures.
    if (error.message.includes('Failed to fetch')) {
        return "I'm sorry, I couldn't connect to the AI service. This is often caused by using an n8n Test URL from the browser. Please activate your workflow and use the Production URL. See \`n8n_troubleshooting.md\` for help.";
    }
    return "I'm sorry, I'm having a little trouble connecting right now. Please try again in a moment.";
  }
};