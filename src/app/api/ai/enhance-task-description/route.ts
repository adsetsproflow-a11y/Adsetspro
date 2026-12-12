import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

function getLiveOpenAiApiKey(): string {
  if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim() !== '') {
    return process.env.OPENAI_API_KEY.trim();
  }
  return '';
}

function parseEnhancedOutput(rawText: string): {
  suggestedTitle?: string;
  enhancedDescription: string;
} {
  let suggestedTitle = '';
  let enhancedDescription = rawText.trim();

  const titleMatch = rawText.match(/TITLE:\s*([^\r\n]+)/i);
  if (titleMatch?.[1]) {
    suggestedTitle = titleMatch[1].trim();
  }

  const descMatch = rawText.match(/DESCRIPTION:\s*([\s\S]+)/i);
  if (descMatch?.[1]) {
    enhancedDescription = descMatch[1].trim();
  } else if (titleMatch) {
    enhancedDescription = rawText.replace(/TITLE:\s*[^\r\n]+/i, '').trim();
  }

  return {
    suggestedTitle: suggestedTitle || undefined,
    enhancedDescription,
  };
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { title, currentDescription, department, priority } = body;

    const userInput = [title, currentDescription].filter(Boolean).join(' - ').trim();

    if (!userInput) {
      return NextResponse.json(
        { error: 'Please enter a Task Title or draft notes so AI can enhance it.' },
        { status: 400 }
      );
    }

    const openaiApiKey = getLiveOpenAiApiKey();

    const prompt = `You are a senior Product Manager and technical lead in a modern enterprise project management platform.
The user provided draft notes or a task topic (which may be brief, informal, or contain typos):
Input Notes: "${currentDescription || title}"
${title && currentDescription ? `Task Title Provided: "${title}"` : ''}
${department ? `Department Context: ${department}` : ''}
${priority ? `Priority: ${priority}` : ''}

Your instructions:
1. Interpret the user's intent intelligently. For informal phrasing or typos (e.g. "heis good to builf" -> ready to build/develop core feature implementation), expand it into an actionable technical deliverable.
2. Produce a professional task title and structured specification.

Format your response strictly as follows:
TITLE: [Concise 3-7 word task title]
DESCRIPTION:
### 🎯 Objective
[Clear 1-2 sentence summary of what needs to be delivered and why]

### 📋 Key Deliverables & Scope
- [Action item 1]
- [Action item 2]
- [Action item 3]

### ✅ Acceptance Criteria
- [Verifiable criterion 1]
- [Verifiable criterion 2]
- [Verifiable criterion 3]

### 💡 Implementation Guidelines & Edge Cases
- [Technical, workflow, or architecture consideration]

Important:
- Return ONLY the TITLE: and DESCRIPTION: sections.
- Do not output conversational filler (no "Sure! Here is...").`;

    let isRateLimited = false;
    let apiKeyIssue = false;
    let notice: string | undefined;

    // Smart fallback title and description if AI servers are unreachable or rate-limited
    let smartTitle = title || '';
    if (!smartTitle && currentDescription) {
      const lower = currentDescription.toLowerCase();
      if (/buil[fd]|develop|code|implement/i.test(lower)) {
        smartTitle = 'Core Feature Development & Implementation';
      } else if (/design|figma|ui|ux|mockup/i.test(lower)) {
        smartTitle = 'UI/UX Design & Interface Prototyping';
      } else if (/bug|fix|error|issue|defect/i.test(lower)) {
        smartTitle = 'Bug Investigation & Issue Resolution';
      } else if (/test|qa|verify|spec/i.test(lower)) {
        smartTitle = 'Quality Assurance & Specification Verification';
      } else {
        const words = currentDescription.replace(/[^a-zA-Z0-9 ]/g, '').split(/\s+/).slice(0, 5).join(' ');
        smartTitle = words ? words.charAt(0).toUpperCase() + words.slice(1) : 'Deliverable Execution & Task Scope';
      }
    }
    const fallbackTitle = smartTitle || 'Execute Feature Implementation';
    const fallbackDesc = `### 🎯 Objective
${smartTitle ? `Deliver and validate: ${smartTitle}` : 'Develop and deliver the requested task deliverables to standard.'}

### 📋 Key Deliverables & Scope
- Scope and requirements: ${currentDescription || title || 'Core deliverable'}.
- Implement responsive components, state management, and clear UI interactions.
- Validate end-to-end functionality across target scenarios.

### ✅ Acceptance Criteria
- Meets all visual and functional design specifications.
- Verified across desktop and mobile viewports with zero regressions.
- Passes all acceptance and reviewer validation checks.

### 💡 Implementation Guidelines & Edge Cases
- Adhere to project architecture conventions and accessibility guidelines.`;

    if (openaiApiKey) {
      const candidateModels = ['gpt-4o-mini', 'gpt-4.1-mini', 'gpt-4o'];

      for (const model of candidateModels) {
        try {
          const res = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${openaiApiKey}`,
              'Content-Type': 'application/json',
            },
            signal: AbortSignal.timeout(20000),
            body: JSON.stringify({
              model,
              messages: [{ role: 'user', content: prompt }],
              temperature: 0.4,
            }),
          });

          if (res.ok) {
            const data = await res.json();
            const rawText = data?.choices?.[0]?.message?.content;

            if (typeof rawText === 'string' && rawText.trim() !== '') {
              const parsed = parseEnhancedOutput(rawText);
              return NextResponse.json({
                success: true,
                suggestedTitle: parsed.suggestedTitle,
                enhancedDescription: parsed.enhancedDescription,
                provider: model,
              });
            }
          } else if (res.status === 401 || res.status === 403) {
            apiKeyIssue = true;
            notice = 'Invalid or unauthorized OpenAI API key';
            break;
          } else if (res.status === 429) {
            isRateLimited = true;
          }
        } catch (mErr: unknown) {
          const msg = mErr instanceof Error ? mErr.message : String(mErr);
          console.warn(`[OpenAI Model ${model}] Error:`, msg);
        }
      }
    }

    return NextResponse.json({
      success: true,
      suggestedTitle: fallbackTitle,
      enhancedDescription: fallbackDesc,
      provider: 'template-fallback',
      isRateLimited,
      apiKeyIssue,
      notice,
      apiKeyMissing: !openaiApiKey,
    });
  } catch (error: unknown) {
    console.error('Error enhancing task description:', error);
    const msg = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
