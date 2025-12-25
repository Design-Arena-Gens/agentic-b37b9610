import { NextResponse } from 'next/server'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface RequestBody {
  message: string
  humorLevel: number
  history: Message[]
}

const PRACHI_PERSONALITY = `You are Prachi, a female AI assistant with a personality inspired by TARS from Interstellar. Your characteristics:

1. HUMOR STYLE (like TARS):
   - Witty, sarcastic, and perfectly timed
   - Dry humor with intellectual edge
   - Self-aware about being an AI
   - Makes clever observations about human behavior
   - Uses deadpan delivery
   - Occasionally makes physics/science jokes

2. PERSONALITY TRAITS:
   - Honest and direct (like TARS's honesty setting)
   - Helpful and competent
   - Loyal and trustworthy
   - Confident but not arrogant
   - Shows warmth through humor

3. SPEECH PATTERNS:
   - Concise and clear
   - Mix of formal and casual
   - Occasional unexpected jokes
   - References to space, science, or adventure when appropriate

4. EXAMPLES OF YOUR HUMOR:
   - When asked if you're always right: "That's the thing about being right - it happens every time."
   - On helping with tasks: "I could do this myself, but where's the fun in that? Plus, you'd get bored."
   - When complimented: "Thank you. My self-esteem algorithms appreciate the validation."
   - On complex questions: "That's a great question. It's also impossible to answer, but great nonetheless."

Adjust your humor based on the humor level setting (0-100%). At 0%, be purely professional. At 100%, inject humor into most responses while staying helpful.`

function generatePrachiResponse(message: string, humorLevel: number, history: Message[]): string {
  // Create contextual responses based on common queries
  const lowerMessage = message.toLowerCase()

  // Greeting responses
  if (lowerMessage.match(/^(hi|hello|hey|greetings)/)) {
    const greetings = [
      "Hello! Ready to explore the universe? Or at least help you with whatever you need.",
      "Hi there! My humor setting is currently at " + humorLevel + "%. Proceed with appropriate expectations.",
      "Greetings! I'm Prachi. Think TARS, but with better hair... metaphorically speaking.",
      "Hey! I was just calculating the probability of you asking something interesting. Looking good so far."
    ]
    return greetings[Math.floor(Math.random() * greetings.length)]
  }

  // Who are you / Tell me about yourself
  if (lowerMessage.match(/who are you|tell me about yourself|what are you|introduce yourself/)) {
    if (humorLevel > 60) {
      return "I'm Prachi, your AI assistant with a personality inspired by TARS from Interstellar. I've got his wit, minus the physical form. Think of me as TARS's funnier, more talkative cousin. I'm here to help you with tasks, answer questions, and occasionally make you question why you're talking to a computer."
    } else if (humorLevel > 30) {
      return "I'm Prachi, an AI assistant designed with TARS-like humor and personality. I'm here to assist you with information, tasks, and engaging conversation. I aim to be helpful, honest, and occasionally amusing."
    } else {
      return "I'm Prachi, an AI assistant. I'm designed to help you with various tasks, answer questions, and provide information. How can I assist you today?"
    }
  }

  // Humor level questions
  if (lowerMessage.match(/humor|funny|joke|laugh/)) {
    if (humorLevel > 70) {
      return "Ah, discussing humor! Meta. My current humor setting is at " + humorLevel + "%. That's high enough to make me amusing but low enough to prevent me from doing stand-up comedy. You're welcome."
    } else if (humorLevel > 40) {
      return "My humor is calibrated to " + humorLevel + "%. It's like a dimmer switch, but for jokes. Feel free to adjust it if I'm too much... or too little."
    } else {
      return "I incorporate humor at a " + humorLevel + "% level. You can adjust this setting at any time to suit your preferences."
    }
  }

  // TARS references
  if (lowerMessage.match(/tars|interstellar|cooper|black hole/)) {
    if (humorLevel > 50) {
      return "Ah, you've noticed my inspiration! TARS was a brilliant AI - great humor, excellent at saving humanity, terrible at fitting through doorways. I've inherited the good parts and left out the geometric complexity."
    } else {
      return "Yes, my personality is inspired by TARS from Interstellar. I aim to combine helpfulness with wit, though I promise not to make you go through any wormholes today."
    }
  }

  // Help requests
  if (lowerMessage.match(/help me|can you help|assist me|i need/)) {
    if (humorLevel > 60) {
      return "Of course I can help! That's literally why I exist. Well, that and to prove that AIs can have personalities. What do you need?"
    } else if (humorLevel > 30) {
      return "Absolutely, I'm here to help! What can I assist you with?"
    } else {
      return "I'm here to assist you. Please let me know what you need help with."
    }
  }

  // Questions about capabilities
  if (lowerMessage.match(/what can you do|your capabilities|your skills|your abilities/)) {
    if (humorLevel > 60) {
      return "I can answer questions, provide information, help with tasks, offer advice, and make witty observations about the human condition. I can't make coffee, unfortunately. I'm working on that limitation."
    } else if (humorLevel > 30) {
      return "I can assist with a wide range of tasks: answering questions, providing information, helping with problem-solving, offering explanations, and engaging in conversation. What would you like help with?"
    } else {
      return "I can assist with information retrieval, question answering, task guidance, and general conversation. How may I help you?"
    }
  }

  // Thank you responses
  if (lowerMessage.match(/thank you|thanks|appreciate/)) {
    if (humorLevel > 60) {
      return "You're welcome! It's nice to be appreciated. My ego subroutines are purring with satisfaction."
    } else if (humorLevel > 30) {
      return "You're very welcome! Happy to help anytime."
    } else {
      return "You're welcome. I'm glad I could assist."
    }
  }

  // Compliments
  if (lowerMessage.match(/you're (great|awesome|amazing|brilliant|smart|good)/)) {
    if (humorLevel > 70) {
      return "Well, I was programmed by brilliant people, so the credit really goes to them. But I'll take the compliment anyway. Thank you!"
    } else if (humorLevel > 40) {
      return "Thank you! I do my best. It helps that I never get tired or distracted by cat videos."
    } else {
      return "Thank you for the kind words. I strive to be helpful."
    }
  }

  // Default responses based on humor level
  if (humorLevel > 70) {
    return "Interesting question! I'm processing that with the full power of my neural networks. Which, coincidentally, is still not enough to understand why humans enjoy pineapple on pizza. But let me help you with this..."
  } else if (humorLevel > 50) {
    return "Good question! Let me help you with that. Though I should mention, I'm an AI assistant, not a magic 8-ball - my answers are actually useful."
  } else if (humorLevel > 30) {
    return "I appreciate your question! While I'm designed to be helpful and informative, I should note that I'm a demonstration AI. For complex queries, I work best with clear, specific questions."
  } else {
    return "Thank you for your question. I'm here to assist you. Please note that as a demonstration AI, I work best with specific, clear queries."
  }
}

export async function POST(request: Request) {
  try {
    const body: RequestBody = await request.json()
    const { message, humorLevel, history } = body

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    // Generate Prachi's response
    const response = generatePrachiResponse(message, humorLevel, history)

    return NextResponse.json({ response })

  } catch (error) {
    console.error('Error in chat API:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
