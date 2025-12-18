<?php
// app/Http/Middleware/VerifyJwtTokenApi.php
namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Symfony\Component\HttpFoundation\Response;

class VerifyJwtTokenApi
{
    /**
     * Vérifie la validité du token JWT via le middleware Washburn
     */
    public function handle(Request $request, Closure $next): Response
    {
        $token = $request->bearerToken();

        if (!$token) {
            Log::warning('API: Token manquant', ['url' => $request->fullUrl()]);
            return response()->json(['message' => 'Token manquant'], 401);
        }

        $middlewareUrl = config('services.washburn_middleware.url');
        $apiKey = config('services.washburn_middleware.api_key');

        // --- BYPASS LOCAL DEV ---
        if (str_ends_with($token, '.fake_signature')) {
            // Décoder manuellement le payload (partie 2)
            $parts = explode('.', $token);
            if (count($parts) === 3) {
                $payload = json_decode(base64_decode($parts[1]), true);
                
                // Simuler la réponse positive du middleware
                $request->attributes->set('user', $payload['user'] ?? null);
                return $next($request);
            }
        }

        try {
            // Appel au middleware Washburn pour vérifier le token
            $response = Http::withOptions(['verify' => false])
                ->withHeaders([
                    'Content-Type' => 'application/json',
                    'X-API-KEY' => $apiKey,
                ])
                ->timeout(10)
                ->post("{$middlewareUrl}/api/verify-token", [
                    'token' => $token
                ]);

            $data = $response->json();

            // Token invalide ou erreur
            if ($response->failed() || ($data['status'] ?? '') === 'error') {
                Log::warning('API: Token invalide', [
                    'status' => $response->status(),
                    'message' => $data['message'] ?? 'Token rejeté'
                ]);

                return response()->json([
                    'message' => $data['message'] ?? 'Token invalide ou expiré'
                ], 401);
            }

            // Token valide - Stocker les infos utilisateur dans la requête
            $request->attributes->set('user', $data['data']['user'] ?? null);
            
            // Si un nouveau token est fourni (refresh automatique)
            if (!empty($data['new_token'])) {
                $request->attributes->set('new_token', $data['new_token']);
                // Log::info('API: Token renouvelé automatiquement', [
                //     'user' => $data['data']['user']['login'] ?? 'unknown'
                // ]);
            }

            return $next($request);

        } catch (\Exception $e) {
            Log::error('API: Exception lors de la vérification du token', [
                'error' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
            ]);

            return response()->json([
                'message' => 'Erreur serveur lors de la vérification du token'
            ], 500);
        }
    }
}