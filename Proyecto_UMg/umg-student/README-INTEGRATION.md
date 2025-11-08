# UMG - App Móvil (Ionic) - Integración Rápida

Esta carpeta contiene **solo el `src/`** listo para pegar en un proyecto Ionic Angular.

## 1) Crear proyecto base
```bash
npm i -g @ionic/cli
ionic start umg-student blank --type=angular --no-interactive
cd umg-student
```

## 2) Reemplazar `src/`
Copia el contenido de `src/` de este paquete y reemplaza el `src/` del proyecto.

## 3) Dependencias mínimas
```bash
npm install @angular/forms @capacitor/core @capacitor/android
```

Para notificaciones push (opcional):
```bash
npm install @capacitor/push-notifications
npx cap sync
```

## 4) Definir URL del backend
Edita `src/environments/environment.ts`:
```ts
export const environment = {
  production: false,
  apiBaseUrl: 'http://10.0.2.2:8080/api' // o tu URL
};
```

## 5) Ejecutar en web
```bash
ionic serve
```

## 6) Android
```bash
npx cap init umg-student com.umg.student
npx cap add android
npx cap open android
```

En Android Studio compila un APK/AAB. Asegúrate de instalar **SDK 34+** y usar **Java 17**.

## 7) API esperada (Spring Boot)
- `POST /api/auth/login` → `{ token, student: { id, name, email } }`
- `GET /api/students/me/courses`
- `GET /api/students/me/courses/{id}/grades`
- `GET /api/students/me/transcript`

El `JwtInterceptor` añade `Authorization: Bearer <token>` automáticamente.

## 8) Ajustes útiles
- Cambia el `app-routing.module.ts` si agregas más pestañas.
- Agrega almacenamiento seguro si deseas guardar el token en **Native Storage**.
