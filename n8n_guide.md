# Step-by-Step Guide: Connecting OpenAI to Your Website with n8n

Hello! This guide provides the exact steps to configure your n8n workflow to use **OpenAI** and connect it to your website's AI assistant. Following these instructions will resolve the common "unexpected response" error.

The goal is to make your n8n workflow return a simple JSON object that looks like this:
`{ "reply": "This is the AI's response." }`

---

### Your n8n Workflow Structure

Your workflow should have three nodes connected in this order:

**`Webhook` -> `OpenAI Chat Model` -> `Set`**

---

### Step 1: Configure the `OpenAI Chat Model` Node

1.  Add the **OpenAI Chat Model** node to your workflow.
2.  Connect your OpenAI credentials.
3.  In the **Prompt** field, you need to tell the AI how to behave and give it the conversation history. You can use an expression like this:
    ```
    You are Brenda Callen's helpful AI assistant. Your goal is to answer questions about her virtual assistant services and encourage users to book a consultation.

    Here is the current conversation history:
    {{ JSON.stringify($json.body.history) }}

    Please provide a helpful and friendly response to the last user message.
    ```
    This gives the AI context about its role and the ongoing conversation.

---

### Step 2: Configure the `Set` Node (The Most Important Step!)

This is the final node, and it's responsible for formatting the data correctly for the website. **99% of errors happen here.**

1.  Click on your **`Set`** node to open its settings.
2.  **CRITICAL:** At the top of the settings, find the toggle switch named **"Keep Only Set"** and **TURN IT ON**.
    *   **Why?** This tells n8n to *only* send the data you define below, creating a clean response. If this is off, n8n sends everything from the OpenAI node, which confuses the website.

3.  Under **"Values to Set"**, click **"Add Value"**.
4.  **Key:** In the first box, type `reply` (all lowercase).
5.  **Value:** In the second box, you must use an expression to get the text from the OpenAI node. Click the `f(x)` icon and paste this exact expression:
    ```
    {{ $('OpenAI Chat Model').json.choices[0].message.content }}
    ```
    *Note: If you renamed your OpenAI node from "OpenAI Chat Model" to something else (e.g., "My OpenAI Bot"), you must update the name inside the expression to match.*

### Final `Set` Node Checklist

When you are done, the settings for your `Set` node should look like this:

-   **Keep Only Set:** `ON`
-   **Values:**
    -   **Key:** `reply`
    -   **Value:** `{{ $('OpenAI Chat Model').json.choices[0].message.content }}`

---

### Step 3: Activate Your Workflow & Update the URL (CRITICAL)

Your website **cannot** connect to an n8n **Test URL** due to browser security policies. You must use the **Production URL**.

1.  **Save** your n8n workflow.
2.  At the top-right of the n8n screen, click the toggle to **Activate** your workflow.
3.  Go back to your **Webhook** node and copy its **Production URL**.
4.  Open the file `services/geminiService.ts` in your website's code.
5.  Paste your **Production URL** into the `N8N_WEBHOOK_URL` constant.
6.  Save the file.

**For more details on why this is necessary, see the `n8n_troubleshooting.md` guide.**

Your AI assistant is now fully configured to work with OpenAI!