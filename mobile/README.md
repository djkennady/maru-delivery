# МАРУ — iOS / Android приложение

Expo-обёртка сайта самовывоза + пуш-уведомления о статусе заказа.

Открывает `https://maru-delivery.netlify.app/order`, выглядит как приложение (тёмный splash, иконка, safe area). При смене статуса в админке / Telegram клиент получает пуш: принят → готов к выдаче → выдан.

## Что уже сделано в репо

- `mobile/` — Expo SDK 58 + WebView + `expo-notifications`
- `POST /api/push/register` — сохраняет Expo push token (+ телефон из профиля)
- при `updateOrderStatus` сервер шлёт пуш через Expo Push API
- таблица `push_devices` в `drinkit-delivery/supabase/schema.sql`

## Перед TestFlight / App Store

1. **Apple Developer** (платный аккаунт).
2. В папке `mobile/`:
   ```bash
   npm install
   npx eas-cli@latest login
   npx eas-cli@latest init
   ```
   Подставьте реальный `extra.eas.projectId` в `app.json` (EAS сделает это сам).
3. Примените SQL из `supabase/schema.sql` (блок `push_devices`) в проде.
4. Соберите:
   ```bash
   npx eas-cli@latest build --platform ios --profile preview
   ```
   Для стора: `--profile production`, затем `eas submit`.
5. На устройстве откройте приложение, разрешите уведомления, оформите/сохраните профиль с телефоном — токен привяжется к номеру.

## Локальный запуск

```bash
cd mobile
npm install
npx expo start
```

Пуши на симуляторе ограничены; для реальных пушей нужен development/preview build (`eas build`), не Expo Go (WebView + notifications требуют dev build).

## Как работает связка телефона

1. Приложение получает `ExpoPushToken` и регистрирует его на сервере.
2. WebView читает `localStorage.maru-profile` и передаёт телефон в native.
3. При смене статуса заказа сервер ищет токены по телефону заказа и шлёт пуш.
