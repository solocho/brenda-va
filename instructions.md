# n8n Integration Instructions

This guide provides detailed steps to connect your website's interactive features (AI Chat, Forms) to your [n8n](https://n8n.io/) workflows.

## What is a Webhook?

A webhook is a URL that allows applications to send automated messages or information to other applications. In n8n, the "Webhook" node generates a unique URL. When your website sends data to this URL, it triggers your n8n workflow.

### CRITICAL: Test URL vs. Production URL

-   **Test URL:** Use this **only** for sending test data from inside the n8n editor or from a server-side tool like Postman/cURL. **It will NOT work with your live website** due to browser security policies (CORS).
-   **Production URL:** Once you have **activated** your workflow, this is the URL you **must** use in your website's code.

**If your webhook isn't receiving data from the website, the number one cause is using the Test URL.** For a detailed guide on this, see `n8n_troubleshooting.md`.

**How to get your Production Webhook URL in n8n:**
1.  Create your workflow (e.g., `Webhook` -> `AI Node` -> `Set`).
2.  **Save** the workflow.
3.  **Activate** the workflow using the toggle switch at the top-right of the n8n canvas.
4.  Open the Webhook node's settings again.
5.  Click the copy icon next to the **Production URL**. This is the URL you will paste into your code.

---

<!--
NOTE: The AI Chat Assistant is currently disabled in the code.
To re-enable it, uncomment the AIChatWidget component in `App.tsx` and then uncomment the section below.

## Part 1: Connecting the AI Chat Assistant

The AI Chat Widget sends the entire conversation history to n8n and expects a simple text response back.

### Step 1: Create the n8n Workflow

1.  Start a new n8n workflow.
2.  Add a **Webhook** node.
    *   Set **HTTP Method** to `POST`.
    *   Set **Response Mode** to `Last Node`. This is crucial for sending the AI's reply back to the website.
3.  Add an **AI / Language Model** node (e.g., "OpenAI Chat Model", "Google Gemini", etc.) after the Webhook node.
4.  In the AI node's "Prompt" field, you need to format the incoming history for the AI. The history will be available from the Webhook node. An example prompt could be:
    *   `Based on this conversation history: {{ JSON.stringify($json.body.history) }}, provide a helpful response to the last user message.`
5.  Add a **Set** node after the AI node. This node will format the final response.
    *   **CRITICAL:** Turn on the "Keep Only Set" option.
    *   Create a new value named `reply`.
    *   Set its value to the output of your AI node (e.g., `{{ $json.choices[0].message.content }}` for OpenAI).
6.  Your workflow should look like this: `Webhook` -> `AI Model` -> `Set`. You do not need to connect the `Set` node back to the webhook.

### Step 2: Understand the Data Format

*   **Data Sent to n8n:** The website sends a JSON object with a single key, `history`, which is an array of message objects.
    ```json
    {
      "history": [
        { "sender": "ai", "text": "Hi there! How can I help?" },
        { "sender": "user", "text": "What services do you offer?" }
      ]
    }
    ```
*   **Data Expected from n8n:** Your workflow MUST return a JSON object with a single key, `reply`.
    ```json
    {
      "reply": "Brenda offers services like Admin Management, Calendar Scheduling, and Social Media Support."
    }
    ```

### Step 3: Update the Website Code

1.  Copy your n8n Webhook's **Production URL**.
2.  Open the file `services/geminiService.ts`.
3.  Find the constant `N8N_WEBHOOK_URL`.
4.  Replace the placeholder string `'YOUR_N8N_AI_AGENT_WEBHOOK_URL_HERE'` with your actual n8n **Production URL**.

```typescript
// in services/geminiService.ts

// n8n Integration Point: AI Chatbot
// Replace this URL with the one from your n8n webhook workflow that handles AI chat responses.
const N8N_WEBHOOK_URL = 'https://your-n8n-instance.com/webhook/your-ai-chat-id';
```

Your AI chat widget is now connected!

-->

## Part 1: Connecting the Contact Form

The process for the contact form is to create a webhook in n8n to receive the data, then update the website to send the data to that webhook.

### n8n Workflow for the Form

1.  Create a new n8n workflow.
2.  Add a **Webhook** node.
3.  Add nodes to process the data (e.g., a **Google Sheets** node to save the data, an **Email** node to send a notification, or a **CRM** node).
4.  **Activate** the workflow and copy the Webhook's **Production URL**.

### Connecting the "Work With Me" Contact Form

This form collects more detailed information.

*   **File:** `pages/WorkWithMePage.tsx`
*   **Function:** `handleFormSubmit`
*   **Action:** Uncomment the `fetch` call and replace `'YOUR_N8N_CONTACT_WEBHOOK_URL'` with your **Production URL**.

Your form is now connected and will send data directly to your n8n workflow for processing.