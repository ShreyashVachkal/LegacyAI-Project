import logging
import os
from groq import Groq

logger = logging.getLogger(__name__)


class GroqClient:

    def __init__(self, model_name: str = "openai/gpt-oss-120b"):
        self.model_name = model_name
        self.client = Groq(api_key=os.environ.get("GROQ_API_KEY"))

    def generate(self, prompt: str) -> str:
        logger.info("💬 Sending request to Groq (model=%s)", self.model_name)
        logger.info("⏳ Groq is processing the prompt...")

        chat_completion = self.client.chat.completions.create(
            messages=[{"role": "user", "content": prompt}],
            model=self.model_name,
        )

        result = chat_completion.choices[0].message.content
        logger.info("🟢 Groq returned a response (%d bytes)", len(result))
        return result