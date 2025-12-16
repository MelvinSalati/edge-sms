import React, { useState } from "react";
import {
    BookOpen,
    Code,
    Zap,
    Lock,
    Server,
    Globe,
    Terminal,
    ChevronRight,
    Copy,
    Check,
    AlertCircle,
    Play,
} from "lucide-react";

export default function ApiDocumentation() {
    const [copied, setCopied] = useState("");
    const [activeTab, setActiveTab] = useState("sms");
    const [activeEndpoint, setActiveEndpoint] = useState("send");

    const copyToClipboard = (text, name) => {
        navigator.clipboard.writeText(text);
        setCopied(name);
        setTimeout(() => setCopied(""), 2000);
    };

    const endpoints = {
        sms: [
            {
                id: "send",
                method: "POST",
                path: "/api/v1/messages/send",
                description: "Send an SMS message",
                parameters: [
                    {
                        name: "to",
                        type: "string",
                        required: true,
                        description: "Recipient phone number (E.164 format)",
                    },
                    {
                        name: "body",
                        type: "string",
                        required: true,
                        description: "Message content",
                    },
                    {
                        name: "from",
                        type: "string",
                        required: false,
                        description: "Sender ID or phone number",
                    },
                    {
                        name: "callback_url",
                        type: "string",
                        required: false,
                        description: "Webhook URL for delivery updates",
                    },
                ],
            },
            {
                id: "status",
                method: "GET",
                path: "/api/v1/messages/{message_id}",
                description: "Check message delivery status",
                parameters: [
                    {
                        name: "message_id",
                        type: "string",
                        required: true,
                        description: "Message identifier",
                    },
                ],
            },
        ],
        whatsapp: [
            {
                id: "send",
                method: "POST",
                path: "/api/v1/whatsapp/messages",
                description: "Send a WhatsApp message",
                parameters: [
                    {
                        name: "to",
                        type: "string",
                        required: true,
                        description: "WhatsApp phone number",
                    },
                    {
                        name: "template",
                        type: "string",
                        required: false,
                        description: "Template name",
                    },
                    {
                        name: "parameters",
                        type: "object",
                        required: false,
                        description: "Template parameters",
                    },
                ],
            },
        ],
        webhooks: [
            {
                id: "create",
                method: "POST",
                path: "/api/v1/webhooks",
                description: "Create a webhook endpoint",
                parameters: [
                    {
                        name: "url",
                        type: "string",
                        required: true,
                        description: "Webhook URL",
                    },
                    {
                        name: "events",
                        type: "array",
                        required: true,
                        description: "Events to subscribe to",
                    },
                ],
            },
        ],
    };

    const codeExamples = {
        sendSms: `import axios from 'axios';

const sendSMS = async () => {
  try {
    const response = await axios.post('https://api.edgecomms.com/v1/messages/send', {
      to: '+260970000000',
      body: 'Your verification code is 123456',
      from: 'EDGE',
      callback_url: 'https://your-app.com/webhooks/delivery'
    }, {
      headers: {
        'Authorization': 'Bearer YOUR_API_KEY',
        'Content-Type': 'application/json'
      }
    });
    
    console.log('Message sent:', response.data);
  } catch (error) {
    console.error('Error sending message:', error);
  }
};`,

        laravelExample: `<?php

namespace App\\Http\\Controllers;

use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Http;

class MessageController extends Controller
{
    public function sendSms(Request $request)
    {
        $response = Http::withHeaders([
            'Authorization' => 'Bearer ' . config('services.edgecomms.api_key'),
            'Content-Type' => 'application/json',
        ])->post('https://api.edgecomms.com/v1/messages/send', [
            'to' => $request->phone,
            'body' => $request->message,
            'from' => 'EDGE',
        ]);
        
        if ($response->successful()) {
            return response()->json([
                'success' => true,
                'message_id' => $response->json('message_id')
            ]);
        }
        
        return response()->json([
            'success' => false,
            'error' => $response->json()
        ], 400);
    }
}`,

        webhookHandler: `const express = require('express');
const app = express();

app.use(express.json());

// Webhook endpoint for message status updates
app.post('/webhooks/message-status', (req, res) => {
  const { message_id, status, timestamp, error } = req.body;
  
  console.log(\`Message \${message_id} is now \${status}\`);
  
  // Update your database
  // Send notification to user
  // Trigger workflows
  
  res.status(200).send('OK');
});

// Webhook endpoint for incoming messages
app.post('/webhooks/incoming', (req, res) => {
  const { from, body, timestamp, message_id } = req.body;
  
  console.log(\`New message from \${from}: \${body}\`);
  
  // Auto-reply
  // Forward to CRM
  // Save to database
  
  res.status(200).send('OK');
});`,
    };

    const webhookEvents = [
        {
            event: "message.sent",
            description: "Message has been sent to the carrier",
            payload: {
                message_id: "msg_123",
                status: "sent",
                timestamp: "2024-01-15T10:30:00Z",
            },
        },
        {
            event: "message.delivered",
            description: "Message has been delivered to recipient",
            payload: {
                message_id: "msg_123",
                status: "delivered",
                timestamp: "2024-01-15T10:31:00Z",
            },
        },
        {
            event: "message.failed",
            description: "Message delivery failed",
            payload: {
                message_id: "msg_123",
                status: "failed",
                error_code: "101",
                error_message: "Invalid phone number",
                timestamp: "2024-01-15T10:30:05Z",
            },
        },
        {
            event: "message.incoming",
            description: "Incoming message received",
            payload: {
                message_id: "msg_456",
                from: "+260970000000",
                body: "Hello there!",
                timestamp: "2024-01-15T10:32:00Z",
            },
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-2">
                            <BookOpen className="w-6 h-6 text-blue-500" />
                            <span className="text-lg font-bold">
                                API Documentation
                            </span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <a href="/" className="text-sm hover:text-blue-500">
                                ← Back to Home
                            </a>
                            <button className="px-4 py-2 text-sm font-medium rounded-lg bg-blue-500 text-white hover:bg-blue-600">
                                Get API Key
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid lg:grid-cols-4 gap-8">
                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 space-y-6">
                            <div className="bg-white rounded-xl border border-gray-200 p-6">
                                <h3 className="font-bold text-lg mb-4">
                                    Quick Start
                                </h3>
                                <ul className="space-y-2">
                                    <li>
                                        <a
                                            href="#authentication"
                                            className="flex items-center text-sm hover:text-blue-500"
                                        >
                                            <ChevronRight className="w-4 h-4 mr-2" />
                                            Authentication
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#sdks"
                                            className="flex items-center text-sm hover:text-blue-500"
                                        >
                                            <ChevronRight className="w-4 h-4 mr-2" />
                                            SDKs & Libraries
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#testing"
                                            className="flex items-center text-sm hover:text-blue-500"
                                        >
                                            <ChevronRight className="w-4 h-4 mr-2" />
                                            Testing
                                        </a>
                                    </li>
                                </ul>
                            </div>

                            <div className="bg-white rounded-xl border border-gray-200 p-6">
                                <h3 className="font-bold text-lg mb-4">
                                    API Endpoints
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <div className="font-medium text-sm text-gray-500 mb-2">
                                            SMS
                                        </div>
                                        <ul className="space-y-1 ml-2">
                                            <li>
                                                <button
                                                    onClick={() => {
                                                        setActiveTab("sms");
                                                        setActiveEndpoint(
                                                            "send"
                                                        );
                                                    }}
                                                    className={`text-sm hover:text-blue-500 ${
                                                        activeTab === "sms" &&
                                                        activeEndpoint ===
                                                            "send"
                                                            ? "text-blue-500 font-medium"
                                                            : ""
                                                    }`}
                                                >
                                                    Send SMS
                                                </button>
                                            </li>
                                            <li>
                                                <button
                                                    onClick={() => {
                                                        setActiveTab("sms");
                                                        setActiveEndpoint(
                                                            "status"
                                                        );
                                                    }}
                                                    className={`text-sm hover:text-blue-500 ${
                                                        activeTab === "sms" &&
                                                        activeEndpoint ===
                                                            "status"
                                                            ? "text-blue-500 font-medium"
                                                            : ""
                                                    }`}
                                                >
                                                    Check Status
                                                </button>
                                            </li>
                                        </ul>
                                    </div>

                                    <div>
                                        <div className="font-medium text-sm text-gray-500 mb-2">
                                            WhatsApp
                                        </div>
                                        <ul className="space-y-1 ml-2">
                                            <li>
                                                <button
                                                    onClick={() => {
                                                        setActiveTab(
                                                            "whatsapp"
                                                        );
                                                        setActiveEndpoint(
                                                            "send"
                                                        );
                                                    }}
                                                    className={`text-sm hover:text-blue-500 ${
                                                        activeTab ===
                                                            "whatsapp" &&
                                                        activeEndpoint ===
                                                            "send"
                                                            ? "text-blue-500 font-medium"
                                                            : ""
                                                    }`}
                                                >
                                                    Send Message
                                                </button>
                                            </li>
                                        </ul>
                                    </div>

                                    <div>
                                        <div className="font-medium text-sm text-gray-500 mb-2">
                                            Webhooks
                                        </div>
                                        <ul className="space-y-1 ml-2">
                                            <li>
                                                <button
                                                    onClick={() => {
                                                        setActiveTab(
                                                            "webhooks"
                                                        );
                                                        setActiveEndpoint(
                                                            "create"
                                                        );
                                                    }}
                                                    className={`text-sm hover:text-blue-500 ${
                                                        activeTab ===
                                                            "webhooks" &&
                                                        activeEndpoint ===
                                                            "create"
                                                            ? "text-blue-500 font-medium"
                                                            : ""
                                                    }`}
                                                >
                                                    Create Webhook
                                                </button>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-xl border border-gray-200 p-6">
                                <h3 className="font-bold text-lg mb-4">
                                    Helpful Links
                                </h3>
                                <ul className="space-y-2">
                                    <li>
                                        <a
                                            href="#"
                                            className="text-sm hover:text-blue-500"
                                        >
                                            Error Codes
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#"
                                            className="text-sm hover:text-blue-500"
                                        >
                                            Rate Limits
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#"
                                            className="text-sm hover:text-blue-500"
                                        >
                                            Best Practices
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#"
                                            className="text-sm hover:text-blue-500"
                                        >
                                            Support
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        {/* Hero Section */}
                        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-8 text-white mb-8">
                            <div className="flex items-center space-x-4 mb-4">
                                <Terminal className="w-8 h-8" />
                                <div>
                                    <h1 className="text-3xl font-bold">
                                        Edge Communications API
                                    </h1>
                                    <p className="opacity-90">
                                        Build powerful communication features
                                        with our REST API
                                    </p>
                                </div>
                            </div>
                            <div className="grid md:grid-cols-3 gap-4 mt-6">
                                <div className="bg-white/20 rounded-lg p-4">
                                    <div className="text-sm opacity-90">
                                        Base URL
                                    </div>
                                    <div className="font-mono">
                                        https://api.edgecomms.com
                                    </div>
                                </div>
                                <div className="bg-white/20 rounded-lg p-4">
                                    <div className="text-sm opacity-90">
                                        Format
                                    </div>
                                    <div className="font-mono">JSON</div>
                                </div>
                                <div className="bg-white/20 rounded-lg p-4">
                                    <div className="text-sm opacity-90">
                                        Version
                                    </div>
                                    <div className="font-mono">v1.0</div>
                                </div>
                            </div>
                        </div>

                        {/* Authentication */}
                        <section
                            id="authentication"
                            className="bg-white rounded-xl border border-gray-200 p-8 mb-8"
                        >
                            <h2 className="text-2xl font-bold mb-6 flex items-center">
                                <Lock className="w-6 h-6 mr-3 text-blue-500" />
                                Authentication
                            </h2>
                            <p className="mb-6">
                                All API requests require authentication using
                                Bearer tokens.
                            </p>

                            <div className="mb-6">
                                <h3 className="font-bold mb-3">
                                    Getting Your API Key
                                </h3>
                                <ol className="list-decimal list-inside space-y-2 text-sm">
                                    <li>Sign up for an account</li>
                                    <li>Navigate to Settings → API Keys</li>
                                    <li>Click "Create New API Key"</li>
                                    <li>Copy your key securely</li>
                                </ol>
                            </div>

                            <div className="bg-gray-900 rounded-lg p-6 mb-6">
                                <div className="flex justify-between items-center mb-4">
                                    <div className="text-white font-mono text-sm">
                                        Example Request with Authentication
                                    </div>
                                    <button
                                        onClick={() =>
                                            copyToClipboard(
                                                `curl -X POST https://api.edgecomms.com/v1/messages/send \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"to": "+260970000000", "body": "Hello"}'`,
                                                "auth"
                                            )
                                        }
                                        className="text-sm px-3 py-1 bg-gray-800 text-white rounded flex items-center"
                                    >
                                        {copied === "auth" ? (
                                            <Check className="w-4 h-4 mr-1" />
                                        ) : (
                                            <Copy className="w-4 h-4 mr-1" />
                                        )}
                                        Copy
                                    </button>
                                </div>
                                <pre className="text-gray-300 text-sm overflow-x-auto">
                                    {`curl -X POST https://api.edgecomms.com/v1/messages/send \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"to": "+260970000000", "body": "Hello"}'`}
                                </pre>
                            </div>

                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                <div className="flex items-start">
                                    <AlertCircle className="w-5 h-5 text-yellow-500 mr-3 mt-0.5" />
                                    <div>
                                        <div className="font-bold text-yellow-800">
                                            Security Warning
                                        </div>
                                        <div className="text-yellow-700 text-sm mt-1">
                                            Never commit API keys to version
                                            control. Use environment variables
                                            in production.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Current Endpoint */}
                        <section className="bg-white rounded-xl border border-gray-200 p-8 mb-8">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <div className="flex items-center space-x-3">
                                        <div className="px-3 py-1 bg-blue-500 text-white text-sm font-medium rounded">
                                            {
                                                endpoints[activeTab]?.find(
                                                    (e) =>
                                                        e.id === activeEndpoint
                                                )?.method
                                            }
                                        </div>
                                        <h2 className="text-2xl font-bold">
                                            {
                                                endpoints[activeTab]?.find(
                                                    (e) =>
                                                        e.id === activeEndpoint
                                                )?.path
                                            }
                                        </h2>
                                    </div>
                                    <p className="text-gray-600 mt-2">
                                        {
                                            endpoints[activeTab]?.find(
                                                (e) => e.id === activeEndpoint
                                            )?.description
                                        }
                                    </p>
                                </div>
                                <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center">
                                    <Play className="w-4 h-4 mr-2" />
                                    Try in Sandbox
                                </button>
                            </div>

                            {/* Parameters */}
                            <div className="mb-8">
                                <h3 className="font-bold text-lg mb-4">
                                    Parameters
                                </h3>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full">
                                        <thead>
                                            <tr className="border-b">
                                                <th className="text-left py-3 px-4">
                                                    Parameter
                                                </th>
                                                <th className="text-left py-3 px-4">
                                                    Type
                                                </th>
                                                <th className="text-left py-3 px-4">
                                                    Required
                                                </th>
                                                <th className="text-left py-3 px-4">
                                                    Description
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {endpoints[activeTab]
                                                ?.find(
                                                    (e) =>
                                                        e.id === activeEndpoint
                                                )
                                                ?.parameters?.map(
                                                    (param, idx) => (
                                                        <tr
                                                            key={idx}
                                                            className="border-b hover:bg-gray-50"
                                                        >
                                                            <td className="py-3 px-4 font-mono">
                                                                {param.name}
                                                            </td>
                                                            <td className="py-3 px-4">
                                                                <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-sm">
                                                                    {param.type}
                                                                </span>
                                                            </td>
                                                            <td className="py-3 px-4">
                                                                {param.required ? (
                                                                    <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-sm">
                                                                        Required
                                                                    </span>
                                                                ) : (
                                                                    <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-sm">
                                                                        Optional
                                                                    </span>
                                                                )}
                                                            </td>
                                                            <td className="py-3 px-4">
                                                                {
                                                                    param.description
                                                                }
                                                            </td>
                                                        </tr>
                                                    )
                                                )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Example Request */}
                            <div className="mb-6">
                                <h3 className="font-bold text-lg mb-4">
                                    Example Request
                                </h3>
                                <div className="bg-gray-900 rounded-lg p-6">
                                    <div className="flex justify-between items-center mb-4">
                                        <div className="text-white font-mono text-sm">
                                            Node.js
                                        </div>
                                        <button
                                            onClick={() =>
                                                copyToClipboard(
                                                    codeExamples.sendSms,
                                                    "request"
                                                )
                                            }
                                            className="text-sm px-3 py-1 bg-gray-800 text-white rounded flex items-center"
                                        >
                                            {copied === "request" ? (
                                                <Check className="w-4 h-4 mr-1" />
                                            ) : (
                                                <Copy className="w-4 h-4 mr-1" />
                                            )}
                                            Copy
                                        </button>
                                    </div>
                                    <pre className="text-gray-300 text-sm overflow-x-auto">
                                        {codeExamples.sendSms}
                                    </pre>
                                </div>
                            </div>

                            {/* Example Response */}
                            <div>
                                <h3 className="font-bold text-lg mb-4">
                                    Example Response
                                </h3>
                                <div className="bg-gray-900 rounded-lg p-6">
                                    <div className="flex justify-between items-center mb-4">
                                        <div className="text-white font-mono text-sm">
                                            200 OK
                                        </div>
                                        <button
                                            onClick={() =>
                                                copyToClipboard(
                                                    `{
  "success": true,
  "message_id": "msg_abc123",
  "status": "queued",
  "estimated_cost": 0.005,
  "timestamp": "2024-01-15T10:30:00Z"
}`,
                                                    "response"
                                                )
                                            }
                                            className="text-sm px-3 py-1 bg-gray-800 text-white rounded flex items-center"
                                        >
                                            {copied === "response" ? (
                                                <Check className="w-4 h-4 mr-1" />
                                            ) : (
                                                <Copy className="w-4 h-4 mr-1" />
                                            )}
                                            Copy
                                        </button>
                                    </div>
                                    <pre className="text-gray-300 text-sm overflow-x-auto">
                                        {`{
  "success": true,
  "message_id": "msg_abc123",
  "status": "queued",
  "estimated_cost": 0.005,
  "timestamp": "2024-01-15T10:30:00Z"
}`}
                                    </pre>
                                </div>
                            </div>
                        </section>

                        {/* Code Examples */}
                        <section
                            id="sdks"
                            className="bg-white rounded-xl border border-gray-200 p-8 mb-8"
                        >
                            <h2 className="text-2xl font-bold mb-6 flex items-center">
                                <Code className="w-6 h-6 mr-3 text-blue-500" />
                                SDKs & Code Examples
                            </h2>

                            <div className="grid md:grid-cols-2 gap-6 mb-8">
                                <div>
                                    <h3 className="font-bold mb-3">
                                        Laravel Example
                                    </h3>
                                    <div className="bg-gray-900 rounded-lg p-4">
                                        <pre className="text-gray-300 text-sm overflow-x-auto">
                                            {codeExamples.laravelExample}
                                        </pre>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-bold mb-3">
                                        Webhook Handler (Node.js)
                                    </h3>
                                    <div className="bg-gray-900 rounded-lg p-4">
                                        <pre className="text-gray-300 text-sm overflow-x-auto">
                                            {codeExamples.webhookHandler}
                                        </pre>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="font-bold mb-4">
                                    Official SDKs
                                </h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {[
                                        "Node.js",
                                        "Python",
                                        "PHP",
                                        "Java",
                                        "Go",
                                        "Ruby",
                                        ".NET",
                                        "Flutter",
                                    ].map((sdk) => (
                                        <div
                                            key={sdk}
                                            className="border rounded-lg p-4 text-center hover:border-blue-500 hover:shadow cursor-pointer"
                                        >
                                            <div className="font-bold">
                                                {sdk}
                                            </div>
                                            <div className="text-sm text-gray-500 mt-1">
                                                Install →
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* Webhooks */}
                        <section className="bg-white rounded-xl border border-gray-200 p-8 mb-8">
                            <h2 className="text-2xl font-bold mb-6 flex items-center">
                                <Server className="w-6 h-6 mr-3 text-blue-500" />
                                Webhooks
                            </h2>

                            <p className="mb-6">
                                Receive real-time updates about message status
                                and incoming messages via webhooks.
                            </p>

                            <div className="space-y-6">
                                {webhookEvents.map((event, idx) => (
                                    <div
                                        key={idx}
                                        className="border rounded-lg p-6 hover:border-blue-500"
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <div className="font-bold text-lg">
                                                    {event.event}
                                                </div>
                                                <div className="text-gray-600">
                                                    {event.description}
                                                </div>
                                            </div>
                                            <div className="px-3 py-1 bg-gray-100 text-gray-800 rounded text-sm">
                                                POST
                                            </div>
                                        </div>
                                        <div className="bg-gray-50 rounded p-4">
                                            <div className="text-sm font-mono text-gray-700 whitespace-pre-wrap">
                                                {JSON.stringify(
                                                    event.payload,
                                                    null,
                                                    2
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Testing */}
                        <section
                            id="testing"
                            className="bg-white rounded-xl border border-gray-200 p-8"
                        >
                            <h2 className="text-2xl font-bold mb-6 flex items-center">
                                <Zap className="w-6 h-6 mr-3 text-blue-500" />
                                Testing & Sandbox
                            </h2>

                            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 mb-6">
                                <div className="flex items-start">
                                    <div className="mr-4">
                                        <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                                            <Globe className="w-6 h-6 text-white" />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg mb-2">
                                            Interactive API Sandbox
                                        </h3>
                                        <p className="text-gray-700 mb-4">
                                            Test our API without sending real
                                            messages. The sandbox environment
                                            simulates all API responses.
                                        </p>
                                        <div className="flex space-x-4">
                                            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                                                Open Sandbox
                                            </button>
                                            <button className="px-4 py-2 border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50">
                                                View Sandbox Docs
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="border rounded-lg p-6">
                                    <h4 className="font-bold mb-3">
                                        Test Phone Numbers
                                    </h4>
                                    <ul className="space-y-2">
                                        <li className="flex justify-between">
                                            <span className="font-mono">
                                                +260970000001
                                            </span>
                                            <span className="text-sm text-green-600">
                                                Always delivers
                                            </span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span className="font-mono">
                                                +260970000002
                                            </span>
                                            <span className="text-sm text-red-600">
                                                Always fails
                                            </span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span className="font-mono">
                                                +260970000003
                                            </span>
                                            <span className="text-sm text-yellow-600">
                                                Simulates delay
                                            </span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="border rounded-lg p-6">
                                    <h4 className="font-bold mb-3">
                                        Test API Keys
                                    </h4>
                                    <div className="space-y-3">
                                        <div>
                                            <div className="text-sm text-gray-500">
                                                Sandbox Key
                                            </div>
                                            <div className="font-mono text-sm bg-gray-100 p-2 rounded">
                                                sk_test_abc123xyz789
                                            </div>
                                        </div>
                                        <div>
                                            <div className="text-sm text-gray-500">
                                                Webhook Testing URL
                                            </div>
                                            <div className="font-mono text-sm bg-gray-100 p-2 rounded">
                                                https://webhook.site/your-unique-url
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
