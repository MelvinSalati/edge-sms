<?php

namespace App\Jobs;

use App\Models\Message;
use App\DTOs\MessageDTO;
use App\Channels\SmsChannel;
use App\Channels\ChannelInterface;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;

class SendMessageJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public function __construct(
        protected Message $message
    ) {}

    public function handle(): void
    {
        try {
            $channel = $this->resolveChannel();

            $dto = new MessageDTO(
                to: $this->message->to,
                body: $this->message->body,
                from: $this->message->from,
                channel: $this->message->channel->key,
                metadata: $this->message->metadata ?? [],
            );

            $response = $channel->send($dto);

            if ($response['success'] ?? false) {
                $this->message->update([
                    'status' => 'sent',
                    'provider_message_id' => $response['provider_id'] ?? null,
                    'response_payload' => $response,
                ]);
            } else {
                throw new \Exception($response['error'] ?? 'Unknown send error');
            }

        } catch (\Throwable $e) {
            $this->message->update([
                'status' => 'failed',
                'error_message' => $e->getMessage(),
            ]);

            Log::error('Message send failed', [
                'message_id' => $this->message->id,
                'error' => $e->getMessage(),
            ]);
        }
    }

    /**
     * Resolve channel dynamically
     */
    protected function resolveChannel(): ChannelInterface
    {
        return match ($this->message->channel->key) {
            'sms'      => app(SmsChannel::class),
            // 'whatsapp' => app(WhatsAppChannel::class),
            // 'telegram' => app(TelegramChannel::class),
            default    => throw new \Exception(
                "Unsupported channel: {$this->message->channel->key}"
            ),
        };
    }
}
