<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Tenant;
use App\Models\Channel;
use App\Models\Message;
use App\Models\SenderId;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Validator;
use App\Jobs\SendMessageJob;
use Illuminate\Support\Facades\Cache;

class MessageController extends Controller
{
    /**
     * Send a message (SMS, WhatsApp, Telegram)
     */
    public function send(Request $request)
    {
       
        $validator = Validator::make($request->all(), [
            'tenant_id' => 'required|uuid|exists:tenants,id',
            'channel'   => 'required|string|exists:channels,key',
            'to'        => 'required|string',
            'body'      => 'required|string',
            'sender_id' => 'sometimes|string|max:11', // Optional custom sender ID for SMS
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $tenant = Tenant::findOrFail($request->tenant_id);
        $channel = Channel::where('key', $request->channel)->firstOrFail();

        // Validate SMS specific requirements
        if ($channel->key === 'sms') {
            $smsValidation = $this->validateSmsRequest($request, $tenant);
            if ($smsValidation !== true) {
                return $smsValidation;
            }
        }

        // Create a queued message
        $message = Message::create([
            'id'         => Str::uuid(),
            'tenant_id'  => $tenant->id,
            'channel_id' => $channel->id,
            'direction'  => 'outbound',
            'from'       => $this->getSender($tenant, $channel, $request->sender_id),
            'to'         => $this->formatPhoneNumber($request->to),
            'body'       => $request->body,
            'status'     => 'queued',
            'metadata'   => [
                'original_to' => $request->to,
                'sender_type' => $request->has('sender_id') ? 'custom' : 'default',
            ],
        ]);

        // Dispatch job to queue (Redis/RabbitMQ/Kafka)
        SendMessageJob::dispatch($message);

        return response()->json([
            'message_id' => $message->id,
            'status'     => $message->status,
            'tenant'     => $tenant->name,
            'channel'    => $channel->name,
            'sender'     => $message->from,
            'to'         => $message->to,
        ], 202); // 202 Accepted - request queued for processing
    }

    /**
     * Validate SMS specific requirements
     */
    protected function validateSmsRequest(Request $request, Tenant $tenant)
    {
        // Check if tenant has SMS credits
        if (!$this->hasSmsCredits($tenant)) {
            return response()->json([
                'error' => 'Insufficient SMS credits',
                'balance' => $this->getSmsBalance($tenant)
            ], 402);
        }

        // Validate phone number format for Zambia (assuming ZAMTEL is Zambian)
        $phoneNumber = $this->formatPhoneNumber($request->to);
        if (!$this->isValidZambianNumber($phoneNumber)) {
            return response()->json([
                'error' => 'Invalid phone number format. Expected Zambian number format',
                'expected_format' => '260XXXXXXXXX',
                'provided' => $request->to
            ], 422);
        }

        // Validate custom sender ID if provided
        if ($request->has('sender_id')) {
            $senderValidation = $this->validateSenderId($request->sender_id, $tenant);
            if ($senderValidation !== true) {
                return $senderValidation;
            }
        }

        // Validate message length for SMS
        if (strlen($request->body) > 160) {
            return response()->json([
                'error' => 'SMS message too long',
                'max_length' => 160,
                'actual_length' => strlen($request->body)
            ], 422);
        }

        return true;
    }

    /**
     * Determine sender (SMS number / WhatsApp / Telegram bot)
     * Updated for ZAMTEL SMS sender ID requirements
     */
   /**
 * Determine sender (SMS number / WhatsApp / Telegram bot)
 * Updated for ZAMTEL SMS sender ID requirements
 */
protected function getSender(Tenant $tenant, Channel $channel, ?string $customSenderId = null): string
{
    switch ($channel->key) {
        case 'sms':
            // Use custom sender ID if provided and valid
            if ($customSenderId && $this->validateSenderId($customSenderId, $tenant) === true) {
                return $customSenderId;
            }
            
            // Use tenant's default sender ID if relationship exists
            if (method_exists($tenant, 'senderIds')) {
                $defaultSender = $tenant->senderIds()
                    ->where('channel', 'sms')
                    ->where('is_default', true)
                    ->where('status', 'approved')
                    ->first();
                
                if ($defaultSender) {
                    return $defaultSender->sender_id;
                }
            }
            
            // Fallback to tenant's first device phone number
            $device = $tenant->devices()->where('status', 'online')->first();
            if ($device) {
                return $device->phone_number;
            }
            
            // Final fallback to ZAMTEL as default (as shown in API documentation)
            return '0975995249';
            
            case 'whatsapp':
                return 'WHATSAPP_BOT';
            case 'telegram':
                return 'TELEGRAM_BOT';
            default:
                return 'SYSTEM';
    }
}

    /**
     * Format phone number to Zambian standard
     */
    protected function formatPhoneNumber(string $phone): string
    {
        // Remove all non-numeric characters
        $phone = preg_replace('/[^0-9]/', '', $phone);
        
        // Ensure it starts with 260 for Zambia
        if (strlen($phone) === 9 && substr($phone, 0, 1) !== '0') {
            // Assume it's a local number without country code
            $phone = '260' . $phone;
        } elseif (strlen($phone) === 10 && substr($phone, 0, 1) === '0') {
            // Convert 0XXXXXXXXX to 260XXXXXXXXX
            $phone = '260' . substr($phone, 1);
        }
        
        return $phone;
    }

    /**
     * Validate if number is a valid Zambian format
     */
    protected function isValidZambianNumber(string $phone): bool
    {
        // Remove non-numeric characters
        $phone = preg_replace('/[^0-9]/', '', $phone);
        
        // Check if it starts with 260 and has correct length
        return preg_match('/^260[0-9]{9}$/', $phone) === 1;
    }

    /**
     * Validate custom sender ID
     */
    protected function validateSenderId(string $senderId, Tenant $tenant)
    {
        // Sender ID rules (based on common SMS gateway requirements)
        $rules = [
            'length' => strlen($senderId) >= 3 && strlen($senderId) <= 11,
            'alphanumeric' => preg_match('/^[a-zA-Z0-9]+$/', $senderId) === 1,
            'not_numeric' => !preg_match('/^[0-9]+$/', $senderId), // Can't be all numbers
        ];
        
        if (!$rules['length']) {
            return response()->json([
                'error' => 'Sender ID must be between 3 and 11 characters',
                'actual_length' => strlen($senderId)
            ], 422);
        }
        
        if (!$rules['alphanumeric']) {
            return response()->json([
                'error' => 'Sender ID can only contain letters and numbers',
                'invalid_characters' => preg_replace('/[a-zA-Z0-9]/', '', $senderId)
            ], 422);
        }
        
        if ($rules['not_numeric']) {
            return response()->json([
                'error' => 'Sender ID cannot be all numbers',
            ], 422);
        }
        
        // Check if sender ID is registered for this tenant
        $registeredSender = $tenant->senderIds()
            ->where('sender_id', $senderId)
            ->where('status', 'approved')
            ->first();
            
        if (!$registeredSender) {
            return response()->json([
                'error' => 'Sender ID not registered or not approved for this tenant',
                'sender_id' => $senderId
            ], 403);
        }
        
        return true;
    }

    /**
     * Check if tenant has SMS credits
     */
    protected function hasSmsCredits(Tenant $tenant): bool
    {
        // Cache balance for 5 minutes to avoid too many API calls
        $balance = Cache::remember("tenant_{$tenant->id}_sms_balance", 300, function () use ($tenant) {
            return $this->getSmsBalance($tenant);
        });
        
        return $balance > 0;
    }

    /**
     * Get SMS balance from ZAMTEL API or local database
     */
    protected function getSmsBalance(Tenant $tenant)
    {
        // First check local database record
        $balanceRecord = $tenant->smsBalance;
        $balanceRecord = 100;
        if ($balanceRecord) {
            // return $balanceRecord->balance;
            return $balanceRecord;
        }
        
        // Fallback to API query (you might want to call your SmsChannel's queryBalance method)
        // This would require dependency injection or service call
        return 0;
    }

    /**
     * Get message status
     */
    public function status(string $messageId)
    {
        $message = Message::findOrFail($messageId);
        
        return response()->json([
            'message_id' => $message->id,
            'status' => $message->status,
            'delivered_at' => $message->delivered_at,
            'failed_at' => $message->failed_at,
            'error_message' => $message->error_message,
            'provider_id' => $message->provider_id,
        ]);
    }

    /**
     * Get delivery report (webhook callback from ZAMTEL)
     */
    public function deliveryReport(Request $request)
    {
        // This endpoint would be called by ZAMTEL's webhook
        // You'd need to validate the request signature and update message status
        
        Log::info('ZAMTEL delivery report received', $request->all());
        
        // Validate webhook signature if provided by ZAMTEL
        
        // Update message status based on ZAMTEL's response
        
        return response()->json(['status' => 'received']);
    }
}