#include <Adafruit_NeoPixel.h>

// --- Instellingen -------------------------------------------------------------
#define LED_PIN     6		// Datapin van de NeoPixel-strip (verbonden met pin 6)
#define NUM_LEDS    8		// Aantal leds op de strip
#define BRIGHTNESS  50		// Helderheid (0..255), laag houden is veiliger

// Maak een NeoPixel-object aan voor onze strip.
// NEO_GRB + NEO_KHZ800 werkt voor de meeste moderne strips.
Adafruit_NeoPixel strip(NUM_LEDS, LED_PIN, NEO_GRB + NEO_KHZ800);

void setup() {
	Serial.begin(9600);			// Seriële verbinding (moet gelijk zijn aan p5: 9600)
	strip.begin();				// Start de strip
	strip.setBrightness(BRIGHTNESS);

	// Zet eerst alle leds op een basiskleur 
	strip.fill(strip.Color(0, 50, 0), 0, NUM_LEDS);
	
	// Laat de eerste led opvallen (blauw) zodat je ziet dat alles werkt
	strip.setPixelColor(0, strip.Color(0, 0, 255));

	strip.show();				// Verstuur de kleuren naar de leds
}

void loop() {
  // OPDRACHT (schrijf zelf de code):
  // 1) Wacht tot er seriële data beschikbaar is.
  //
  // 2) Lees de binnengekomen waarde als getal.
  //    Afspraken: er komt één byte binnen met de index van de LED (0..NUM_LEDS-1).
  //
  // 3) Controleer of de waarde geldig is (tussen 0 en NUM_LEDS-1).
  //    Ongeldige waarden negeren (niets aanpassen).
  //
  // 4) Zet alle leds terug naar de basiskleur.
  //
  // 5) Geef precies één led — op de ontvangen index — een opvallende kleur.
  //
  // 6) Verstuur de nieuwe kleuren naar de strip.
}
