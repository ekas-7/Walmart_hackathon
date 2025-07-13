import { useState } from "react";
import Groq from "groq-sdk";
import {
  getAdminPanelData,
  getUserAnalytics,
  getSystemPerformance,
} from "@/services/adminDataService";

//this is intentionally done by someone who is stupid.
const GROQ_API_KEY = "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";
const groq = new Groq({ apiKey: GROQ_API_KEY, dangerouslyAllowBrowser: true });

interface Message {
  content: string;
  role: "user" | "assistant";
  toolCalls?: any[];
}

const FUNCTION_DEFINITIONS = [
  {
    name: "get_admin_dashboard_metrics",
    description:
      "Get current admin dashboard metrics including active users, response times, success rates, and revenue data",
    parameters: {
      type: "object",
      properties: {
        metric_type: {
          type: "string",
          enum: ["overview", "detailed", "realtime"],
          description: "Type of metrics to retrieve",
        },
      },
    },
  },
  {
    name: "get_chatbot_performance",
    description:
      "Get chatbot performance metrics including response times, success rates, function call statistics",
    parameters: {
      type: "object",
      properties: {
        time_range: {
          type: "string",
          enum: ["1h", "24h", "7d", "30d"],
          description: "Time range for the metrics",
        },
      },
    },
  },
  {
    name: "get_user_analytics",
    description:
      "Get user analytics data including active users, behavior patterns, conversion rates",
    parameters: {
      type: "object",
      properties: {
        analytics_type: {
          type: "string",
          enum: ["activity", "behavior", "conversion"],
          description: "Type of user analytics to retrieve",
        },
      },
    },
  },
  {
    name: "get_system_performance",
    description:
      "Get system performance metrics including AI bandwidth, database performance, API response times",
    parameters: {
      type: "object",
      properties: {
        component: {
          type: "string",
          enum: ["ai", "database", "api", "all"],
          description: "System component to get performance data for",
        },
      },
    },
  },
  {
    name: "get_business_metrics",
    description:
      "Get business intelligence metrics including revenue, conversion rates, popular products",
    parameters: {
      type: "object",
      properties: {
        metric_category: {
          type: "string",
          enum: ["revenue", "products", "conversion", "trends"],
          description: "Category of business metrics to retrieve",
        },
      },
    },
  },
];

export function useChatbot() {
  const [isLoading, setIsLoading] = useState(false);

  const executeFunction = async (functionName: string, args: any) => {
    try {
      switch (functionName) {
        case "get_admin_dashboard_metrics":
          return await getAdminPanelData(args.metric_type || "overview");

        case "get_chatbot_performance":
          const performanceData = await getSystemPerformance("ai");
          return {
            averageResponseTime: performanceData.aiMetrics.averageResponseTime,
            successRate: performanceData.aiMetrics.successRate,
            totalRequests: performanceData.aiMetrics.totalRequests,
            timeRange: args.time_range || "24h",
          };

        case "get_user_analytics":
          return await getUserAnalytics(args.analytics_type || "activity");

        case "get_system_performance":
          return await getSystemPerformance(args.component || "all");

        case "get_business_metrics":
          const adminData = await getAdminPanelData("detailed");
          return {
            revenue: adminData.revenueGenerated,
            conversionRate: adminData.successRate,
            activeUsers: adminData.activeUsers,
            category: args.metric_category || "revenue",
          };

        default:
          throw new Error(`Unknown function: ${functionName}`);
      }
    } catch (error) {
      console.error(`Error executing function ${functionName}:`, error);
      throw error;
    }
  };

  const sendMessage = async (
    message: string,
    previousMessages: Message[] = []
  ) => {
    setIsLoading(true);

    try {
      const messages = [
        {
          role: "system" as const,
          content: `You are a helpful AI assistant for a Walmart e-commerce admin panel. You have access to real-time data about:
- Admin dashboard metrics (users, performance, revenue)
- Chatbot performance and analytics
- User behavior and conversion data
- To the point answers with relevant metrics
- Answer in key value pair where metircs are relevant
- Keep it as short as possible
- Add a new line after each key value pair

- System performance (AI bandwidth, database, APIs)
- Business intelligence metrics

When users ask about admin panel data, use the appropriate tools to get current information and provide helpful, accurate responses. Be friendly and professional, and explain the data in a clear, actionable way.

Always user markdowns and include relevant metrics when discussing performance or analytics.`,
        },
        ...previousMessages.slice(-10).map((msg) => ({
          role: msg.role,
          content: msg.content,
        })),
        {
          role: "user" as const,
          content: message,
        },
      ];

      const completion = await groq.chat.completions.create({
        messages,
        model: "llama-3.3-70b-versatile",
        tools: FUNCTION_DEFINITIONS.map((func) => ({
          type: "function" as const,
          function: func,
        })),
        tool_choice: "auto",
        temperature: 0.7,
      });

      const assistantMessage = completion.choices[0]?.message;

      if (!assistantMessage) {
        throw new Error("No response from AI");
      }

      let responseContent = assistantMessage.content || "";
      const toolCalls = assistantMessage.tool_calls || [];

      // Execute tool calls if any
      if (toolCalls.length > 0) {
        const toolResults = [];

        for (const toolCall of toolCalls) {
          if (toolCall.type === "function") {
            try {
              const functionArgs = JSON.parse(toolCall.function.arguments);
              const result = await executeFunction(
                toolCall.function.name,
                functionArgs
              );
              toolResults.push({
                toolCallId: toolCall.id,
                functionName: toolCall.function.name,
                result,
              });
            } catch (error) {
              console.error("Tool execution error:", error);
              toolResults.push({
                toolCallId: toolCall.id,
                functionName: toolCall.function.name,
                error: "Failed to execute function",
              });
            }
          }
        }

        // Generate follow-up response with tool results
        const followUpMessages = [
          ...messages,
          assistantMessage,
          ...toolResults.map((result) => ({
            role: "tool" as const,
            content: JSON.stringify(result.result || result.error),
            tool_call_id: result.toolCallId,
          })),
        ];

        const followUpCompletion = await groq.chat.completions.create({
          messages: followUpMessages,
          model: "llama-3.3-70b-versatile",
          temperature: 0.7,
        });

        responseContent =
          followUpCompletion.choices[0]?.message?.content || responseContent;
      }

      return {
        content: responseContent,
        toolCalls: toolCalls.map((tc) => ({
          function: {
            name: tc.function.name,
            arguments: tc.function.arguments,
          },
        })),
      };
    } catch (error) {
      console.error("Error in sendMessage:", error);
      throw new Error("Failed to get AI response. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    sendMessage,
    isLoading,
  };
}
