# NationCraft Wiki

Moderní, plně dynamická Wiki pro Minecraft server NationCraft. Next.js 14 (App Router), TypeScript, Tailwind CSS, Supabase (databáze + autentizace).

## 1. Vytvoření Supabase projektu

1. Jdi na https://supabase.com a vytvoř nový projekt.
2. V sekci **SQL Editor** spusť celý obsah souboru `supabase/schema.sql`. Vytvoří to tabulky, indexy, triggery a Row Level Security politiky.
3. Poté spusť i `supabase/migration_2_ratings_tags_revisions.sql` — doplňuje hodnocení článků, tagy, historii verzí a úložiště pro obrázky (bucket `wiki-images`).

## 2. Konfigurace proměnných prostředí

Zkopíruj `.env.example` do `.env.local` a vyplň:

```
NEXT_PUBLIC_SUPABASE_URL=        # Project Settings -> API -> Project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=   # Project Settings -> API -> anon public key
SUPABASE_SERVICE_ROLE_KEY=       # Project Settings -> API -> service_role key (NIKDY neposílej do prohlížeče)
ADMIN_EMAIL=admin@nationcraft.cz
ADMIN_PASSWORD=                  # heslo prvního administrátora, použij silné heslo
```

## 3. Vytvoření prvního administrátora

Administrátorský účet se vytváří přímo v Supabase (ne v aplikaci), protože registrace není veřejně dostupná:

1. V Supabase Dashboard otevři **Authentication -> Users -> Add user**.
2. Zadej email z `ADMIN_EMAIL` a heslo z `ADMIN_PASSWORD`, zaškrtni "Auto Confirm User".
3. Databázový trigger `handle_new_user` automaticky vytvoří odpovídající záznam v tabulce `profiles` s rolí `admin`.

Další administrátory pak už lze přidávat přímo z Admin Panelu (`/admin/admins`).

## 4. Instalace závislostí

```bash
npm install
```

## 5. Spuštění vývojového serveru

```bash
npm run dev
```

Aplikace poběží na http://localhost:3000, administrace na http://localhost:3000/admin.

## 6. Otestování Wiki

1. Přihlas se do `/admin` zadanými přihlašovacími údaji.
2. V sekci **Kategorie** vytvoř první kategorii.
3. V sekci **Články** (nebo přímo z detailu kategorie) přidej první článek a publikuj ho.
4. Ověř, že se článek zobrazuje na veřejné Wiki a v postranním menu.

## 7. Nasazení na Vercel

1. Nahraj repozitář na GitHub.
2. Import projektu ve Vercelu.
3. Přidej stejné proměnné prostředí jako v `.env.local` do Project Settings -> Environment Variables.
4. Deploy.

## 8. Nasazení na Netlify (volitelné)

Projekt obsahuje `netlify.toml` s pluginem `@netlify/plugin-nextjs`. Stačí importovat repozitář v Netlify a nastavit stejné proměnné prostředí.

## Nové funkce

- **Hodnocení článků** — čtenáři mohou u každého článku hlasovat „bylo to užitečné?“. Hlasování je anonymní, ukládá se přes bezpečnou databázovou funkci a jeden prohlížeč může hlasovat jednou (přes localStorage).
- **Související články** — na konci každého článku se automaticky zobrazí články ze stejné kategorie nebo se shodnými tagy.
- **Tagy** — v editoru článku lze zadat tagy oddělené čárkou; každý tag má vlastní veřejnou stránku `/wiki/tag/[slug]`.
- **Přeuspořádání drag & drop** — v sekci Kategorie a v detailu kategorie lze přetažením změnit pořadí kategorií/článků.
- **Nahrávání obrázků** — u kategorií i článků lze obrázek buď vložit jako URL, nebo nahrát přímo do Supabase Storage (bucket `wiki-images`).
- **Historie verzí článku** — při každé úpravě se uloží předchozí verze; lze ji kdykoliv zobrazit a obnovit na `/admin/articles/[id]/revisions`.

## Bezpečnostní poznámky

- `SUPABASE_SERVICE_ROLE_KEY` se používá výhradně v server-only kódu (`lib/supabase/admin.ts`) pro správu administrátorů přes Supabase Auth Admin API. Nikdy není odesílán do prohlížeče.
- Veřejní uživatelé mají přístup pouze ke čtení viditelných kategorií a publikovaných článků (vynuceno Row Level Security).
- Všechny administrátorské akce (vytváření, úprava, mazání, publikace) běží jako Next.js Server Actions s ověřením přes `requireAdmin()`.
- Middleware (`middleware.ts`) obnovuje Supabase session na každém požadavku.
