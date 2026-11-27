---
title: AI Chatbot for E-commerce Support
short: AI Support Chatbot
category: Conversational AI
order: 1
summary: An AI agent on WhatsApp and webchat that answers shoppers before, during and after a purchase.
role: Product Manager
timeline: "[X] months"
status: Live
image: ""
metrics:
  - value: "~90%"
    label: of queries resolved by AI
  - value: "95%+"
    label: intent accuracy
  - value: "<10%"
    label: escalated to humans
glance:
  problem: Stores were answering the same product, order and return questions all day.
  built: An LLM + RAG agent that answers from each store's own data and checks live order status.
  result: ~90% of queries resolved by AI, with under 10% needing a human.
---

## The problem

Every online store answers the same questions hundreds of times a day. *Is this available in my size? Where is my order? How do I return this?*

Answering by hand is slow and expensive. Rule-based bots are cheap, but they break the moment a shopper phrases something differently. Before a purchase, a slow answer means a lost sale. After it, it means an unhappy customer.

## What I built

1. **Answer from the store's own data.** The agent uses RAG over each store's catalog, policies and FAQs, so answers are specific, not generic.
2. **Check live order status.** Shopify tool calling lets the bot fetch real order and shipment details while it replies.
3. **Hand off the hard cases.** A ticketing module with assignment rules sends complex conversations to the right human agent.
4. **Make it a paid feature.** Packaged as an AI add-on, so the product earns recurring revenue from every store that uses it.

## Key product decisions

**Automate the volume, not everything.** I didn't chase 100% automation. The goal was for AI to handle the repetitive bulk while people handled the conversations that really need judgment.

**Live data beats documents.** Pairing RAG with Shopify tool calling meant the bot could say exactly where an order is, not just quote the shipping policy.

**Tie it to revenue from day one.** Pricing it as an add-on made the AI a revenue line, not a cost centre.

## The impact

- **Automation:** ~90% of customer queries resolved by AI.
- **Quality:** 95%+ intent accuracy, with under 10% escalated to humans.
- **Revenue:** ~₹6–8K average incremental recurring revenue per store.
