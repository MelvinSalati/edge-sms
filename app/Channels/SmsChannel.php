<?php

namespace App\Channels;

use App\DTOs\MessageDTO;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class SmsChannel implements ChannelInterface
{
    public function send(MessageDTO $message): array
    {
        try {
            // ZAMTEL Bulk SMS API endpoint from documentation
            $apiKey = config('sms.zamtel.api_key','56880adeae8603a9ae4b52d75d7c2b1f'); // Should be stored in config
            $baseUrl = config('sms.zamtel.base_url', 'https://bulksms.zamtel.co.zm/api/v2.1/action/send');
            
            // Format the URL according to ZAMTEL API specification
            $url = $this->buildZamtelUrl($baseUrl, $apiKey, $message);
            
            // Make HTTP GET request (as per ZAMTEL documentation)
            $response = Http::get($url);
            
            // Parse the response
            if ($response->successful()) {
                $responseData = $response->json();
                
                return [
                    'success' => true,
                    'provider_id' => $responseData['message_id'] ?? $responseData['id'] ?? null,
                    'error' => null,
                    'raw_response' => $responseData,
                ];
            }

            return [
                'success' => false,
                'provider_id' => null,
                'error' => $response->body(),
                'raw_response' => $response->json() ?? [],
            ];

        } catch (\Exception $e) {
            Log::error('ZAMTEL SMS send error: '.$e->getMessage(), [
                'message' => $message,
                'trace' => $e->getTraceAsString()
            ]);
            
            return [
                'success' => false,
                'provider_id' => null,
                'error' => $e->getMessage(),
                'raw_response' => [],
            ];
        }
    }
    
    /**
     * Build ZAMTEL API URL according to their specification
     * Format: https://bulksms.zamtel.co.zm/api/v2.1/action/send/api_key/:api_key/contacts/:contacts/senderId/:sender_id/message/:message
     */
    private function buildZamtelUrl(string $baseUrl, string $apiKey, MessageDTO $message): string
    {
        // URL encode message content (example shows URL encoding)
        $encodedMessage = urlencode($message->body);
        
        // Format contacts - assuming $message->to is a single number or array
        $contacts = is_array($message->to) ? implode(',', $message->to) : $message->to;
        
        // Build URL path segments
        $url = rtrim($baseUrl, '/') . 
               '/api_key/' . $apiKey .
               '/contacts/' . $contacts .
               '/senderId/' . urlencode($message->from) .
               '/message/' . $encodedMessage; 

               Log::info($url);
        
        return $url;
    }
    
    /**
     * Query SMS stock account balance (as mentioned in documentation)
     */
    public function queryBalance(): array
    {
        try {
            $apiKey = config('sms.zamtel.api_key');
            $balanceUrl = 'https://bulksms.zamtel.co.zm/api/v2.1/action/balance/api_key/' . $apiKey;
            
            $response = Http::get($balanceUrl);
            
            if ($response->successful()) {
                return [
                    'success' => true,
                    'balance' => $response->json('balance'),
                    'raw_response' => $response->json(),
                ];
            }
            
            return [
                'success' => false,
                'balance' => null,
                'error' => $response->body(),
            ];
            
        } catch (\Exception $e) {
            Log::error('ZAMTEL balance query error: ' . $e->getMessage());
            return [
                'success' => false,
                'balance' => null,
                'error' => $e->getMessage(),
            ];
        }
    }
    
    /**
     * Create sender ID (as mentioned in documentation)
     */
    public function createSenderId(string $senderId): array
    {
        try {
            $apiKey = config('sms.zamtel.api_key');
            $url = 'https://bulksms.zamtel.co.zm/api/sms/createSenderID?key=' . $apiKey . '&senderId=' . urlencode($senderId);
            
            $response = Http::get($url);
            
            if ($response->successful()) {
                return [
                    'success' => true,
                    'sender_id' => $senderId,
                    'raw_response' => $response->json(),
                ];
            }
            
            return [
                'success' => false,
                'sender_id' => null,
                'error' => $response->body(),
            ];
            
        } catch (\Exception $e) {
            Log::error('ZAMTEL create sender ID error: ' . $e->getMessage());
            return [
                'success' => false,
                'sender_id' => null,
                'error' => $e->getMessage(),
            ];
        }
    }
}