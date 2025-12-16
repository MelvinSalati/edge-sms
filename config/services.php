<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Mailgun, Postmark, AWS and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'postmark' => [
        'key' => env('POSTMARK_API_KEY'),
    ],

    'resend' => [
        'key' => env('RESEND_API_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

    
    /*
    |--------------------------------------------------------------------------
    | Default SMS Provider
    |--------------------------------------------------------------------------
    */
    'default' => env('SMS_DEFAULT_PROVIDER', 'zamtel'),

    /*
    |--------------------------------------------------------------------------
    | SMS Providers
    |--------------------------------------------------------------------------
    */ 
    'providers' => [

        'zamtel' => [
            'api_key'  => env('ZAMTEL_SMS_API_KEY'),
            'base_url' => env(
                'ZAMTEL_SMS_BASE_URL',
                'https://bulksms.zamtel.co.zm/api/v2.1/action'
            ),
            'sender_id' => env('ZAMTEL_SMS_SENDER_ID', 'INFO'),
            'timeout' => 30,
        ],

        // future providers
        'twilio' => [
            'sid'    => env('TWILIO_SID'),
            'token'  => env('TWILIO_TOKEN'),
            'from'   => env('TWILIO_FROM'),
        ],
    ],

];
