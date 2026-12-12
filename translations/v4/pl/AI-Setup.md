---
layout: default
---
# Łączenie z dostawcą i zarządzanie prywatnością
{: #connect-a-provider-and-manage-privacy}

Otwórz **Chat** na pasku narzędzi w TinyCAD Desktop. Przed dołączeniem rysunku lub karty katalogowej zapoznaj się z informacjami o [tym, co jest wysyłane do dostawcy](#settings-privacy-and-saving).

## Konfigurowanie połączenia
{: #set-up-a-connection}

### 1. Wybierz dostawcę
{: #choose-a-provider}

1. Otwórz **Chat** na pasku narzędzi.
2. Kliknij **Click here to Sign in to use AI** albo ikonę koła zębatego **AI settings** w nagłówku panelu.
3. W sekcji **Step 1 — Choose provider** wybierz dostawcę, a następnie kliknij **Next**.

![Ustawienia AI z wyświetlonym etapem wyboru dostawcy](../Images/ai-assistant/setup-provider.png)

Możesz połączyć się z jednym dostawcą naraz.

| Dostawca w TinyCAD | Co jest potrzebne |
| --- | --- |
| **ChatGPT** | Kwalifikujące się płatne konto ChatGPT z użyciem opcji **Sign In with ChatGPT** albo klucz API OpenAI z użyciem opcji **Use API Key**. Logowanie na konto jest dostępne w aplikacji Desktop. |
| **Anthropic Claude** | Klucz API z [Claude Console](https://platform.claude.com/settings/keys), dostęp do API i rozliczenia za używane modele. |
| **Google Gemini** | Klucz API z [Google AI Studio](https://aistudio.google.com/apikey). Niektóre modele mają ograniczony bezpłatny poziom API; obowiązują warunki dostępności i limity. |
| **OpenAI compatible** | Klucz API usługi, bazowy adres URL API oraz model obsługujący wywoływanie narzędzi. |
| **Ollama (hosted locally)** | Działający lokalny serwer Ollama i zainstalowany model obsługujący narzędzia. Modele lokalne nie wymagają klucza API. |

Subskrypcja zwykłej witryny czatu dostawcy nie zapewnia automatycznie rozliczeń za API ani klucza API. Jawna opcja logowania na konto ChatGPT to odrębna metoda połączenia. W przypadku Gemini kreator używa klucza API; zalogowanie się do usługi Google Drive w TinyCAD nie łączy z jej asystentem AI.

### 2. Połącz konto lub klucz API
{: #connect-an-account-or-api-key}

#### Używanie konta ChatGPT
{: #use-a-chatgpt-account}

W TinyCAD Desktop wybierz **ChatGPT**, a następnie **Sign In with ChatGPT** w kroku 2.

1. Kliknij **Sign in with ChatGPT**. Zaloguj się w zewnętrznej przeglądarce.
2. Po wyświetleniu monitu zezwól na korzystanie z planu ChatGPT. Samo zalogowanie się bez włączenia korzystania z planu nie wystarczy, aby wysyłać żądania AI.
3. Wróć do TinyCAD i wybierz model, gdy kreator przejdzie do kroku 3.

Jeśli konto jest zapamiętane, na ekranie pojawi się opcja **Continue as …** lub **Sign in with a different account**. TinyCAD przechowuje naraz jedno konto. Po połączeniu nad polem wiadomości pojawią się **Using ChatGPT plan** i **Manage usage**. Komunikat wyświetlany przy pierwszym użyciu informuje, że żądania korzystają z limitu planu lub dostępnych środków.

![Ustawienia AI Desktop z opcjami Sign In with ChatGPT lub Use API Key](../Images/ai-assistant/setup-chatgpt-desktop.png)

Logowanie do ChatGPT wymaga kwalifikującego się płatnego konta; nadal obowiązują limity konta, obszaru roboczego i aplikacji. W przypadku odrzucenia żądania system nie przełącza się po cichu na rozliczanie za pomocą klucza API. Informacje o połączeniu z planem konta znajdziesz w dokumentacji OpenAI dotyczącej [logowania się za pomocą ChatGPT](https://developers.openai.com/siwc/token-sharing-open-source).

#### Używanie klucza API
{: #use-an-api-key}

1. Utwórz klucz, korzystając z linku do dostawcy wyświetlanego w kroku 2. Sprawdź, czy projekt lub konto ma dostęp do modeli, których chcesz używać.
2. W przypadku **ChatGPT** wybierz **Use API Key**. Inni dostawcy hostowani wyświetlają bezpośrednio stronę wprowadzania klucza.
3. Wklej klucz w polu **API key**. Jest on zamaskowany; w razie potrzeby opcja **Show API key** ujawnia go podczas wpisywania.
4. W przypadku **OpenAI compatible** wprowadź również **API base URL** usługi.
5. Kliknij **Next**. TinyCAD sprawdzi połączenie i automatycznie pobierze dostępne modele.

![Wprowadzanie klucza API ChatGPT z zamaskowanym polem klucza i instrukcjami dostawcy](../Images/ai-assistant/setup-api-key.png)

Jeśli punkt końcowy nie może wyświetlić listy modeli, TinyCAD poprosi o **Model ID** w kroku 2. Wprowadź dokładny identyfikator dostawcy i ponownie kliknij **Next**; sprawdzi go krótkie powitanie. Te testy mogą zużywać limit dostawcy. Jeśli połączenie się nie powiedzie, kreator pozostanie w kroku 2 i wyświetli błąd.

W przypadku Gemini utwórz projekt w Google AI Studio lub wybierz istniejący, a następnie skopiuj jego klucz API do TinyCAD. Na [stronie Google dotyczącej cen Gemini API](https://ai.google.dev/gemini-api/docs/pricing) wyjaśniono, które modele i rodzaje użycia kwalifikują się do bezpłatnego poziomu. Korzystanie z płatnych modeli lub większe użycie może wymagać włączenia rozliczeń.

![Konfiguracja Google Gemini z linkiem do klucza Google AI Studio](../Images/ai-assistant/setup-gemini.png)

### 3. Wybierz model i poziom rozumowania
{: #pick-a-model-and-thinking-level}

Po pomyślnym połączeniu wybierz model w sekcji **Step 3 — Pick Model**, dostosuj ustawienie **Thinking**, a następnie kliknij **Finish**.

![Wybór modelu i suwak Thinking w ostatnim kroku konfiguracji](../Images/ai-assistant/setup-model.png)

Lista modeli na ilustracji jest przykładowa; jej zawartość zależy od dostawcy, punktu końcowego i konta. ChatGPT wyświetla obsługiwane modele Sol, Luna i Astra zwrócone przez Twoje połączenie. Najnowsze wersje są wyświetlane jako pierwsze, starsze opcje znajdują się w sekcji **More models**, a ostatnio używanych wyborów jest zapamiętywanych maksymalnie sześć.

Wybierz model obsługujący **tools**, aby mógł analizować i edytować dokumenty TinyCAD. Do interpretowania obrazów układów lub kart katalogowych zawierających schematy wybierz również model obsługujący **vision**. Ogólny punkt końcowy czatu tekstowego nie wystarczy do wykonania każdego zadania.

Ustawienie **Thinking** obejmuje zakres od **Minimal** do **Max**, a jego wartością początkową jest **Medium**. Dostępne poziomy zależą od dostawcy. Wyższe ustawienia mogą wydłużyć czas odpowiedzi i zwiększyć zużycie limitu; Max oznacza najwyższe ustawienie obsługiwane przez danego dostawcę. Model i poziom rozumowania możesz zmieniać między odpowiedziami za pomocą ikony modelu obok pola wiadomości.

### Alternatywa: użycie lokalnej Ollama
{: #alternative-use-local-ollama}

1. [Zainstaluj Ollama](https://ollama.com/download) i uruchom jej serwer.
2. Pobierz model [obsługujący wywoływanie narzędzi](https://docs.ollama.com/capabilities/tool-calling), używając `ollama pull MODEL_NAME` z rzeczywistą nazwą modelu. W przypadku zadań dotyczących obrazów lub PDF sprawdź również obsługę vision i pojemność kontekstu.
3. W kroku wyboru dostawcy w TinyCAD wybierz **Ollama (hosted locally)**.
4. Użyj **Ollama API URL**, zwykle `http://localhost:11434/v1`, a następnie kliknij **Next**, aby wyświetlić listę zainstalowanych modeli.
5. Wybierz model i poziom rozumowania, a następnie kliknij **Finish**.

![Konfiguracja Ollama z lokalnym adresem URL API i wskazówkami dotyczącymi źródła w przeglądarce](../Images/ai-assistant/setup-ollama.png)

Połączenie z Ollama akceptuje adresy URL localhost i loopback. W przypadku serwera zdalnego wybierz **OpenAI compatible**. Zapewnij lokalnemu modelowi wystarczającą pojemność kontekstu dla rozmowy i narzędzi TinyCAD; zobacz [konfigurację kontekstu Ollama](https://docs.ollama.com/api/openai-compatibility#setting-the-local-context-size).

Żądania do lokalnej Ollama trafiają bezpośrednio na serwer lokalny. Wybierz model działający lokalnie, aby wnioskowanie odbywało się lokalnie: modele chmurowe skonfigurowane za pośrednictwem serwera Ollama nadal mogą korzystać z usługi chmurowej.

Po połączeniu [wypróbuj niewielką zmianę na kopii rysunku](../AI-Tasks/).

## Ustawienia, prywatność i zapisywanie
{: #settings-privacy-and-saving}

Ikona koła zębatego **AI settings** pokazuje bieżącego dostawcę i metodę połączenia, a także ustawienia modelu i poziomu rozumowania oraz przycisk **Save**. W przypadku połączenia kluczem dostępna jest opcja **Clear API key**; w przypadku konta ChatGPT — **Sign out**; w przypadku lokalnej Ollama — **Disconnect Ollama**. Przed skonfigurowaniem innego dostawcy rozłącz bieżące połączenie. Opcja **Cancel** zachowuje istniejące połączenie i zapisane ustawienia.

![Ustawienia AI dla istniejącego połączenia kluczem API](../Images/ai-assistant/connection-settings.png)

Klucze API i historia rozmów pozostają w pamięci aplikacji; klucze nie są zapisywane w ustawieniach ani rysunkach. Po ponownym załadowaniu lub uruchomieniu aplikacji trzeba ponownie wprowadzić klucz API. Niejawne informacje o dostawcy, punkcie końcowym, modelu i poziomie rozumowania mogą być zapamiętywane. Autoryzacja konta ChatGPT jest zarządzana oddzielnie przez lokalne środowisko uruchomieniowe i może przetrwać ponowne uruchomienie; Desktop korzysta z bezpiecznego szyfrowania systemu operacyjnego, jeśli jest ono dostępne.

W przypadku hostowanej AI wiadomości, załączniki oraz treść dokumentu lub podglądy pobierane przez jej narzędzia są wysyłane do wybranego dostawcy. Połączenia hostowane za pomocą klucza API wysyłają żądania bezpośrednio do wybranego punktu końcowego; TinyCAD nie pośredniczy w przekazywaniu żądań do dostawcy. Usługi zgodne muszą zezwalać na dostęp z przeglądarki (CORS) i zwykle używać HTTPS; wyjątkiem jest localhost. Aby pracować całkowicie lokalnie, użyj lokalnego modelu Ollama i dostarczonych lokalnych dokumentów referencyjnych oraz unikaj wyszukiwania symboli online i modeli chmurowych.

Wygenerowane elementy i układy nadal wymagają weryfikacji inżynierskiej. Sprawdź dokładne wyprowadzenia obudowy, wartości znamionowe mocy, napięcie zasilania, poziomy logiczne i limity pracy na podstawie rzeczywistych kart katalogowych. Walidacja strukturalna TinyCAD, kontrola reguł projektowych i kontrola połączeń układu pomagają wykrywać błędy; nie dowodzą jednak, że układ działa, nie zastępują symulacji ani nie potwierdzają przetestowania sprzętu.

## Rozwiązywanie problemów
{: #troubleshooting}

| Objaw | Co sprawdzić |
| --- | --- |
| **Chat jest niedostępny lub go brakuje** | Użyj aktualnej wersji TinyCAD v4. Otwórz zamierzony rysunek lub bibliotekę i poszukaj Chat na pasku narzędzi. |
| **Logowanie do konta ChatGPT jest niedostępne** | Użyj TinyCAD Desktop. Jeśli dostawca to obsługuje, możesz również połączyć się za pomocą klucza API. Zezwól na otwarcie zewnętrznego okna logowania i podczas zatwierdzania włącz korzystanie z planu ChatGPT. |
| **Nie można przejść dalej z kroku 2** | Przeczytaj komunikat o błędzie połączenia. Sprawdź klucz, dostęp do modelu, rozliczenia lub limit API, adres URL punktu końcowego oraz połączenie internetowe. TinyCAD wykonuje tę kontrolę po kliknięciu Next. |
| **Nie pojawiają się modele** | Sprawdź dostęp dostawcy. W przypadku punktów końcowych, które nie udostępniają listy modeli, wpisz wymagany Model ID. Przed połączeniem Ollama zainstaluj model obsługujący narzędzia. |
| **Nie można połączyć się z lokalną Ollama** | Uruchom serwer, sprawdź lokalny adres URL API, zezwól na dokładny adres źródłowy TinyCAD w OLLAMA_ORIGINS, uruchom ponownie Ollama i zezwól na dostęp przeglądarki do sieci lokalnej, jeśli pojawi się monit. |
| **Asystent odpowiada, ale nie może edytować ani odczytywać obrazów** | Sprawdź obsługę narzędzi i vision przez model. Dołącz czytelny wycinek lub mniej stron PDF. |
| **Narzędzie informuje, że rysunek uległ zmianie** | Poproś asystenta o ponowne odczytanie bieżącego stanu i ponów próbę. Wcześniej zastosowane zmiany można cofnąć poleceniem Undo. |
| **Odpowiedź kończy się z powodu limitu dostawcy** | Spróbuj wykonać mniejsze zadanie lub obniżyć poziom rozumowania. TinyCAD może automatycznie ponawiać generowanie niekompletnych odpowiedzi; ponowienia mogą zużywać dodatkowy limit. Zastosowane zmiany można cofnąć. |

Przejdź dalej do [niestandardowych bibliotek symboli](../Custom-symbol-libraries/), [edytowania symboli](../Editing-a-Symbol/), [porządkowania układu](../Layout-Tidy-Up/) lub [symulacji](../Simulation/).
