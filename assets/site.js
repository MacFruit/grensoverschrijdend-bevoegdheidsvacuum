/* SANDBOX/assets/site.js: Uniforme navigatie, Ctrl+K zoeken, profielkeuze, spraak, EU-27 kaart & NL-BE dossier */
(function () {
  "use strict";

  const AUDIT_DATA = {"eu27_countries": [{"code": "AT", "country_nl": "Oostenrijk", "country_en": "Austria", "financing_family": "Bismarck", "pressure_group_nl": "Instroom/Budget", "pressure_group_en": "Inflow / Budget", "gain_cluster_nl": "Krappe arbeidsmarkt", "gain_cluster_en": "Tight Labour Market", "collection_flow_nl": "Werkgevers en werknemers dragen verplichte loongebonden sociale premies af via de Oostenrijkse socialezekerheidsfondsen (ÖGK, PVA en AMS).", "collection_flow_en": "Employers and workers pay mandatory payroll contributions to Austrian social insurance funds (ÖGK, PVA, AMS).", "payout_and_coverage_nl": "Zorg, ziekte en pensioen volgen opgebouwde premiejaren en verzekeringsstatus; aanvullende bijstand valt apart onder de deelstaten (Bundesländer).", "payout_and_coverage_en": "Healthcare, sickness, and pensions follow earned contribution years; social assistance remains separate under the federal states (Bundesländer).", "country_pain_and_fix_nl": "Pijnpunt: vrees voor uitkeringsexport zonder prijspeilcorrectie. Voorstel: premie-gekoppelde eenheden met begrensde Eurostat-indexatie en 0 ingreep in Länder-bijstand.", "country_pain_and_fix_en": "Pain: concern over benefit export without price-level adjustment. Fix: 100% contribution-linked units with bounded Eurostat indexation and zero interference in Länder assistance.", "main_objection_en": "Any perception of unbacked welfare inflow or EU rules encroaching on regional Sozialhilfe.", "concrete_safeguard_en": "100% contribution-linked units, legally anchored bounded Eurostat cost-of-living indexation, and strict Article 48 TFEU scope outside Länder assistance.", "eu_support_not_order_nl": "Vrijwillige EU/ISO-vertaaltabel en ESSPASS 2030-vlag via de Administratieve Commissie; geen bevel en volledige behoud van Oostenrijkse wetten.", "eu_support_not_order_en": "Voluntary EU/ISO translation table and ESSPASS 2030 flag via the Administrative Commission; zero mandate and full retention of Austrian law.", "state_benefit_nl": "Oostenrijk bespaart langdurige bezwaarprocedures rond grensuitkeringen en behoudt volledige begrotingscontrole via premie-gekoppelde eenheden en begrensde Eurostat-indexatie.", "business_benefit_nl": "Bedrijven in Wenen, Stiermarken en Tirol werven makkelijker vakmensen uit buurlanden met lagere HR-kosten en voorspelbare digitale A1- en verzuimafhandeling.", "unemployment_impact_nl": "Grensarbeiders uit buurregio's vullen openstaande vacatures in zorg, bouw en techniek zonder angst voor inkomensverlies bij ziekte, wat regionale werkloosheid langs zes grenzen verlaagt.", "disability_protection_nl": "Werknemers met een beperking of chronische ziekte behouden hun opgebouwde rechten via pro-rata clearing en de Europese Gehandicaptenkaart/ESSPASS, zonder eenzijdige last voor de Oostenrijkse Länder.", "neighbours": ["DE", "CZ", "SK", "HU", "SI", "IT"], "neighbor_bridges": [{"neighbor_code": "DE", "neighbor_name_nl": "Duitsland", "neighbor_name_en": "Germany", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers dragen verplichte loongebonden sociale premies af via de Oostenrijkse socialezekerheidsfondsen (ÖGK, PVA en AMS). Zorg, ziekte en pensioen volgen opgebouwde premiejaren en verzekeringsstatus; aanvullende bijstand valt apart onder de deelstaten (Bundesländer).", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid). Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "friction_point_nl": "Hoewel zowel Oostenrijk als Duitsland binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen AT en DE frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Austria and Germany operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the AT–DE corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Oostenrijk en Duitsland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit AT en DE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Austria and Germany: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between AT and DE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "CZ", "neighbor_name_nl": "Tsjechië", "neighbor_name_en": "Czechia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers dragen verplichte loongebonden sociale premies af via de Oostenrijkse socialezekerheidsfondsen (ÖGK, PVA en AMS). Zorg, ziekte en pensioen volgen opgebouwde premiejaren en verzekeringsstatus; aanvullende bijstand valt apart onder de deelstaten (Bundesländer).", "country_b_collection_and_coverage_nl": "Verplichte loonpremies worden afgedragen aan de socialezekerheidsadministratie ČSSZ en aan zelfstandige publieke zorgverzekeraars. Pensioen en ziekte-uitkering volgen premiejaren bij ČSSZ; medische zorg loopt via de gekozen zorgverzekeraar met nationale tarieven.", "friction_point_nl": "Hoewel zowel Oostenrijk als Tsjechië binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen AT en CZ frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Austria and Czechia operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the AT–CZ corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Oostenrijk en Tsjechië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit AT en CZ direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Austria and Czechia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between AT and CZ, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "SK", "neighbor_name_nl": "Slowakije", "neighbor_name_en": "Slovakia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers dragen verplichte loongebonden sociale premies af via de Oostenrijkse socialezekerheidsfondsen (ÖGK, PVA en AMS). Zorg, ziekte en pensioen volgen opgebouwde premiejaren en verzekeringsstatus; aanvullende bijstand valt apart onder de deelstaten (Bundesländer).", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers betalen verplichte loonpremies aan het nationale verzekeringsinstituut Sociálna poisťovňa en aan publieke/private zorgverzekeraars. Ziekte-, invaliditeits- en pensioenuitkeringen worden door Sociálna poisťovňa vastgesteld op basis van premiejaren en medische beoordeling.", "friction_point_nl": "Hoewel zowel Oostenrijk als Slowakije binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen AT en SK frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Austria and Slovakia operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the AT–SK corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Oostenrijk en Slowakije: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit AT en SK direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Austria and Slovakia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between AT and SK, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "HU", "neighbor_name_nl": "Hongarije", "neighbor_name_en": "Hungary", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers dragen verplichte loongebonden sociale premies af via de Oostenrijkse socialezekerheidsfondsen (ÖGK, PVA en AMS). Zorg, ziekte en pensioen volgen opgebouwde premiejaren en verzekeringsstatus; aanvullende bijstand valt apart onder de deelstaten (Bundesländer).", "country_b_collection_and_coverage_nl": "De nationale belastingdienst (NAV) int uniforme sociale bijdragen van werkgevers en werknemers voor zorg, ziekte en pensioen. Dekking en uitkeringen volgen de geregistreerde premie- en arbeidsstatus binnen de centrale staatsfondsen.", "friction_point_nl": "Hoewel zowel Oostenrijk als Hongarije binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen AT en HU frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Austria and Hungary operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the AT–HU corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Oostenrijk en Hongarije: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit AT en HU direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Austria and Hungary: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between AT and HU, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "SI", "neighbor_name_nl": "Slovenië", "neighbor_name_en": "Slovenia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers dragen verplichte loongebonden sociale premies af via de Oostenrijkse socialezekerheidsfondsen (ÖGK, PVA en AMS). Zorg, ziekte en pensioen volgen opgebouwde premiejaren en verzekeringsstatus; aanvullende bijstand valt apart onder de deelstaten (Bundesländer).", "country_b_collection_and_coverage_nl": "Verplichte loonpremies van werkgevers en werknemers stromen naar ZZZS (zorg en ziekte) en ZPIZ (pensioen en invaliditeit). Zorg, ziekte-uitkering en pensioen volgen opgebouwde verzekeringstijdvakken bij ZZZS en ZPIZ, met hoge dagelijkse grensarbeid naar AT en IT.", "friction_point_nl": "Hoewel zowel Oostenrijk als Slovenië binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen AT en SI frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Austria and Slovenia operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the AT–SI corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Oostenrijk en Slovenië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit AT en SI direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Austria and Slovenia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between AT and SI, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "IT", "neighbor_name_nl": "Italië", "neighbor_name_en": "Italy", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers dragen verplichte loongebonden sociale premies af via de Oostenrijkse socialezekerheidsfondsen (ÖGK, PVA en AMS). Zorg, ziekte en pensioen volgen opgebouwde premiejaren en verzekeringsstatus; aanvullende bijstand valt apart onder de deelstaten (Bundesländer).", "country_b_collection_and_coverage_nl": "INPS int loongebonden premies voor pensioen en inkomensvervangende uitkeringen, terwijl de nationale gezondheidsdienst SSN (20 regio's) grotendeels uit belastingen wordt betaald. Uitkeringen volgen de opgebouwde bijdragepositie bij INPS; medische zorg en keuringen lopen via regionale ASL-diensten en INPS-artsen.", "friction_point_nl": "Stelselbotsing tussen Oostenrijk (Bismarck) en Italië (Hybride): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Austria (Bismarck system) and Italy (Hybrid system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the AT–IT border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Oostenrijk en Italië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit AT en IT direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Austria and Italy: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between AT and IT, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_AT_01", "country_or_scope": "AT", "scope_category": "Nationale Audit & Onderzoek (Oostenrijk)", "publication": "Rechnungshof Österreich (Austrian Court of Audit)", "publication_notranslate": true, "title": "Bundesrechnungsabschluss 2024 – Band 4: Sozialversicherung und Grenzgängerverrechnung (Austrian Federal Financial Audit: Social Security and Cross-Border Clearing)", "date": "2025-06", "source_type": "Audit Office", "factual_note_en": "Federal audit examining clearing delays, escrow balances, and cross-border statistical gaps affecting frontier workers settled between Austrian and neighbouring social funds.", "factual_note_nl": "Oostenrijkse rekenkameranalyse naar verrekenachterstanden, geblokkeerde tegoeden en statistische hiaten bij grensarbeiders tussen Oostenrijk en buurfondsen.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}, {"id": "EU27_AT_02", "country_or_scope": "AT", "scope_category": "Nationale Audit & Onderzoek (Oostenrijk)", "publication": "Frankfurter Allgemeine Zeitung (FAZ)", "publication_notranslate": true, "title": "Schweizer Wirtschaft warnt vor Migrationsgrenze (Swiss Business Warns Against Migration Cap: DACH Frontier Mobility)", "date": "2025-11", "source_type": "Press", "factual_note_en": "Economic reporting highlighting dependence on DACH cross-border commuters and tensions over bilateral labour mobility quotas affecting Austria and neighbouring border regions.", "factual_note_nl": "Economische berichtgeving over de afhankelijkheid van grenspendelaars in de DACH-regio en spanningen rond bilaterale mobiliteitsquota.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Wenen, Neder-Oostenrijk, Opper-Oostenrijk, Stiermarken, Tirol, Karinthië, Salzburg, Vorarlberg, Burgenland", "regions_en": "Vienna, Lower Austria, Upper Austria, Styria, Tyrol, Carinthia, Salzburg, Vorarlberg, Burgenland", "history_origin_en": "Before the modern Republic of Austria emerged in 1918, its Alpine and Danubian territory consisted of distinct historical crown lands and duchies: including the Archduchy of Austria, Tyrol, Styria, Carinthia and Salzburg: each forged around its own mountain valleys, guilds and regional customs.", "local_rules_example_en": "Today, federal social insurance sits alongside strong state competence across Austria's nine Bundesländer: minimum income top-ups (Sozialhilfe), housing subsidies and care allowances vary meaningfully between Vienna, Tyrol and Styria.", "regional_flags": [{"name": "Vienna", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#dc2626\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}, {"name": "Tyrol", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#dc2626\"/></svg>"}, {"name": "Styria", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#15803d\"/></svg>"}, {"name": "Salzburg", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#dc2626\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}]}, {"code": "BE", "country_nl": "België", "country_en": "Belgium", "financing_family": "Bismarck", "pressure_group_nl": "Decentraal/Federale kassen", "pressure_group_en": "Decentralised / Federal Funds", "gain_cluster_nl": "Krappe arbeidsmarkt", "gain_cluster_en": "Tight Labour Market", "collection_flow_nl": "RSZ int loongebonden sociale bijdragen van werkgevers en werknemers en verdeelt deze over de federale takken (RIZIV, RVA, FPD).", "collection_flow_en": "RSZ collects wage-based social contributions from employers and workers and allocates them across federal branches (RIZIV, RVA, FPD).", "payout_and_coverage_nl": "Ziekte-, invaliditeits- en pensioenrechten worden berekend op basis van gewerkte tijdvakken en medische erkenning via ziekenfondsen en RIZIV.", "payout_and_coverage_en": "Sickness, invalidity, and pension entitlements follow worked periods and medical recognition through health funds and RIZIV.", "country_pain_and_fix_nl": "Pijnpunt: vastlopende grensdossiers met buurlanden (zoals anderhalf jaar 0 EESSI-berichten) naast federale/gewestelijke bevoegdheidsgrenzen. Voorstel: Benelux-proeftuin (art. 350 VWEU) met één nationaal vertaalpunt en 100% pro-rata clearing.", "country_pain_and_fix_en": "Pain: stalled cross-border files (18 months at 0 EESSI messages) alongside federal-regional boundaries. Fix: Benelux pilot (Article 350 TFEU) with one national hub and 100% pro-rata clearing.", "main_objection_en": "Any proposal creating new federal-regional jurisdiction disputes or forcing Belgium to finance foreign careers.", "concrete_safeguard_en": "Benelux legal base (Article 350 TFEU), one national translation desk under Belgian authority (zero state reform), and 100% annual pro-rata clearing.", "eu_support_not_order_nl": "Vrijwillige technische standaardisatie op EESSI/ESSPASS en Benelux-coördinatie zonder ingreep in de Belgische staatshervorming.", "eu_support_not_order_en": "Voluntary technical standardisation on EESSI/ESSPASS and Benelux coordination with zero interference in Belgian institutional structure.", "state_benefit_nl": "België ontlast ziekenfondsen, het RIZIV en eerstelijnsloketten door voorspelbare digitale verrekening met Nederland, Frankrijk en Luxemburg zonder nieuwe staatshervorming.", "business_benefit_nl": "Belgische werkgevers en haven- en technologiesectoren in Vlaanderen, Brussel en Wallonië verliezen minder tijd aan trage grensdossiers en complexe bilaterale loonadministratie.", "unemployment_impact_nl": "Werkzoekenden in Belgische en aangrenzende grensregio's nemen sneller werk over de grens aan doordat de sociale inkomensval aan de grens wegvalt, wat openstaande knelpuntvacatures opvult.", "disability_protection_nl": "Mensen met een handicap of langdurige ziekte houden één erkende functionele status gekoppeld aan ESSPASS 2030, terwijl elk werkland exact betaalt voor zijn eigen premiejaren.", "neighbours": ["NL", "DE", "LU", "FR"], "neighbor_bridges": [{"neighbor_code": "NL", "neighbor_name_nl": "Nederland", "neighbor_name_en": "Netherlands", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "RSZ int loongebonden sociale bijdragen van werkgevers en werknemers en verdeelt deze over de federale takken (RIZIV, RVA, FPD). Ziekte-, invaliditeits- en pensioenrechten worden berekend op basis van gewerkte tijdvakken en medische erkenning via ziekenfondsen en RIZIV.", "country_b_collection_and_coverage_nl": "Combinatie van verplichte nominale zorgpolis plus inkomensafhankelijke zorgbijdrage (Zvw), werknemerspremies via de Belastingdienst voor UWV (WIA/WW) en volksverzekeringen via SVB (AOW). AOW-opbouw hangt aan woon-/werkjaren (SVB), arbeidsongeschiktheid aan loonverlieskeuring (UWV) en zorg aan polis en CAK-verdragsregels.", "friction_point_nl": "Stelselbotsing tussen België (Bismarck) en Nederland (Hybride): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Belgium (Bismarck system) and Netherlands (Hybrid system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the BE–NL border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen België en Nederland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit BE en NL direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Belgium and Netherlands: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between BE and NL, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "DE", "neighbor_name_nl": "Duitsland", "neighbor_name_en": "Germany", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "RSZ int loongebonden sociale bijdragen van werkgevers en werknemers en verdeelt deze over de federale takken (RIZIV, RVA, FPD). Ziekte-, invaliditeits- en pensioenrechten worden berekend op basis van gewerkte tijdvakken en medische erkenning via ziekenfondsen en RIZIV.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid). Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "friction_point_nl": "Hoewel zowel België als Duitsland binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen BE en DE frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Belgium and Germany operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the BE–DE corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen België en Duitsland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit BE en DE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Belgium and Germany: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between BE and DE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "LU", "neighbor_name_nl": "Luxemburg", "neighbor_name_en": "Luxembourg", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "RSZ int loongebonden sociale bijdragen van werkgevers en werknemers en verdeelt deze over de federale takken (RIZIV, RVA, FPD). Ziekte-, invaliditeits- en pensioenrechten worden berekend op basis van gewerkte tijdvakken en medische erkenning via ziekenfondsen en RIZIV.", "country_b_collection_and_coverage_nl": "Het Centre commun de la sécurité sociale (CCSS) int centrale loonpremies van werkgevers, werknemers en overheid voor CNS (zorg/ziekte) en CNAP (pensioen). Uitkeringen en zorgrechten volgen rechtstreeks de bij CCSS verzekerde arbeidsperioden, ook voor de grote groep dagelijkse grensarbeiders uit FR, BE en DE.", "friction_point_nl": "Hoewel zowel België als Luxemburg binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen BE en LU frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Belgium and Luxembourg operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the BE–LU corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen België en Luxemburg: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit BE en LU direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Belgium and Luxembourg: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between BE and LU, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "FR", "neighbor_name_nl": "Frankrijk", "neighbor_name_en": "France", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "RSZ int loongebonden sociale bijdragen van werkgevers en werknemers en verdeelt deze over de federale takken (RIZIV, RVA, FPD). Ziekte-, invaliditeits- en pensioenrechten worden berekend op basis van gewerkte tijdvakken en medische erkenning via ziekenfondsen en RIZIV.", "country_b_collection_and_coverage_nl": "URSSAF int loongebonden sociale premies en de CSG-heffing ten behoeve van de nationale omslagfondsen (CNAM voor zorg, CNAV voor pensioen). Uitkeringen en ziektevergoedingen volgen opgebouwde kwartalen en premiegrondslagen binnen het nationale omslagstelsel (répartition).", "friction_point_nl": "Hoewel zowel België als Frankrijk binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen BE en FR frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Belgium and France operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the BE–FR corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen België en Frankrijk: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit BE en FR direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Belgium and France: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between BE and FR, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_BE_01", "country_or_scope": "BE", "scope_category": "Nationale Audit & Onderzoek (België)", "publication": "HIVA – KU Leuven", "publication_notranslate": true, "title": "Facts and figures on intra-EU social security coordination and intra-EU labour mobility", "date": "2026-08-17", "source_type": "Academic / Think Tank", "factual_note_en": "Longitudinal university research quantifying portable document flows (A1, S1, EHIC, U1) and administrative friction in healthcare and pension coordination involving Belgium.", "factual_note_nl": "Langlopend universitair onderzoek dat het aantal draagbare formulieren (A1, S1, EHIC, U1) en de administratieve knelpunten rond België in kaart brengt.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}, {"id": "EU27_BE_02", "country_or_scope": "BE", "scope_category": "Nationale Audit & Onderzoek (België)", "publication": "Federale Overheidsdienst Sociale Zekerheid (België)", "publication_notranslate": true, "title": "Grensarbeid en internationale sociale zekerheid (Cross-Border Work and International Social Security)", "date": "2024-07", "source_type": "National Authority", "factual_note_en": "Official Belgian federal social security guidance detailing mandatory workplace-state affiliation rules and S1/telework exemptions for frontier workers.", "factual_note_nl": "Officiële Belgische handleiding over verplichte aansluiting in het werkland en de uitzonderingen rond het S1-document en telewerk voor grensarbeiders.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Vlaanderen (incl. Antwerpen, Oost- en West-Vlaanderen), Wallonië (Henegouwen, Luik, Namen, Luxemburg, Waals-Brabant) en het Brussels Hoofdstedelijk Gewest", "regions_en": "Flanders (incl. Antwerp, East & West Flanders), Wallonia (Hainaut, Liège, Namur, Luxembourg, Walloon Brabant) and Brussels-Capital Region", "history_origin_en": "Long before Belgium's independence in 1830, its provinces formed a mosaic of self-ruling territories: the County of Flanders, the Duchy of Brabant, the County of Hainaut, the Duchy of Luxembourg and the Prince-Bishopric of Liège: with rooted Dutch, French and German linguistic traditions.", "local_rules_example_en": "Those regional foundations directly govern daily family life today: Flanders operates its own child benefit scheme (Groeipakket) and Flemish care budget, while Wallonia and Brussels run separate regional family funds and disability support agencies (AVIQ, Iriscare).", "regional_flags": [{"name": "Flanders", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#facc15\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#111827\"/></svg>"}, {"name": "Wallonia", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#facc15\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#dc2626\"/></svg>"}, {"name": "Brussels", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#1d4ed8\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#facc15\"/></svg>"}, {"name": "Antwerp", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"4\" y=\"0\" fill=\"#dc2626\"/><rect width=\"18\" height=\"4\" y=\"4\" fill=\"#ffffff\"/><rect width=\"18\" height=\"4\" y=\"8\" fill=\"#dc2626\"/></svg>"}]}, {"code": "BG", "country_nl": "Bulgarije", "country_en": "Bulgaria", "financing_family": "Bismarck", "pressure_group_nl": "Uitstroom/Brain drain", "pressure_group_en": "Outflow / Circular Mobility", "gain_cluster_nl": "Uitstroom & Circulaire mobiliteit", "gain_cluster_en": "Outflow & Circular Mobility", "collection_flow_nl": "Verplichte loonbijdragen voor pensioen, ziekte en zorg worden geïnd door de belastingdienst (NRA) ten behoeve van het verzekeringsinstituut NOI en zorgfonds NHIF.", "collection_flow_en": "Mandatory payroll contributions for pensions, sickness, and health are collected by the tax agency (NRA) for NOI and NHIF.", "payout_and_coverage_nl": "Uitkeringen en pensioenen volgen de individuele bijdragehistorie bij NOI; grote loonverschillen met West-Europa vertragen grensoverschrijdende samentelling.", "payout_and_coverage_en": "Benefits follow individual contribution histories at NOI; wage gaps with Western Europe slow cross-border aggregation.", "country_pain_and_fix_nl": "Pijnpunt: remigrerende werknemers wachten lang op buitenlandse rechten terwijl NOI beperkte IT-ruimte heeft. Voorstel: pro-rata clearing laat West-Europese werklanden direct betalen voor eigen premiejaren.", "country_pain_and_fix_en": "Pain: months-long delays for returning workers and limited IT budgets. Fix: TSI-funded lightweight adapter on NOI plus pro-rata clearing paid by Western work states.", "main_objection_en": "Expensive mandatory IT overhaul on NOI or forcing Bulgaria to pre-finance Western European benefit levels.", "concrete_safeguard_en": "TSI/ESF+ co-funds one lightweight ISO/JSON adapter on NOI; annual pro-rata clearing ensures Western work states fund their own contribution years.", "eu_support_not_order_nl": "Vrijwillige TSI- en ESF+-financiering voor één lichte ISO-adapter op NOI plus herbruikbare EU-referentiesoftware.", "eu_support_not_order_en": "Voluntary TSI/ESF+ funding for one lightweight translation adapter without touching NOI core software.", "state_benefit_nl": "Bulgarije moderniseert grensdossiers op het nationale fonds NOI met Europese TSI-steun en voorkomt dat nationale kassen kosten voor buitenlandse loopbanen moeten voorschieten.", "business_benefit_nl": "Bulgaarse bedrijven in IT, transport en bouw krijgen snellere digitale A1-verificatie en minder administratieve vertraging bij opdrachten in andere lidstaten.", "unemployment_impact_nl": "Terugkerende vakmensen nemen hun in West-Europa opgebouwde rechten naadloos mee terug, wat circulaire arbeidsmobiliteit en werkgelegenheid in Bulgaarse regio's versterkt.", "disability_protection_nl": "Bulgaarse burgers met een chronische aandoening die in meerdere landen werkten krijgen volledige pro-rata bescherming zonder de Bulgaarse schatkist eenzijdig te belasten.", "neighbours": ["RO", "EL"], "neighbor_bridges": [{"neighbor_code": "RO", "neighbor_name_nl": "Roemenië", "neighbor_name_en": "Romania", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Verplichte loonbijdragen voor pensioen, ziekte en zorg worden geïnd door de belastingdienst (NRA) ten behoeve van het verzekeringsinstituut NOI en zorgfonds NHIF. Uitkeringen en pensioenen volgen de individuele bijdragehistorie bij NOI; grote loonverschillen met West-Europa vertragen grensoverschrijdende samentelling.", "country_b_collection_and_coverage_nl": "Verplichte loonbijdragen (CAS voor pensioen en CASS voor zorg) worden geïnd via de belastingdienst ANAF voor pensioenfonds CNPP en zorgfonds CNAS. Zorgdekking en pensioenrechten volgen betaalde bijdrageperioden; miljoenen mobiele burgers bouwen rechten op in andere EU-lidstaten.", "friction_point_nl": "Hoewel zowel Bulgarije als Roemenië binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen BG en RO frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Bulgaria and Romania operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the BG–RO corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Bulgarije en Roemenië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit BG en RO direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Bulgaria and Romania: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between BG and RO, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "EL", "neighbor_name_nl": "Griekenland", "neighbor_name_en": "Greece", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Verplichte loonbijdragen voor pensioen, ziekte en zorg worden geïnd door de belastingdienst (NRA) ten behoeve van het verzekeringsinstituut NOI en zorgfonds NHIF. Uitkeringen en pensioenen volgen de individuele bijdragehistorie bij NOI; grote loonverschillen met West-Europa vertragen grensoverschrijdende samentelling.", "country_b_collection_and_coverage_nl": "Werkgevers, werknemers en zelfstandigen dragen verplichte loon- en inkomenspremies af aan het geconsolideerde nationale fonds e-EFKA. Pensioen-, ziekte- en zorgrechten volgen de premiehistorie bij e-EFKA en medische beoordeling door nationale commissies.", "friction_point_nl": "Hoewel zowel Bulgarije als Griekenland binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen BG en EL frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Bulgaria and Greece operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the BG–EL corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Bulgarije en Griekenland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit BG en EL direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Bulgaria and Greece: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between BG and EL, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_BG_01", "country_or_scope": "BG", "scope_category": "Nationale Audit & Onderzoek (Bulgarije)", "publication": "WhereWeWork Bulgaria / NSSI Data Digest", "publication_notranslate": true, "title": "Bulgaria cross-border pensions caseload and bilateral agreement gaps", "date": "2026-09-28", "source_type": "Press", "factual_note_en": "Report citing National Social Security Institute figures exceeding 83,000 cross-border pension files across EU labour corridors and pointing out bilateral totalisation gaps.", "factual_note_nl": "Verslag op basis van cijfers van het Bulgaarse NSSI over ruim 83.000 grensoverschrijdende pensioendossiers en hiaten bij onderlinge samentelling.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}, {"id": "EU27_BG_02", "country_or_scope": "BG", "scope_category": "Nationale Audit & Onderzoek (Bulgarije)", "publication": "Bulgarian Telegraph Agency (BTA)", "publication_notranslate": true, "title": "Bulgarian Pensioners Living Abroad Do Not Lose Pension Entitlement If They Miss Life Declaration Deadline", "date": "2026-11-13", "source_type": "Press", "factual_note_en": "National press agency report clarifying administrative life-declaration friction faced by Bulgarian pensioners residing abroad and temporary suspension procedures.", "factual_note_nl": "Berichtgeving over de periodieke levensbewijzen voor Bulgaarse gepensioneerden in het buitenland en de tijdelijke opschorting van uitbetaling bij vertraging.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Noord- en Oost-Bulgarije (Varna, Ruse) en Zuidwest- en Zuid-Centraal Bulgarije (Sofia, Plovdiv)", "regions_en": "Northern and Eastern Bulgaria (Varna, Ruse) and South-Western and South-Central Bulgaria (Sofia, Plovdiv)", "history_origin_en": "Across centuries before the modern Bulgarian state of 1878, Danubian Moesia, Thracian river plains and Black Sea trading ports developed distinct commercial and Orthodox parish traditions spanning coastal, mountain and agricultural belts.", "local_rules_example_en": "Municipal social assistance offices and regional labour directorates between Sofia, Plovdiv and coastal Black Sea municipalities administer local family exemptions, transport discounts and municipal support ceilings differently across districts.", "regional_flags": [{"name": "Sofia City", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#1d4ed8\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#facc15\"/></svg>"}, {"name": "Plovdiv", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#0284c7\"/></svg>"}, {"name": "Varna", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#0284c7\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}]}, {"code": "CY", "country_nl": "Cyprus", "country_en": "Cyprus", "financing_family": "Hybrid", "pressure_group_nl": "Klein/Eilandstaat", "pressure_group_en": "Small / Island State", "gain_cluster_nl": "Klein & Digitale-nomade-hub", "gain_cluster_en": "Small & Digital Nomad Hub", "collection_flow_nl": "Werkgevers, werknemers en de overheid dragen bij aan het Social Insurance Fund en het universele zorgstelsel GESY via loon- en inkomensheffingen.", "collection_flow_en": "Social Insurance Fund collects payroll contributions alongside dedicated wage and income contributions for the universal health system GESY.", "payout_and_coverage_nl": "Zorgdekking via GESY koppelt aan ingezetenschap en bijdragen, terwijl inkomensvervangende uitkeringen afhangen van opgebouwde verzekeringspunten.", "payout_and_coverage_en": "GESY provides universal healthcare while pensions and sickness benefits follow verified contribution histories.", "country_pain_and_fix_nl": "Pijnpunt: kwetsbaarheid van het jonge GESY-stelsel voor dubbele claims en tijdelijke detacheringsconstructies. Voorstel: eIDAS 2.0 anti-double-dipping vlag en A1 × DAC/CRS-controle.", "country_pain_and_fix_en": "Pain: manual posting checks strain a compact administration and risk duplicate claims on GESY. Fix: eIDAS 2.0 anti-double-dipping flag and A1 x DAC/CRS checks.", "main_objection_en": "Heavy new oversight components or loopholes exposing the young GESY health system to duplicate claims.", "concrete_safeguard_en": "Cryptographic eIDAS 2.0 / ESSPASS flag blocks duplicate claims automatically and A1 x DAC/CRS filters letterbox firms without touching GESY.", "eu_support_not_order_nl": "Vrijwillige TSI-steun voor aansluiting op ESSPASS 2030 en herbruikbare ISO-vertaalmodule zonder ombouw van GESY.", "eu_support_not_order_en": "Compact TSI-supported translation adapter tailored for small administrations.", "state_benefit_nl": "Cyprus verlaagt handmatige dossiercontroles voor een compacte administratie en beschermt het zorgstelsel GESY tegen dubbele claims met één lichte EU/ISO-adapter.", "business_benefit_nl": "Internationale dienstverleners, maritieme ondernemingen en technologiebedrijven op Cyprus ervaren minder compliance-frictie bij mobiel personeel uit de hele EU.", "unemployment_impact_nl": "Voorspelbare draagbaarheid van rechten trekt hoogopgeleide specialisten en seizoenspersoneel aan en voorkomt dat tijdelijke contracten leiden tot werkloosheid bij terugkeer.", "disability_protection_nl": "Mobiele werknemers met een beperking behouden via de Europese Gehandicaptenkaart en ESSPASS directe toegang tot erkenning, terwijl het werkland de opgebouwde kosten draagt.", "neighbours": ["EL", "MT", "IE"], "neighbor_bridges": [{"neighbor_code": "EL", "neighbor_name_nl": "Griekenland", "neighbor_name_en": "Greece", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers, werknemers en de overheid dragen bij aan het Social Insurance Fund en het universele zorgstelsel GESY via loon- en inkomensheffingen. Zorgdekking via GESY koppelt aan ingezetenschap en bijdragen, terwijl inkomensvervangende uitkeringen afhangen van opgebouwde verzekeringspunten.", "country_b_collection_and_coverage_nl": "Werkgevers, werknemers en zelfstandigen dragen verplichte loon- en inkomenspremies af aan het geconsolideerde nationale fonds e-EFKA. Pensioen-, ziekte- en zorgrechten volgen de premiehistorie bij e-EFKA en medische beoordeling door nationale commissies.", "friction_point_nl": "Stelselbotsing tussen Cyprus (Hybride) en Griekenland (Bismarck): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Cyprus (Hybrid system) and Greece (Bismarck system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the CY–EL border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Cyprus en Griekenland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit CY en EL direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Cyprus and Greece: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between CY and EL, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "MT", "neighbor_name_nl": "Malta", "neighbor_name_en": "Malta", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "Werkgevers, werknemers en de overheid dragen bij aan het Social Insurance Fund en het universele zorgstelsel GESY via loon- en inkomensheffingen. Zorgdekking via GESY koppelt aan ingezetenschap en bijdragen, terwijl inkomensvervangende uitkeringen afhangen van opgebouwde verzekeringspunten.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers dragen National Insurance (NI)-bijdragen af, aangevuld met algemene belastingmiddelen voor de publieke gezondheidszorg. Publieke zorg is breed toegankelijk voor verzekerde ingezetenen; pensioenen en ziekte-uitkeringen volgen het aantal betaalde NI-bijdrageweken.", "friction_point_nl": "Hoewel zowel Cyprus als Malta binnen het Hybride-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen CY en MT frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Cyprus and Malta operate within the Hybrid tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the CY–MT corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Cyprus en Malta: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit CY en MT direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Cyprus and Malta: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between CY and MT, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "IE", "neighbor_name_nl": "Ierland", "neighbor_name_en": "Ireland", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "Werkgevers, werknemers en de overheid dragen bij aan het Social Insurance Fund en het universele zorgstelsel GESY via loon- en inkomensheffingen. Zorgdekking via GESY koppelt aan ingezetenschap en bijdragen, terwijl inkomensvervangende uitkeringen afhangen van opgebouwde verzekeringspunten.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers betalen Pay-Related Social Insurance (PRSI) aan het Department of Social Protection, naast belastingfinanciering van de publieke zorgdienst HSE. Inkomensvervangende uitkeringen volgen PRSI-bijdrageklassen; bijstandsvoorzieningen vereisen de Habitual Residence Condition (HRC).", "friction_point_nl": "Hoewel zowel Cyprus als Ierland binnen het Hybride-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen CY en IE frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Cyprus and Ireland operate within the Hybrid tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the CY–IE corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Cyprus en Ierland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit CY en IE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Cyprus and Ireland: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between CY and IE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_CY_01", "country_or_scope": "CY", "scope_category": "Nationale Audit & Onderzoek (Cyprus)", "publication": "Audit Office of the Republic of Cyprus (via EUROSAI IT Working Group)", "publication_notranslate": true, "title": "CYPRUS: Effectiveness and efficiency of IT Systems for Health Insurance Claims to and from EU Member States", "date": "2022-05", "source_type": "Audit Office", "factual_note_en": "Supreme audit report documenting manual workarounds and weak workflow integration in health insurance IT systems interacting with EU cross-border claims.", "factual_note_nl": "Rekenkamerrapport dat handmatige omwegen en zwakke proceskoppelingen blootlegt binnen de Cypriotische zorgverzekerings-IT bij EU-dossiers.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}, {"id": "EU27_CY_02", "country_or_scope": "CY", "scope_category": "Nationale Audit & Onderzoek (Cyprus)", "publication": "Cyprus Mail", "publication_notranslate": true, "title": "Auditor-general questions Gesy boss’ tardy response for explanation", "date": "2021-10-25", "source_type": "Press", "factual_note_en": "National newspaper report detailing audit scrutiny of Cyprus Health Insurance Organisation regarding systemic controls and administrative delays.", "factual_note_nl": "Nationaal krantenbericht over het verscherpte toezicht op de Cypriotische zorguitvoerder vanwege gebrekkige controlemechanismen en wachttijden.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Republiek Cyprus (Nicosia, Limassol, Larnaca, Paphos)", "regions_en": "Republic of Cyprus (Nicosia, Limassol, Larnaca, Paphos)", "history_origin_en": "Before the Republic of Cyprus was established in 1960, Mediterranean maritime cities such as Nicosia, Limassol, Larnaca and Paphos functioned for centuries under overlapping Byzantine, Venetian and island municipal traditions.", "local_rules_example_en": "While national social insurance is unified, municipal welfare committees, coastal harbour employment sectors and bi-zonal family residence checks apply distinct local verification rules across districts.", "regional_flags": [{"name": "Nicosia", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#ffffff\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#d97706\"/></svg>"}, {"name": "Limassol", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#0284c7\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}, {"name": "Paphos", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#15803d\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#facc15\"/></svg>"}]}, {"code": "CZ", "country_nl": "Tsjechië", "country_en": "Czechia", "financing_family": "Bismarck", "pressure_group_nl": "Decentraal/Federale kassen", "pressure_group_en": "Decentralised / Federal Funds", "gain_cluster_nl": "Krappe arbeidsmarkt", "gain_cluster_en": "Tight Labour Market", "collection_flow_nl": "Verplichte loonpremies worden afgedragen aan de socialezekerheidsadministratie ČSSZ en aan zelfstandige publieke zorgverzekeraars.", "collection_flow_en": "Employers and workers pay payroll contributions to ČSSZ for pensions and sickness and to multiple statutory health insurers.", "payout_and_coverage_nl": "Pensioen en ziekte-uitkering volgen premiejaren bij ČSSZ; medische zorg loopt via de gekozen zorgverzekeraar met nationale tarieven.", "payout_and_coverage_en": "Benefits follow earned insurance periods across ČSSZ and separate health funds along four industrial borders.", "country_pain_and_fix_nl": "Pijnpunt: grensarbeid met vier buurlanden loopt vast over meerdere losse fondsen. Voorstel: één open ISO/JSON-adapter op EESSI verbindt alle kassen naar buiten zonder interne wijziging.", "country_pain_and_fix_en": "Pain: multiple health insurers slow bilateral border coordination. Fix: one thin ISO/JSON adapter sits above all Czech funds with zero domestic software replacement.", "main_objection_en": "Mandatory merger or restructuring of Czech health insurers or ČSSZ software by EU legislation.", "concrete_safeguard_en": "Adapter architecture places one open ISO component above EESSI while keeping every Czech fund and internal database 100% untouched.", "eu_support_not_order_nl": "Vrijwillige ISO-vertaaltabel en TSI-ondersteuning voor de aansluitlaag boven ČSSZ en zorgverzekeraars.", "eu_support_not_order_en": "Voluntary open standard and TSI technical assistance with full domestic autonomy.", "state_benefit_nl": "Tsjechië vereenvoudigt de afstemming tussen ČSSZ en meerdere zorgverzekeraars langs vier grenzen zonder interne software te vervangen.", "business_benefit_nl": "Industriële bedrijven en toeleveranciers in Bohemen en Moravië besparen HR-tijd op grensoverschrijdende detachering, verzuimbegeleiding en A1-dossiers.", "unemployment_impact_nl": "Krapte in de maakindustrie neemt af doordat werknemers tussen Tsjechië, Duitsland, Oostenrijk, Polen en Slowakije zonder verlies van sociale dekking kunnen bewegen.", "disability_protection_nl": "Chronisch zieke grensarbeiders vallen niet langer tussen nationale zorgfondsen en behouden pro-rata uitkeringsrechten zonder budgettaire straf voor Tsjechische verzekeraars.", "neighbours": ["DE", "PL", "SK", "AT"], "neighbor_bridges": [{"neighbor_code": "DE", "neighbor_name_nl": "Duitsland", "neighbor_name_en": "Germany", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Verplichte loonpremies worden afgedragen aan de socialezekerheidsadministratie ČSSZ en aan zelfstandige publieke zorgverzekeraars. Pensioen en ziekte-uitkering volgen premiejaren bij ČSSZ; medische zorg loopt via de gekozen zorgverzekeraar met nationale tarieven.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid). Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "friction_point_nl": "Hoewel zowel Tsjechië als Duitsland binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen CZ en DE frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Czechia and Germany operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the CZ–DE corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Tsjechië en Duitsland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit CZ en DE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Czechia and Germany: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between CZ and DE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "PL", "neighbor_name_nl": "Polen", "neighbor_name_en": "Poland", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Verplichte loonpremies worden afgedragen aan de socialezekerheidsadministratie ČSSZ en aan zelfstandige publieke zorgverzekeraars. Pensioen en ziekte-uitkering volgen premiejaren bij ČSSZ; medische zorg loopt via de gekozen zorgverzekeraar met nationale tarieven.", "country_b_collection_and_coverage_nl": "Het socialezekerheidsinstituut ZUS int loongebonden premies voor pensioen, arbeidsongeschiktheid en ziekte, naast de zorgpremie voor NFZ. Uitkeringen en pensioenen volgen strikt de individuele premie-account bij ZUS; gedetacheerde werknemers werken met digitale A1-verklaringen.", "friction_point_nl": "Hoewel zowel Tsjechië als Polen binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen CZ en PL frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Czechia and Poland operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the CZ–PL corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Tsjechië en Polen: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit CZ en PL direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Czechia and Poland: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between CZ and PL, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "SK", "neighbor_name_nl": "Slowakije", "neighbor_name_en": "Slovakia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Verplichte loonpremies worden afgedragen aan de socialezekerheidsadministratie ČSSZ en aan zelfstandige publieke zorgverzekeraars. Pensioen en ziekte-uitkering volgen premiejaren bij ČSSZ; medische zorg loopt via de gekozen zorgverzekeraar met nationale tarieven.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers betalen verplichte loonpremies aan het nationale verzekeringsinstituut Sociálna poisťovňa en aan publieke/private zorgverzekeraars. Ziekte-, invaliditeits- en pensioenuitkeringen worden door Sociálna poisťovňa vastgesteld op basis van premiejaren en medische beoordeling.", "friction_point_nl": "Hoewel zowel Tsjechië als Slowakije binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen CZ en SK frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Czechia and Slovakia operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the CZ–SK corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Tsjechië en Slowakije: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit CZ en SK direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Czechia and Slovakia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between CZ and SK, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "AT", "neighbor_name_nl": "Oostenrijk", "neighbor_name_en": "Austria", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Verplichte loonpremies worden afgedragen aan de socialezekerheidsadministratie ČSSZ en aan zelfstandige publieke zorgverzekeraars. Pensioen en ziekte-uitkering volgen premiejaren bij ČSSZ; medische zorg loopt via de gekozen zorgverzekeraar met nationale tarieven.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers dragen verplichte loongebonden sociale premies af via de Oostenrijkse socialezekerheidsfondsen (ÖGK, PVA en AMS). Zorg, ziekte en pensioen volgen opgebouwde premiejaren en verzekeringsstatus; aanvullende bijstand valt apart onder de deelstaten (Bundesländer).", "friction_point_nl": "Hoewel zowel Tsjechië als Oostenrijk binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen CZ en AT frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Czechia and Austria operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the CZ–AT corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Tsjechië en Oostenrijk: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit CZ en AT direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Czechia and Austria: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between CZ and AT, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_CZ_01", "country_or_scope": "CZ", "scope_category": "Nationale Audit & Onderzoek (Tsjechië)", "publication": "Novinky.cz (Czechia)", "publication_notranslate": true, "title": "S vyřízením penze v cizině pomohou české úřady (Czech Authorities Assist with Cross-Border Pension Claims)", "date": "2025-11-17", "source_type": "Press", "factual_note_en": "Czech news report detailing ČSSZ aggregation procedures for frontier workers (pendlers) and noting that cross-border pension assessments take markedly longer than domestic claims.", "factual_note_nl": "Tsjechisch nieuwsbericht over ČSSZ-procedures voor grenspendelaars, waaruit blijkt dat grensoverschrijdende pensioenaanvragen beduidend langer duren dan binnenlandse.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Praag, Midden-Bohemen, Moravië-Silezië en Zuid-Bohemen", "regions_en": "Prague, Central Bohemia, Moravia-Silesia and South Bohemia", "history_origin_en": "Centuries before modern Czechia, the Lands of the Bohemian Crown combined the Kingdom of Bohemia, the Margraviate of Moravia and Czech Silesia, each maintaining distinct municipal charters, mining guilds and provincial diets.", "local_rules_example_en": "Alongside unified national pension and sickness contributions, all 14 regional authorities (kraje) and statutory cities allocate social care beds, regional transit cards and non-contributory emergency living aid through local municipal criteria.", "regional_flags": [{"name": "Bohemia", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#dc2626\"/></svg>"}, {"name": "Moravia", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#facc15\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#dc2626\"/></svg>"}, {"name": "Prague", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#facc15\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#dc2626\"/></svg>"}]}, {"code": "DE", "country_nl": "Duitsland", "country_en": "Germany", "financing_family": "Bismarck", "pressure_group_nl": "Decentraal/Federale kassen", "pressure_group_en": "Decentralised / Federal Funds", "gain_cluster_nl": "Groot & Gedecentraliseerd", "gain_cluster_en": "Large & Decentralised", "collection_flow_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid).", "collection_flow_en": "Self-governing funds (DRV, BA, GKV) collect mandatory payroll contributions strictly under the equivalence principle (Äquivalenzprinzip).", "payout_and_coverage_nl": "Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "payout_and_coverage_en": "Benefits correlate strictly with paid contributions across federal and state structures along nine national borders.", "country_pain_and_fix_nl": "Pijnpunt: grondwettelijke grenzen tegen overdracht (BVerfG) en complexe grensafhandeling met negen buurlanden. Voorstel: 100% premie-gekoppelde eenheden en pro-rata clearing met 0 verlies van zelfbestuur.", "country_pain_and_fix_en": "Pain: constitutional limits (Article 23 GG) and fear of a transfer union stall nine-border coordination. Fix: 100% contribution-linked units and gross pro-rata clearing.", "main_objection_en": "Any unbacked European redistribution, erosion of DRV/GKV self-governance, or treaty change failing constitutional review.", "concrete_safeguard_en": "100% contribution-linked units respect the Äquivalenzprinzip; Article 48 TFEU plus one adapter leaves Bund, Länder, and self-governing funds intact.", "eu_support_not_order_nl": "Open EU/ISO-specificatie via de Administratieve Commissie en ESSPASS 2030-koppeling zonder nieuwe EU-bevoegdheid.", "eu_support_not_order_en": "Voluntary open EU/ISO standard with zero EU debt and zero transfer of German fiscal powers.", "state_benefit_nl": "Duitsland vervangt moeizame tweezijdige dossierafhandeling met negen buurlanden door één transparante, budgetneutrale clearing die het premie-evenwicht (Äquivalenzprinzip) bewaakt.", "business_benefit_nl": "Duitse Mittelstand-bedrijven en grote ondernemingen krijgen een bredere grensoverschrijdende arbeidsmarkt en lagere juridische kosten bij ziekteverzuim van grensarbeiders.", "unemployment_impact_nl": "Door het wegnemen van de sociale inkomensval aan de grens worden vacatures in zorg, techniek en logistiek langs alle negen Duitse grenzen sneller vervuld zonder extra loonsubsidies.", "disability_protection_nl": "Personen met een handicap houden respectvolle, taalonafhankelijke erkenning via WHO-ICF en ESSPASS, terwijl zelfbesturende kassen (DRV/GKV) enkel hun eigen premiejaren vergoeden.", "neighbours": ["NL", "BE", "LU", "FR", "AT", "CZ", "PL", "DK"], "neighbor_bridges": [{"neighbor_code": "NL", "neighbor_name_nl": "Nederland", "neighbor_name_en": "Netherlands", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid). Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "country_b_collection_and_coverage_nl": "Combinatie van verplichte nominale zorgpolis plus inkomensafhankelijke zorgbijdrage (Zvw), werknemerspremies via de Belastingdienst voor UWV (WIA/WW) en volksverzekeringen via SVB (AOW). AOW-opbouw hangt aan woon-/werkjaren (SVB), arbeidsongeschiktheid aan loonverlieskeuring (UWV) en zorg aan polis en CAK-verdragsregels.", "friction_point_nl": "Stelselbotsing tussen Duitsland (Bismarck) en Nederland (Hybride): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Germany (Bismarck system) and Netherlands (Hybrid system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the DE–NL border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Duitsland en Nederland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit DE en NL direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Germany and Netherlands: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between DE and NL, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "BE", "neighbor_name_nl": "België", "neighbor_name_en": "Belgium", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid). Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "country_b_collection_and_coverage_nl": "RSZ int loongebonden sociale bijdragen van werkgevers en werknemers en verdeelt deze over de federale takken (RIZIV, RVA, FPD). Ziekte-, invaliditeits- en pensioenrechten worden berekend op basis van gewerkte tijdvakken en medische erkenning via ziekenfondsen en RIZIV.", "friction_point_nl": "Hoewel zowel Duitsland als België binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen DE en BE frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Germany and Belgium operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the DE–BE corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Duitsland en België: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit DE en BE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Germany and Belgium: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between DE and BE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "LU", "neighbor_name_nl": "Luxemburg", "neighbor_name_en": "Luxembourg", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid). Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "country_b_collection_and_coverage_nl": "Het Centre commun de la sécurité sociale (CCSS) int centrale loonpremies van werkgevers, werknemers en overheid voor CNS (zorg/ziekte) en CNAP (pensioen). Uitkeringen en zorgrechten volgen rechtstreeks de bij CCSS verzekerde arbeidsperioden, ook voor de grote groep dagelijkse grensarbeiders uit FR, BE en DE.", "friction_point_nl": "Hoewel zowel Duitsland als Luxemburg binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen DE en LU frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Germany and Luxembourg operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the DE–LU corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Duitsland en Luxemburg: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit DE en LU direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Germany and Luxembourg: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between DE and LU, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "FR", "neighbor_name_nl": "Frankrijk", "neighbor_name_en": "France", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid). Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "country_b_collection_and_coverage_nl": "URSSAF int loongebonden sociale premies en de CSG-heffing ten behoeve van de nationale omslagfondsen (CNAM voor zorg, CNAV voor pensioen). Uitkeringen en ziektevergoedingen volgen opgebouwde kwartalen en premiegrondslagen binnen het nationale omslagstelsel (répartition).", "friction_point_nl": "Hoewel zowel Duitsland als Frankrijk binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen DE en FR frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Germany and France operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the DE–FR corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Duitsland en Frankrijk: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit DE en FR direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Germany and France: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between DE and FR, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "AT", "neighbor_name_nl": "Oostenrijk", "neighbor_name_en": "Austria", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid). Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers dragen verplichte loongebonden sociale premies af via de Oostenrijkse socialezekerheidsfondsen (ÖGK, PVA en AMS). Zorg, ziekte en pensioen volgen opgebouwde premiejaren en verzekeringsstatus; aanvullende bijstand valt apart onder de deelstaten (Bundesländer).", "friction_point_nl": "Hoewel zowel Duitsland als Oostenrijk binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen DE en AT frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Germany and Austria operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the DE–AT corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Duitsland en Oostenrijk: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit DE en AT direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Germany and Austria: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between DE and AT, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "CZ", "neighbor_name_nl": "Tsjechië", "neighbor_name_en": "Czechia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid). Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "country_b_collection_and_coverage_nl": "Verplichte loonpremies worden afgedragen aan de socialezekerheidsadministratie ČSSZ en aan zelfstandige publieke zorgverzekeraars. Pensioen en ziekte-uitkering volgen premiejaren bij ČSSZ; medische zorg loopt via de gekozen zorgverzekeraar met nationale tarieven.", "friction_point_nl": "Hoewel zowel Duitsland als Tsjechië binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen DE en CZ frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Germany and Czechia operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the DE–CZ corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Duitsland en Tsjechië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit DE en CZ direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Germany and Czechia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between DE and CZ, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "PL", "neighbor_name_nl": "Polen", "neighbor_name_en": "Poland", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid). Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "country_b_collection_and_coverage_nl": "Het socialezekerheidsinstituut ZUS int loongebonden premies voor pensioen, arbeidsongeschiktheid en ziekte, naast de zorgpremie voor NFZ. Uitkeringen en pensioenen volgen strikt de individuele premie-account bij ZUS; gedetacheerde werknemers werken met digitale A1-verklaringen.", "friction_point_nl": "Hoewel zowel Duitsland als Polen binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen DE en PL frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Germany and Poland operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the DE–PL corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Duitsland en Polen: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit DE en PL direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Germany and Poland: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between DE and PL, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "DK", "neighbor_name_nl": "Denemarken", "neighbor_name_en": "Denmark", "neighbor_financing_family": "Beveridge", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid). Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "country_b_collection_and_coverage_nl": "Zorg en basisvoorzieningen worden grotendeels uit algemene inkomstenbelastingen gefinancierd; werkloosheidsverzekering verloopt via vrijwillige A-kassen. Zorg en basisdekking koppelen aan legaal verblijf en belastingbinding, aangevuld met arbeidsmarktgerelateerde uitkeringen onder het flexicurity-model.", "friction_point_nl": "Stelselbotsing tussen Duitsland (Bismarck) en Denemarken (Beveridge): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Germany (Bismarck system) and Denmark (Beveridge system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the DE–DK border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Duitsland en Denemarken: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit DE en DK direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Germany and Denmark: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between DE and DK, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_DE_01", "country_or_scope": "DE", "scope_category": "Nationale Audit & Onderzoek (Duitsland)", "publication": "Bundesrechnungshof (German Federal Court of Auditors)", "publication_notranslate": true, "title": "Demografische Entwicklung: Finanzrisiken des Bundes aus seiner Beteiligung an der Finanzierung der Sozialversicherungen (Demographic Trends: Federal Fiscal Risks in Statutory Social Insurance Financing)", "date": "2022-05-23", "source_type": "Audit Office", "factual_note_en": "Federal audit analysing demographic strain on statutory pension finances and urging structural transparency in non-contributory benefits and administrative processes.", "factual_note_nl": "Duitse federale audit over de demografische druk op de wettelijke pensioenfinanciën met een oproep tot helderdere processturing.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}, {"id": "EU27_DE_02", "country_or_scope": "DE", "scope_category": "Nationale Audit & Onderzoek (Duitsland)", "publication": "Datenstelle der Rentenversicherung (DSRV / Deutsche Rentenversicherung)", "publication_notranslate": true, "title": "Elektronischer Datenaustausch in der europäischen Sozialversicherung (Electronic Data Exchange in European Social Security: EESSI)", "date": "2026-03-09", "source_type": "National Authority", "factual_note_en": "Official German pension data hub coordinating EU cross-border electronic information exchange under Regulation 883/2004 via EESSI.", "factual_note_nl": "Officiële toelichting op het Duitse pensioengegevensknooppunt dat het elektronische Europese berichtenverkeer onder Verordening 883/2004 via EESSI verwerkt.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "16 deelstaten (Länder), waaronder Beieren, Noordrijn-Westfalen, Baden-Württemberg, Saksen, Hessen en Berlijn", "regions_en": "16 federal states (Länder), including Bavaria, North Rhine-Westphalia, Baden-Württemberg, Saxony, Hesse and Berlin", "history_origin_en": "Prior to unification in 1871, German-speaking Central Europe comprised dozens of independent kingdoms, grand duchies and free Hanseatic cities: including Bavaria, Prussia, Saxony, Baden, Württemberg, Hamburg and Bremen: each with proud regional legal codes and institutions.", "local_rules_example_en": "Today Germany's 16 Bundesländer execute wide regional differences alongside federal funds: Bavaria, Saxony, North Rhine-Westphalia and Hamburg set distinct rules for school holidays, state nursing allowances, regional police and municipal housing supplements (Wohngeld).", "regional_flags": [{"name": "Bavaria", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#0284c7\"/></svg>"}, {"name": "Saxony", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#15803d\"/></svg>"}, {"name": "North Rhine-Westphalia", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"4\" y=\"0\" fill=\"#15803d\"/><rect width=\"18\" height=\"4\" y=\"4\" fill=\"#ffffff\"/><rect width=\"18\" height=\"4\" y=\"8\" fill=\"#dc2626\"/></svg>"}, {"name": "Hamburg", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#dc2626\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#ffffff\"/></svg>"}]}, {"code": "DK", "country_nl": "Denemarken", "country_en": "Denmark", "financing_family": "Beveridge", "pressure_group_nl": "Eigen zeggenschap / CAO", "pressure_group_en": "National autonomy / Collective Agreements", "gain_cluster_nl": "Krappe arbeidsmarkt", "gain_cluster_en": "Tight Labour Market", "collection_flow_nl": "Zorg en basisvoorzieningen worden grotendeels uit algemene inkomstenbelastingen gefinancierd; werkloosheidsverzekering verloopt via vrijwillige A-kassen.", "collection_flow_en": "Healthcare and core social protection are financed primarily through general taxation rather than classic employer insurance funds.", "payout_and_coverage_nl": "Zorg en basisdekking koppelen aan legaal verblijf en belastingbinding, aangevuld met arbeidsmarktgerelateerde uitkeringen onder het flexicurity-model.", "payout_and_coverage_en": "Coverage follows legal residence alongside strong collective labour agreements and the Nordic Social Security Convention.", "country_pain_and_fix_nl": "Pijnpunt: vrees dat een premie-gebaseerd EU-model botst met het Deense belastingstelsel. Voorstel: opt-in alleen bij 60/90-dagen grensblokkade en rekeneenheden gekoppeld aan fiscale DAC/CRS-data.", "country_pain_and_fix_en": "Pain: protecting tax-funded domestic welfare from unbacked export. Fix: opt-in and 60/90-day trigger linked strictly to verified Danish tax and work periods via DAC/CRS.", "main_objection_en": "EU rules forcing Denmark into payroll insurance funds or opening tax-funded benefits without verified contribution.", "concrete_safeguard_en": "Applies solely to stalled cross-border cases; Danish units map strictly to verifiable Danish tax and work contributions.", "eu_support_not_order_nl": "Vrijwillige aansluiting en open ISO-vertaaltabel die de Noordse Conventie en het Deense belastingmodel volledig respecteren.", "eu_support_not_order_en": "Voluntary participation respecting Folketing subsidiarity oversight and Nordic Convention practices.", "state_benefit_nl": "Denemarken behoudt zijn belastinggefinancierde stelsel 100% intact en breidt de soepele praktijk van de Noordse Conventie uit richting Duitsland en de rest van de EU.", "business_benefit_nl": "Deense werkgevers rond de Öresund en Zuid-Jutland werven makkelijker grensarbeiders met duidelijke administratieve regels en lagere personeelskosten bij grensverzuim.", "unemployment_impact_nl": "Arbeidsmarktkrapte in groene energie, zorg en techniek wordt verlicht doordat werknemers uit buurlanden zonder angst voor uitkeringsgaten over de grens aan de slag gaan.", "disability_protection_nl": "Mensen met een beperking behouden aantoonbare bescherming via pro-rata clearing op basis van gewerkte jaren, zonder binnenlandse Deense belastingregels open te breken.", "neighbours": ["DE", "SE"], "neighbor_bridges": [{"neighbor_code": "DE", "neighbor_name_nl": "Duitsland", "neighbor_name_en": "Germany", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Zorg en basisvoorzieningen worden grotendeels uit algemene inkomstenbelastingen gefinancierd; werkloosheidsverzekering verloopt via vrijwillige A-kassen. Zorg en basisdekking koppelen aan legaal verblijf en belastingbinding, aangevuld met arbeidsmarktgerelateerde uitkeringen onder het flexicurity-model.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid). Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "friction_point_nl": "Stelselbotsing tussen Denemarken (Beveridge) en Duitsland (Bismarck): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Denmark (Beveridge system) and Germany (Bismarck system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the DK–DE border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Denemarken en Duitsland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit DK en DE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Denmark and Germany: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between DK and DE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "SE", "neighbor_name_nl": "Zweden", "neighbor_name_en": "Sweden", "neighbor_financing_family": "Beveridge", "country_a_collection_and_coverage_nl": "Zorg en basisvoorzieningen worden grotendeels uit algemene inkomstenbelastingen gefinancierd; werkloosheidsverzekering verloopt via vrijwillige A-kassen. Zorg en basisdekking koppelen aan legaal verblijf en belastingbinding, aangevuld met arbeidsmarktgerelateerde uitkeringen onder het flexicurity-model.", "country_b_collection_and_coverage_nl": "Algemene regionale belastingen financieren de gezondheidszorg; werkgevers betalen algemene sociale heffingen (arbetsgivaravgifter) aan Skatteverket voor Försäkringskassan en pensioenen. Basisrechten koppelen aan verblijf en werk in Zweden, aangevuld met collectieve cao-regelingen (kollektivavtal) beheerd door sociale partners.", "friction_point_nl": "Hoewel zowel Denemarken als Zweden binnen het Beveridge-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen DK en SE frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Denmark and Sweden operate within the Beveridge tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the DK–SE corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Denemarken en Zweden: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit DK en SE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Denmark and Sweden: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between DK and SE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_DK_01", "country_or_scope": "DK", "scope_category": "Nationale Audit & Onderzoek (Denemarken)", "publication": "Region Sønderjylland-Schleswig / Pendlerinfo (b-solutions EU report)", "publication_notranslate": true, "title": "The Danish Survivor's Pension in a Cross-Border Context", "date": "2025-07-10", "source_type": "Academic / Think Tank", "factual_note_en": "Legal obstacle report finding that Section 48 enforcement by Udbetaling Danmark blocks Danish survivor benefits when an applicant receives a foreign pension, conflicting with Regulation 883/2004.", "factual_note_nl": "Juridische knelpuntanalyse over de Deense weigering van nabestaandenpensioen bij samenloop met een buitenlands EU-pensioen onder artikel 48-coördinatie.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}, {"id": "EU27_DK_02", "country_or_scope": "DK", "scope_category": "Nationale Audit & Onderzoek (Denemarken)", "publication": "Rigsrevisionen (National Audit Office of Denmark)", "publication_notranslate": true, "title": "Beretning om fejludbetalinger af sociale ydelser (Audit Report on Erroneous Social Benefit Payments)", "date": "2014-02-20", "source_type": "Audit Office", "factual_note_en": "Audit assessing erroneous social benefit disbursements and institutional data-matching controls across Danish benefit administrations.", "factual_note_nl": "Deens auditonderzoek naar foutieve uitkeringen en tekortschietende gegevenskoppelingen tussen nationale uitkeringsinstanties.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Hoofdstad (Kopenhagen), Seeland, Zuid-Denemarken, Midden-Jutland en Noord-Jutland", "regions_en": "Capital Region (Copenhagen), Zealand, Southern Denmark, Central Jutland and North Jutland", "history_origin_en": "From medieval Jutland legal codes and island assemblies across Zealand and Funen before the constitutional monarchy of 1849, Denmark grew around self-governing local parishes and maritime market towns.", "local_rules_example_en": "Denmark's five administrative regions run hospital healthcare separately, while its 98 individual municipalities (kommuner) enjoy wide local autonomy over eldercare levels, disability adaptations and job-centre activation.", "regional_flags": [{"name": "Zealand / Capital", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#dc2626\"/><rect width=\"2.5\" height=\"12\" x=\"5\" fill=\"#ffffff\"/><rect width=\"18\" height=\"2.5\" y=\"4.75\" fill=\"#ffffff\"/></svg>"}, {"name": "Jutland", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#15803d\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#facc15\"/></svg>"}, {"name": "Bornholm", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#dc2626\"/><rect width=\"2.5\" height=\"12\" x=\"5\" fill=\"#15803d\"/><rect width=\"18\" height=\"2.5\" y=\"4.75\" fill=\"#15803d\"/></svg>"}]}, {"code": "EE", "country_nl": "Estland", "country_en": "Estonia", "financing_family": "Bismarck", "pressure_group_nl": "Klein/Eilandstaat", "pressure_group_en": "Small / Island State", "gain_cluster_nl": "Klein & Digitale-nomade-hub", "gain_cluster_en": "Small & Digital Nomad Hub", "collection_flow_nl": "Werkgevers dragen een uniforme sociale belasting (social tax) af over het loon, geïnd door de belasting- en douanedienst voor zorgfonds Tervisekassa en pensioenen.", "collection_flow_en": "Social tax on wages funds pensions and health insurance through Estonia's fully digital X-Road infrastructure.", "payout_and_coverage_nl": "Zorgverzekering en inkomensvervangende uitkeringen koppelen direct aan geregistreerde arbeids- en premiegegevens via digitale X-Road-registers.", "payout_and_coverage_en": "Rights are processed digitally via once-only registries alongside high mobility toward Finland and Baltic neighbours.", "country_pain_and_fix_nl": "Pijnpunt: logge, papieren of trage EU-processen remmen het volledig digitale Estse systeem af. Voorstel: lichte, stateless JSON/ISO-adapter rechtstreeks op X-Road en eIDAS 2.0.", "country_pain_and_fix_en": "Pain: slow, paper-heavy EU legacy processes drag down Estonia's digital administration. Fix: stateless open ISO/JSON adapter plugging directly into X-Road.", "main_objection_en": "A centralised Brussels database or clunky custom EU software duplicating X-Road.", "concrete_safeguard_en": "Lightweight stateless ISO/JSON adapter connects directly to X-Road and eIDAS 2.0 with zero internal software changes.", "eu_support_not_order_nl": "Open API-specificatie op eIDAS 2.0 en ESSPASS 2030 zonder centrale EU-database.", "eu_support_not_order_en": "Open technical standard aligned with eIDAS 2.0 and optional TSI co-funding.", "state_benefit_nl": "Estland sluit één lichte, stateless EU/ISO-adapter rechtstreeks aan op X-Road en bespaart schaarse ambtelijke capaciteit bij handmatige dossiers met minder digitale lidstaten.", "business_benefit_nl": "Estse technologiebedrijven en internationale werkgevers winnen aan snelheid omdat digitale A1-verklaringen en sociale status direct via eIDAS 2.0 verifieerbaar zijn.", "unemployment_impact_nl": "Digitale kenniswerkers en grenswerkers richting Finland en de Baltische staten schakelen soepel tussen opdrachten zonder administratieve uitval of langdurige werkloosheid.", "disability_protection_nl": "Burgers met een chronische ziekte of handicap profiteren van digitale erkenning via ESSPASS 2030 en de Europese Gehandicaptenkaart zonder papieren herkeuringen.", "neighbours": ["LV", "FI"], "neighbor_bridges": [{"neighbor_code": "LV", "neighbor_name_nl": "Letland", "neighbor_name_en": "Latvia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers dragen een uniforme sociale belasting (social tax) af over het loon, geïnd door de belasting- en douanedienst voor zorgfonds Tervisekassa en pensioenen. Zorgverzekering en inkomensvervangende uitkeringen koppelen direct aan geregistreerde arbeids- en premiegegevens via digitale X-Road-registers.", "country_b_collection_and_coverage_nl": "De belastingdienst (VID) int verplichte sociale bijdragen over lonen ten behoeve van het socialezekerheidsagentschap VSAA. Pensioen-, ziekte- en arbeidsongeschiktheidsuitkeringen worden door VSAA vastgesteld op basis van geregistreerde premiebetalingen.", "friction_point_nl": "Hoewel zowel Estland als Letland binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen EE en LV frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Estonia and Latvia operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the EE–LV corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Estland en Letland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit EE en LV direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Estonia and Latvia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between EE and LV, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "FI", "neighbor_name_nl": "Finland", "neighbor_name_en": "Finland", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "Werkgevers dragen een uniforme sociale belasting (social tax) af over het loon, geïnd door de belasting- en douanedienst voor zorgfonds Tervisekassa en pensioenen. Zorgverzekering en inkomensvervangende uitkeringen koppelen direct aan geregistreerde arbeids- en premiegegevens via digitale X-Road-registers.", "country_b_collection_and_coverage_nl": "Woonplaatsgebonden basisvoorzieningen (Kela) worden uit belastingen en heffingen betaald; arbeidspensioenen (ETK) uit verplichte werkgevers- en werknemerspremies. Kela waarborgt basisdekking op basis van legaal verblijf, terwijl ETK-rechten en loonvervangende uitkeringen rechtstreeks aansluiten op gewerkte tijdvakken.", "friction_point_nl": "Stelselbotsing tussen Estland (Bismarck) en Finland (Hybride): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Estonia (Bismarck system) and Finland (Hybrid system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the EE–FI border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Estland en Finland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit EE en FI direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Estonia and Finland: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between EE and FI, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_EE_01", "country_or_scope": "EE", "scope_category": "Nationale Audit & Onderzoek (Estland)", "publication": "Sotsiaalkindlustusamet (Estonian Social Insurance Board)", "publication_notranslate": true, "title": "Kas oled töötanud Soomes? Siis on sulle kogunenud pension (Have You Worked in Finland? You Have Accrued a Cross-Border Pension)", "date": "2024-05", "source_type": "National Authority", "factual_note_en": "Official agency release advising Estonia-Finland commuters that pensions remain non-transferable between national systems and require cross-border joint applications.", "factual_note_nl": "Estse voorlichting voor pendelaars naar Finland dat opgebouwde pensioenrechten in het eigen stelsel blijven staan en gezamenlijk over de grens worden aangevraagd.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}, {"id": "EU27_EE_02", "country_or_scope": "EE", "scope_category": "Nationale Audit & Onderzoek (Estland)", "publication": "Õiguskantsler (Chancellor of Justice of Estonia)", "publication_notranslate": true, "title": "Välisriigist saadud pensioni maksustamine ja maksuvaba tulu arvestus (Taxation of Foreign Pensions and Basic Tax-Free Allowance Calculation)", "date": "2024-12-18", "source_type": "Audit Office", "factual_note_en": "Ombudsman legal opinion evaluating how foreign EU pensions affect Estonian basic tax exemptions, exposing cross-border tax-vs-benefit friction.", "factual_note_nl": "Juridisch advies van de Estse ombudsman over hoe buitenlandse EU-pensioenen doorwerken in de Estse belastingvrijstelling en daar frictie opleveren.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Noord-Estland (Tallinn), West-, Zuid- en Oost-Estland", "regions_en": "Northern Estonia (Tallinn), Western, Southern and Eastern Estonia", "history_origin_en": "Long before the first Republic of Estonia in 1918, coastal counties around Tallinn (Reval), university traditions in Tartu and islands such as Saaremaa evolved along distinct Baltic maritime and Hanseatic guild customs.", "local_rules_example_en": "While digital tax and national family registers are centralised, Estonia's 79 local municipalities individually determine subsistence assistance top-ups, home-care hours and island ferry concessions for residents.", "regional_flags": [{"name": "Harju / Tallinn", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"4\" y=\"0\" fill=\"#0284c7\"/><rect width=\"18\" height=\"4\" y=\"4\" fill=\"#ffffff\"/><rect width=\"18\" height=\"4\" y=\"8\" fill=\"#0284c7\"/></svg>"}, {"name": "Tartu", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#dc2626\"/></svg>"}, {"name": "Saaremaa", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#0284c7\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#facc15\"/></svg>"}]}, {"code": "EL", "country_nl": "Griekenland", "country_en": "Greece", "financing_family": "Bismarck", "pressure_group_nl": "Klein/Eilandstaat", "pressure_group_en": "Small / Island State", "gain_cluster_nl": "Klein & Digitale-nomade-hub", "gain_cluster_en": "Small & Digital Nomad Hub", "collection_flow_nl": "Werkgevers, werknemers en zelfstandigen dragen verplichte loon- en inkomenspremies af aan het geconsolideerde nationale fonds e-EFKA.", "collection_flow_en": "Unified social security fund e-EFKA collects employer and employee payroll contributions across pensions and health.", "payout_and_coverage_nl": "Pensioen-, ziekte- en zorgrechten volgen de premiehistorie bij e-EFKA en medische beoordeling door nationale commissies.", "payout_and_coverage_en": "Benefits follow consolidated contribution records on e-EFKA; historical fragmentation slows cross-border verification.", "country_pain_and_fix_nl": "Pijnpunt: historische archiefversnippering binnen e-EFKA en hoge administratieve last bij grensdossiers. Voorstel: één lichte adapter gefinancierd uit TSI met WHO-ICF-peer-review tegen misbruik.", "country_pain_and_fix_en": "Pain: tight fiscal discipline and slow interstate pension/sickness checks. Fix: TSI-funded adapter on e-EFKA plus work-state medical peer review.", "main_objection_en": "High mandatory domestic IT spending or unchecked medical claims draining the Greek treasury.", "concrete_safeguard_en": "TSI/ESF+ funds the one-off adapter on e-EFKA; WHO-ICF peer review stops abuse and pro-rata clearing prevents unbacked debt.", "eu_support_not_order_nl": "Vrijwillige TSI- en ESF+-steun voor digitalisering van het vertaalpunt op e-EFKA en herbruikbare ISO-tooling.", "eu_support_not_order_en": "Voluntary TSI/ESF+ adapter support and shared EU/ISO specifications.", "state_benefit_nl": "Griekenland versnelt de digitalisering van grensdossiers op e-EFKA met Europese TSI-steun en voorkomt ongecontroleerde medische claims via verplichte peer-review.", "business_benefit_nl": "Griekse maritieme, toeristische en zakelijke dienstverleners krijgen voorspelbare regels voor seizoenspersoneel en internationale specialisten met minder bureaucratie.", "unemployment_impact_nl": "Terugkerende Griekse vakmensen en jonge professionals nemen buitenlandse rechten veilig mee, wat werkloosheid terugdringt en duurzame terugkeer naar Griekenland bevordert.", "disability_protection_nl": "Mensen met een handicap behouden respectvolle toegang tot hulpmiddelen en pro-rata uitkeringen over grenzen heen zonder eenzijdige druk op de Griekse begroting.", "neighbours": ["BG", "CY", "IT"], "neighbor_bridges": [{"neighbor_code": "BG", "neighbor_name_nl": "Bulgarije", "neighbor_name_en": "Bulgaria", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers, werknemers en zelfstandigen dragen verplichte loon- en inkomenspremies af aan het geconsolideerde nationale fonds e-EFKA. Pensioen-, ziekte- en zorgrechten volgen de premiehistorie bij e-EFKA en medische beoordeling door nationale commissies.", "country_b_collection_and_coverage_nl": "Verplichte loonbijdragen voor pensioen, ziekte en zorg worden geïnd door de belastingdienst (NRA) ten behoeve van het verzekeringsinstituut NOI en zorgfonds NHIF. Uitkeringen en pensioenen volgen de individuele bijdragehistorie bij NOI; grote loonverschillen met West-Europa vertragen grensoverschrijdende samentelling.", "friction_point_nl": "Hoewel zowel Griekenland als Bulgarije binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen EL en BG frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Greece and Bulgaria operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the EL–BG corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Griekenland en Bulgarije: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit EL en BG direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Greece and Bulgaria: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between EL and BG, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "CY", "neighbor_name_nl": "Cyprus", "neighbor_name_en": "Cyprus", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "Werkgevers, werknemers en zelfstandigen dragen verplichte loon- en inkomenspremies af aan het geconsolideerde nationale fonds e-EFKA. Pensioen-, ziekte- en zorgrechten volgen de premiehistorie bij e-EFKA en medische beoordeling door nationale commissies.", "country_b_collection_and_coverage_nl": "Werkgevers, werknemers en de overheid dragen bij aan het Social Insurance Fund en het universele zorgstelsel GESY via loon- en inkomensheffingen. Zorgdekking via GESY koppelt aan ingezetenschap en bijdragen, terwijl inkomensvervangende uitkeringen afhangen van opgebouwde verzekeringspunten.", "friction_point_nl": "Stelselbotsing tussen Griekenland (Bismarck) en Cyprus (Hybride): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Greece (Bismarck system) and Cyprus (Hybrid system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the EL–CY border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Griekenland en Cyprus: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit EL en CY direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Greece and Cyprus: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between EL and CY, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "IT", "neighbor_name_nl": "Italië", "neighbor_name_en": "Italy", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "Werkgevers, werknemers en zelfstandigen dragen verplichte loon- en inkomenspremies af aan het geconsolideerde nationale fonds e-EFKA. Pensioen-, ziekte- en zorgrechten volgen de premiehistorie bij e-EFKA en medische beoordeling door nationale commissies.", "country_b_collection_and_coverage_nl": "INPS int loongebonden premies voor pensioen en inkomensvervangende uitkeringen, terwijl de nationale gezondheidsdienst SSN (20 regio's) grotendeels uit belastingen wordt betaald. Uitkeringen volgen de opgebouwde bijdragepositie bij INPS; medische zorg en keuringen lopen via regionale ASL-diensten en INPS-artsen.", "friction_point_nl": "Stelselbotsing tussen Griekenland (Bismarck) en Italië (Hybride): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Greece (Bismarck system) and Italy (Hybrid system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the EL–IT border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Griekenland en Italië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit EL en IT direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Greece and Italy: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between EL and IT, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_EL_01", "country_or_scope": "EL", "scope_category": "Nationale Audit & Onderzoek (Griekenland)", "publication": "Greek City Times (Parliamentary Budget Data)", "publication_notranslate": true, "title": "74,500 Overdue Pension Claims in Greece (Parliamentary Budget Backlog Report)", "date": "2024-11-07", "source_type": "Press", "factual_note_en": "Confirms parliamentary budget figures showing tens of thousands of overdue supplementary and international pension claims exceeding statutory timeframes at e-EFKA.", "factual_note_nl": "Parlementaire begrotingscijfers die tienduizenden achterstallige aanvullende en internationale pensioenaanvragen bij het Griekse e-EFKA aan het licht brengen.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Attica (Athene), Noord-Griekenland (Macedonië/Thracië), Centraal-Griekenland en Eilanden / Kreta", "regions_en": "Attica (Athens), Northern Greece (Macedonia/Thrace), Central Greece and Aegean Islands / Crete", "history_origin_en": "Before the modern Greek state of 1830, Aegean islands, Macedonian towns, Cretan communities and Peloponnesian ports carried millennia of regional maritime and mountain community self-rule.", "local_rules_example_en": "Island regions and remote mountain prefectures maintain tailored social tariff reductions, island healthcare transport allowances and regional EFKA office procedures differing from mainland Attica.", "regional_flags": [{"name": "Attica", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#0d5eaf\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}, {"name": "Macedonia", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#0d5eaf\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#facc15\"/></svg>"}, {"name": "Crete", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#0d5eaf\"/><rect width=\"3\" height=\"12\" x=\"7.5\" fill=\"#ffffff\"/><rect width=\"18\" height=\"3\" y=\"4.5\" fill=\"#ffffff\"/></svg>"}]}, {"code": "ES", "country_nl": "Spanje", "country_en": "Spain", "financing_family": "Hybrid", "pressure_group_nl": "Decentraal/Federale kassen", "pressure_group_en": "Decentralised / Federal Funds", "gain_cluster_nl": "Groot & Gedecentraliseerd", "gain_cluster_en": "Large & Decentralised", "collection_flow_nl": "Centrale loonpremies stromen naar Seguridad Social voor pensioen en uitkeringen, terwijl gezondheidszorg via algemene belastingen wordt gefinancierd voor 17 autonome regio's.", "collection_flow_en": "Central Seguridad Social collects payroll contributions while 17 Autonomous Communities fund and deliver regional healthcare.", "payout_and_coverage_nl": "Uitkeringen volgen bijdrageperioden bij Seguridad Social; medische zorg wordt geleverd door de 17 regionale gezondheidsdiensten (CC.AA.).", "payout_and_coverage_en": "Pensions and income benefits run centrally; healthcare runs across 17 regional health services with high seasonal and retiree mobility.", "country_pain_and_fix_nl": "Pijnpunt: spanning tussen centrale EU-afspraken en 17 autonome zorgregio's. Voorstel: één centraal SOLVIT-vertaalpunt vertaalt naar buiten in open ISO zonder bevoegdheidsverlies voor de regio's.", "country_pain_and_fix_en": "Pain: constitutional sensitivity around 17 regional health authorities. Fix: one national SOLVIT hub translates externally while all 17 regions stay 100% autonomous.", "main_objection_en": "Any EU model centralising regional healthcare or adding bureaucracy across the 17 Autonomous Communities.", "concrete_safeguard_en": "One national translation hub speaks open ISO externally; all 17 regional health services keep full autonomy and internal IT.", "eu_support_not_order_nl": "Open EU/ISO-vertaaltabel en ESSPASS 2030-koppeling ondersteund via TSI zonder ingreep in regionale zorgautonomie.", "eu_support_not_order_en": "Voluntary open standard and TSI support respecting Spanish regional competencies.", "state_benefit_nl": "Spanje koppelt één centraal vertaalpunt aan de 17 regionale zorgdiensten zonder bevoegdheidsverschuiving en verlaagt administratieve vertraging bij pensioen- en zorgverrekening.", "business_benefit_nl": "Spaanse bedrijven en internationale hubs (Madrid, Barcelona, Malaga) trekken makkelijker mobiel talent aan met voorspelbare sociale premie- en verzuimregels.", "unemployment_impact_nl": "Betere grensmobiliteit met Portugal en Frankrijk en veilig werk op afstand binnen de EU verlagen regionale werkloosheid en vullen gespecialiseerde vacatures.", "disability_protection_nl": "Personen met een handicap of chronische ziekte behouden via WHO-ICF en de Europese Gehandicaptenkaart herkenbare ondersteuning zonder extra last voor regionale gezondheidsbudgetten.", "neighbours": ["FR", "PT"], "neighbor_bridges": [{"neighbor_code": "FR", "neighbor_name_nl": "Frankrijk", "neighbor_name_en": "France", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Centrale loonpremies stromen naar Seguridad Social voor pensioen en uitkeringen, terwijl gezondheidszorg via algemene belastingen wordt gefinancierd voor 17 autonome regio's. Uitkeringen volgen bijdrageperioden bij Seguridad Social; medische zorg wordt geleverd door de 17 regionale gezondheidsdiensten (CC.AA.).", "country_b_collection_and_coverage_nl": "URSSAF int loongebonden sociale premies en de CSG-heffing ten behoeve van de nationale omslagfondsen (CNAM voor zorg, CNAV voor pensioen). Uitkeringen en ziektevergoedingen volgen opgebouwde kwartalen en premiegrondslagen binnen het nationale omslagstelsel (répartition).", "friction_point_nl": "Stelselbotsing tussen Spanje (Hybride) en Frankrijk (Bismarck): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Spain (Hybrid system) and France (Bismarck system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the ES–FR border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Spanje en Frankrijk: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit ES en FR direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Spain and France: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between ES and FR, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "PT", "neighbor_name_nl": "Portugal", "neighbor_name_en": "Portugal", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "Centrale loonpremies stromen naar Seguridad Social voor pensioen en uitkeringen, terwijl gezondheidszorg via algemene belastingen wordt gefinancierd voor 17 autonome regio's. Uitkeringen volgen bijdrageperioden bij Seguridad Social; medische zorg wordt geleverd door de 17 regionale gezondheidsdiensten (CC.AA.).", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers dragen een uniforme sociale bijdrage (TSU) af aan Segurança Social, terwijl de nationale gezondheidsdienst SNS uit belastingen wordt gefinancierd. Pensioenen en ziekte-uitkeringen volgen de TSU-loopbaan bij Segurança Social; medische zorg wordt publiek verleend via het SNS.", "friction_point_nl": "Hoewel zowel Spanje als Portugal binnen het Hybride-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen ES en PT frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Spain and Portugal operate within the Hybrid tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the ES–PT corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Spanje en Portugal: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit ES en PT direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Spain and Portugal: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between ES and PT, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_ES_01", "country_or_scope": "ES", "scope_category": "Nationale Audit & Onderzoek (Spanje)", "publication": "Revista de la Seguridad Social (Ministerio de Inclusión, Seguridad Social y Migraciones)", "publication_notranslate": true, "title": "La Seguridad Social comienza 2026 con cerca de 200.000 afiliados extranjeros más que hace un año (Spanish Social Security Begins 2026 with Nearly 200,000 Additional Foreign Contributors)", "date": "2026-02", "source_type": "National Authority", "factual_note_en": "Official ministry publication reporting over 3 million foreign social security contributors sustaining Spain's contributory system and requiring cross-border entitlement tracking.", "factual_note_nl": "Spaanse ministeriële cijfers over meer dan drie miljoen buitenlandse premiebetalers die vragen om waterdichte grensoverschrijdende rechtentracking.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "17 autonome gemeenschappen, waaronder Catalonië, Baskenland, Madrid, Andalusië, Galicië en Valencia", "regions_en": "17 autonomous communities, including Catalonia, the Basque Country, Madrid, Andalusia, Galicia and Valencia", "history_origin_en": "Long before modern Spain was consolidated, distinct kingdoms and regional charters existed side by side: Castile, Aragon, Catalonia, the Basque Country, Navarre and Galicia: each preserving living languages and fiscal or civil traditions.", "local_rules_example_en": "Spain's 17 Autonomous Communities exercise wide domestic powers today: the Basque Country and Navarre run their own tax collection regimes (Concierto Económico / Convenio), while Catalonia, Andalusia and Galicia administer regional health services and minimum income top-ups independently.", "regional_flags": [{"name": "Catalonia", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#facc15\"/><rect width=\"18\" height=\"1.8\" y=\"1.8\" fill=\"#dc2626\"/><rect width=\"18\" height=\"1.8\" y=\"5.2\" fill=\"#dc2626\"/><rect width=\"18\" height=\"1.8\" y=\"8.6\" fill=\"#dc2626\"/></svg>"}, {"name": "Basque Country", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#dc2626\"/><rect width=\"3\" height=\"12\" x=\"7.5\" fill=\"#15803d\"/><rect width=\"18\" height=\"3\" y=\"4.5\" fill=\"#15803d\"/></svg>"}, {"name": "Galicia", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#0284c7\"/></svg>"}, {"name": "Andalusia", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"4\" y=\"0\" fill=\"#15803d\"/><rect width=\"18\" height=\"4\" y=\"4\" fill=\"#ffffff\"/><rect width=\"18\" height=\"4\" y=\"8\" fill=\"#15803d\"/></svg>"}]}, {"code": "FI", "country_nl": "Finland", "country_en": "Finland", "financing_family": "Hybrid", "pressure_group_nl": "Instroom/Budget", "pressure_group_en": "Inflow / Budget", "gain_cluster_nl": "Krappe arbeidsmarkt", "gain_cluster_en": "Tight Labour Market", "collection_flow_nl": "Woonplaatsgebonden basisvoorzieningen (Kela) worden uit belastingen en heffingen betaald; arbeidspensioenen (ETK) uit verplichte werkgevers- en werknemerspremies.", "collection_flow_en": "Dual financing: tax-funded residence benefits (Kela) alongside earnings-related pension contributions (ETK).", "payout_and_coverage_nl": "Kela waarborgt basisdekking op basis van legaal verblijf, terwijl ETK-rechten en loonvervangende uitkeringen rechtstreeks aansluiten op gewerkte tijdvakken.", "payout_and_coverage_en": "Strict boundary between residence-based basic security and work-based pensions, with intensive mobility to SE and EE.", "country_pain_and_fix_nl": "Pijnpunt: strikte scheiding tussen Kela en ETK én afkeer van schulddeling. Voorstel: 0 gemeenschappelijke EU-kas; alleen verifieerbare arbeidseenheden vallen onder pro-rata clearing met DAC/CRS-controle.", "country_pain_and_fix_en": "Pain: strict fiscal discipline and protecting Kela from unbacked claims. Fix: zero shared EU debt and strict link to verified work units via DAC/CRS x A1.", "main_objection_en": "Shared EU debt, blurring the Kela/ETK divide, or weak anti-fraud enforcement.", "concrete_safeguard_en": "Zero common EU fund; only verified work units enter pro-rata clearing with DAC/CRS x A1 and eIDAS 2.0 checks, separate from Kela assistance.", "eu_support_not_order_nl": "Vrijwillige ISO-standaard en eIDAS 2.0-fraudecontrole die de Finse Kela/ETK-grens volledig intact laten.", "eu_support_not_order_en": "Voluntary technical coordination compatible with the Nordic Social Security Convention.", "state_benefit_nl": "Finland bewaakt strikt de scheiding tussen woonplaatsvoorzieningen (Kela) en arbeidspensioenen (ETK) terwijl digitale grensafhandeling met Zweden en Estland sneller verloopt.", "business_benefit_nl": "Finse werkgevers in technologie, bouw en zorg verlagen compliance-lasten bij personeel uit Estland en Zweden door geautomatiseerde A1- en DAC/CRS-controle.", "unemployment_impact_nl": "Vergrijzende sectoren vinden sneller gekwalificeerde arbeidskrachten over de grens zonder dat werknemers afhaken door onzekere ziekte- of pensioenrechten.", "disability_protection_nl": "Mobiele werknemers met een beperking behouden exact hun gewerkte pro-rata aanspraken gekoppeld aan ESSPASS 2030, zonder risico op ongedekte instroom in Kela.", "neighbours": ["SE", "EE"], "neighbor_bridges": [{"neighbor_code": "SE", "neighbor_name_nl": "Zweden", "neighbor_name_en": "Sweden", "neighbor_financing_family": "Beveridge", "country_a_collection_and_coverage_nl": "Woonplaatsgebonden basisvoorzieningen (Kela) worden uit belastingen en heffingen betaald; arbeidspensioenen (ETK) uit verplichte werkgevers- en werknemerspremies. Kela waarborgt basisdekking op basis van legaal verblijf, terwijl ETK-rechten en loonvervangende uitkeringen rechtstreeks aansluiten op gewerkte tijdvakken.", "country_b_collection_and_coverage_nl": "Algemene regionale belastingen financieren de gezondheidszorg; werkgevers betalen algemene sociale heffingen (arbetsgivaravgifter) aan Skatteverket voor Försäkringskassan en pensioenen. Basisrechten koppelen aan verblijf en werk in Zweden, aangevuld met collectieve cao-regelingen (kollektivavtal) beheerd door sociale partners.", "friction_point_nl": "Stelselbotsing tussen Finland (Hybride) en Zweden (Beveridge): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Finland (Hybrid system) and Sweden (Beveridge system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the FI–SE border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Finland en Zweden: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit FI en SE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Finland and Sweden: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between FI and SE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "EE", "neighbor_name_nl": "Estland", "neighbor_name_en": "Estonia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Woonplaatsgebonden basisvoorzieningen (Kela) worden uit belastingen en heffingen betaald; arbeidspensioenen (ETK) uit verplichte werkgevers- en werknemerspremies. Kela waarborgt basisdekking op basis van legaal verblijf, terwijl ETK-rechten en loonvervangende uitkeringen rechtstreeks aansluiten op gewerkte tijdvakken.", "country_b_collection_and_coverage_nl": "Werkgevers dragen een uniforme sociale belasting (social tax) af over het loon, geïnd door de belasting- en douanedienst voor zorgfonds Tervisekassa en pensioenen. Zorgverzekering en inkomensvervangende uitkeringen koppelen direct aan geregistreerde arbeids- en premiegegevens via digitale X-Road-registers.", "friction_point_nl": "Stelselbotsing tussen Finland (Hybride) en Estland (Bismarck): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Finland (Hybrid system) and Estonia (Bismarck system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the FI–EE border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Finland en Estland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit FI en EE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Finland and Estonia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between FI and EE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_FI_01", "country_or_scope": "FI", "scope_category": "Nationale Audit & Onderzoek (Finland)", "publication": "Kela (Social Insurance Institution of Finland)", "publication_notranslate": true, "title": "Are you working in Finland but living in another country?", "date": "2026-08", "source_type": "National Authority", "factual_note_en": "Official Finnish guidance showing that residence-based national pensions stop upon emigration to another EU state whereas earnings-related pensions remain exportable.", "factual_note_nl": "Fins beleidsdocument dat verduidelijkt dat woonplaatsgebonden basispensioenen bij vertrek naar een andere EU-staat stoppen terwijl werkgebonden pensioen meeverhuist.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}, {"id": "EU27_FI_02", "country_or_scope": "FI", "scope_category": "Nationale Audit & Onderzoek (Finland)", "publication": "Eläketurvakeskus (ETK: Finnish Centre for Pensions)", "publication_notranslate": true, "title": "International Coordination of Finnish Statutory Pensions", "date": "2025-04", "source_type": "National Authority", "factual_note_en": "Institutional documentation on A1 posting verification and cross-border pension aggregation between Finland, Sweden, and Estonia.", "factual_note_nl": "Institutionele richtlijn over de controle van A1-detacheringsverklaringen en pensioensamentelling tussen Finland, Zweden en Estland.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Vasteland van Finland (Helsinki-Uusimaa, Noord- en Oost-Finland) en autonoom Åland", "regions_en": "Mainland Finland (Helsinki-Uusimaa, North & East Finland) and autonomous Åland", "history_origin_en": "Prior to Finnish independence in 1917, historic provinces: including Finland Proper, Savonia, Ostrobothnia, Lapland and the Swedish-speaking Åland Islands: built strong local municipal cooperatives across sparse northern distances.", "local_rules_example_en": "Today autonomous Åland governs its own healthcare and social legislation separately from the mainland, while 21 mainland wellbeing services counties (hyvinvointialueet) tailor eldercare and regional social support locally.", "regional_flags": [{"name": "Uusimaa / Helsinki", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#0284c7\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}, {"name": "Åland Islands", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#0284c7\"/><rect width=\"2.5\" height=\"12\" x=\"5\" fill=\"#facc15\"/><rect width=\"18\" height=\"2.5\" y=\"4.75\" fill=\"#facc15\"/></svg>"}, {"name": "Lapland", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#dc2626\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#facc15\"/></svg>"}]}, {"code": "FR", "country_nl": "Frankrijk", "country_en": "France", "financing_family": "Bismarck", "pressure_group_nl": "Decentraal/Federale kassen", "pressure_group_en": "Decentralised / Federal Funds", "gain_cluster_nl": "Groot & Gedecentraliseerd", "gain_cluster_en": "Large & Decentralised", "collection_flow_nl": "URSSAF int loongebonden sociale premies en de CSG-heffing ten behoeve van de nationale omslagfondsen (CNAM voor zorg, CNAV voor pensioen).", "collection_flow_en": "URSSAF collects payroll contributions funding pay-as-you-go branches (CNAM, CNAV) alongside extensive outbound commuting to LU, BE, DE, and CH.", "payout_and_coverage_nl": "Uitkeringen en ziektevergoedingen volgen opgebouwde kwartalen en premiegrondslagen binnen het nationale omslagstelsel (répartition).", "payout_and_coverage_en": "Comprehensive pay-as-you-go coverage managed by major national funds, with strong political priority against social dumping.", "country_pain_and_fix_nl": "Pijnpunt: schijndetachering (travail détaché) en trage afstemming met grenslanden (LU, BE, DE). Voorstel: automatische A1 × DAC/CRS-kruisvalidatie en jaarlijkse clearing zonder het omslagstelsel te raken.", "country_pain_and_fix_en": "Pain: slow A1 enforcement against letterbox posting and defending the national Sécurité sociale. Fix: automated A1 x DAC/CRS cross-check behind one national hub.", "main_objection_en": "Anything undermining the French pay-as-you-go model or giving letterbox companies extra loopholes.", "concrete_safeguard_en": "Lock 2 (automated A1 x DAC/CRS cross-check) targets letterbox firms directly; CNAM, CNAV, and URSSAF stay 100% intact.", "eu_support_not_order_nl": "Digitale A1- en ESSPASS 2030-koppeling via de Administratieve Commissie als extra handhavingswapen zonder harmonisatie.", "eu_support_not_order_en": "Voluntary EU/ISO interface strengthening anti-dumping enforcement without touching domestic French funds.", "state_benefit_nl": "Frankrijk houdt zijn omslagstelsel (CNAM, CNAV, URSSAF) volledig intact en bestrijdt brievenbusfirma's effectiever via automatische A1 × DAC/CRS-kruisvalidatie.", "business_benefit_nl": "Franse ondernemingen en werkgevers in grensregio's (Grand Est, Hauts-de-France, Auvergne-Rhône-Alpes) besparen HR-kosten door snellere en duidelijkere grensdossiers.", "unemployment_impact_nl": "Werkzoekenden in Franse grensdepartementen benutten makkelijker de arbeidsmarkt over de grens (LU, BE, DE) zonder vrees om hun sociale bescherming te verliezen.", "disability_protection_nl": "Mensen met een handicap behouden respectvolle erkenning van hun functionele beperking over grenzen heen, terwijl jaarlijkse clearing de kosten eerlijk tussen werklanden verdeelt.", "neighbours": ["BE", "LU", "DE", "IT", "ES"], "neighbor_bridges": [{"neighbor_code": "BE", "neighbor_name_nl": "België", "neighbor_name_en": "Belgium", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "URSSAF int loongebonden sociale premies en de CSG-heffing ten behoeve van de nationale omslagfondsen (CNAM voor zorg, CNAV voor pensioen). Uitkeringen en ziektevergoedingen volgen opgebouwde kwartalen en premiegrondslagen binnen het nationale omslagstelsel (répartition).", "country_b_collection_and_coverage_nl": "RSZ int loongebonden sociale bijdragen van werkgevers en werknemers en verdeelt deze over de federale takken (RIZIV, RVA, FPD). Ziekte-, invaliditeits- en pensioenrechten worden berekend op basis van gewerkte tijdvakken en medische erkenning via ziekenfondsen en RIZIV.", "friction_point_nl": "Hoewel zowel Frankrijk als België binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen FR en BE frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both France and Belgium operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the FR–BE corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Frankrijk en België: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit FR en BE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between France and Belgium: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between FR and BE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "LU", "neighbor_name_nl": "Luxemburg", "neighbor_name_en": "Luxembourg", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "URSSAF int loongebonden sociale premies en de CSG-heffing ten behoeve van de nationale omslagfondsen (CNAM voor zorg, CNAV voor pensioen). Uitkeringen en ziektevergoedingen volgen opgebouwde kwartalen en premiegrondslagen binnen het nationale omslagstelsel (répartition).", "country_b_collection_and_coverage_nl": "Het Centre commun de la sécurité sociale (CCSS) int centrale loonpremies van werkgevers, werknemers en overheid voor CNS (zorg/ziekte) en CNAP (pensioen). Uitkeringen en zorgrechten volgen rechtstreeks de bij CCSS verzekerde arbeidsperioden, ook voor de grote groep dagelijkse grensarbeiders uit FR, BE en DE.", "friction_point_nl": "Hoewel zowel Frankrijk als Luxemburg binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen FR en LU frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both France and Luxembourg operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the FR–LU corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Frankrijk en Luxemburg: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit FR en LU direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between France and Luxembourg: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between FR and LU, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "DE", "neighbor_name_nl": "Duitsland", "neighbor_name_en": "Germany", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "URSSAF int loongebonden sociale premies en de CSG-heffing ten behoeve van de nationale omslagfondsen (CNAM voor zorg, CNAV voor pensioen). Uitkeringen en ziektevergoedingen volgen opgebouwde kwartalen en premiegrondslagen binnen het nationale omslagstelsel (répartition).", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid). Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "friction_point_nl": "Hoewel zowel Frankrijk als Duitsland binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen FR en DE frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both France and Germany operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the FR–DE corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Frankrijk en Duitsland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit FR en DE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between France and Germany: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between FR and DE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "IT", "neighbor_name_nl": "Italië", "neighbor_name_en": "Italy", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "URSSAF int loongebonden sociale premies en de CSG-heffing ten behoeve van de nationale omslagfondsen (CNAM voor zorg, CNAV voor pensioen). Uitkeringen en ziektevergoedingen volgen opgebouwde kwartalen en premiegrondslagen binnen het nationale omslagstelsel (répartition).", "country_b_collection_and_coverage_nl": "INPS int loongebonden premies voor pensioen en inkomensvervangende uitkeringen, terwijl de nationale gezondheidsdienst SSN (20 regio's) grotendeels uit belastingen wordt betaald. Uitkeringen volgen de opgebouwde bijdragepositie bij INPS; medische zorg en keuringen lopen via regionale ASL-diensten en INPS-artsen.", "friction_point_nl": "Stelselbotsing tussen Frankrijk (Bismarck) en Italië (Hybride): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between France (Bismarck system) and Italy (Hybrid system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the FR–IT border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Frankrijk en Italië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit FR en IT direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between France and Italy: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between FR and IT, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "ES", "neighbor_name_nl": "Spanje", "neighbor_name_en": "Spain", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "URSSAF int loongebonden sociale premies en de CSG-heffing ten behoeve van de nationale omslagfondsen (CNAM voor zorg, CNAV voor pensioen). Uitkeringen en ziektevergoedingen volgen opgebouwde kwartalen en premiegrondslagen binnen het nationale omslagstelsel (répartition).", "country_b_collection_and_coverage_nl": "Centrale loonpremies stromen naar Seguridad Social voor pensioen en uitkeringen, terwijl gezondheidszorg via algemene belastingen wordt gefinancierd voor 17 autonome regio's. Uitkeringen volgen bijdrageperioden bij Seguridad Social; medische zorg wordt geleverd door de 17 regionale gezondheidsdiensten (CC.AA.).", "friction_point_nl": "Stelselbotsing tussen Frankrijk (Bismarck) en Spanje (Hybride): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between France (Bismarck system) and Spain (Hybrid system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the FR–ES border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Frankrijk en Spanje: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit FR en ES direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between France and Spain: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between FR and ES, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_FR_01", "country_or_scope": "FR", "scope_category": "Nationale Audit & Onderzoek (Frankrijk)", "publication": "Paperjam News (Cour des comptes / Unédic Coverage)", "publication_notranslate": true, "title": "Ces 164 millions qui fâchent la France (The 164 Million Euros Creating Friction for France: Cross-Border Unemployment Costs)", "date": "2024-10-03", "source_type": "Press", "factual_note_en": "Reporting on French audit disputes over EU unemployment coordination rules forcing the residence state (France) to pay benefits based on high Luxembourg/Swiss wages.", "factual_note_nl": "Verslaggeving over de Franse rekenkamerkritiek op EU-werkloosheidsregels die woonland Frankrijk verplichten uitkeringen te betalen op basis van Zwitserse of Luxemburgse lonen.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}, {"id": "EU27_FR_02", "country_or_scope": "FR", "scope_category": "Nationale Audit & Onderzoek (Frankrijk)", "publication": "CLEISS (Centre des liaisons européennes et internationales de sécurité sociale)", "publication_notranslate": true, "title": "Vos droits aux soins de santé en tant que frontalier (Healthcare Entitlements for Cross-Border Workers)", "date": "2025-06-06", "source_type": "National Authority", "factual_note_en": "Official French liaison body overview detailing mandatory S1 registration and right-of-option friction between CPAM and neighbouring health insurers.", "factual_note_nl": "Frans overzicht van verplichte S1-inschrijvingen en keuzerechtfrictie tussen Franse zorgfondsen (CPAM) en buurlandverzekeraars.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Grand Est (incl. de Elzas), Hauts-de-France, Île-de-France, Bretagne, Occitanië, Auvergne-Rhône-Alpes en Corsica", "regions_en": "Grand Est (incl. Alsace), Hauts-de-France, Île-de-France, Brittany, Occitania, Auvergne-Rhône-Alpes and Corsica", "history_origin_en": "Before the French Revolution of 1789 reshaped internal maps, France consisted of historic provinces with distinct customs, regional dialects and local parliaments: including Alsace, Brittany, Occitania, Flanders, Burgundy and Corsica.", "local_rules_example_en": "Historic regional law still survives inside France today: under the droit local d'Alsace-Moselle, departments Bas-Rhin, Haut-Rhin and Moselle retain dedicated regional health top-up funds, statutory holidays and social rules distinct from the rest of France, alongside Corsican territorial rules and departmental RSA management.", "regional_flags": [{"name": "Alsace (Rot un Wiss)", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#dc2626\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}, {"name": "Brittany", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#111827\"/><rect width=\"18\" height=\"1.8\" y=\"1.8\" fill=\"#ffffff\"/><rect width=\"18\" height=\"1.8\" y=\"5.2\" fill=\"#ffffff\"/><rect width=\"18\" height=\"1.8\" y=\"8.6\" fill=\"#ffffff\"/></svg>"}, {"name": "Occitania", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#dc2626\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#facc15\"/></svg>"}, {"name": "Corsica", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#ffffff\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#111827\"/></svg>"}]}, {"code": "HR", "country_nl": "Kroatië", "country_en": "Croatia", "financing_family": "Bismarck", "pressure_group_nl": "Uitstroom/Brain drain", "pressure_group_en": "Outflow / Circular Mobility", "gain_cluster_nl": "Uitstroom & Circulaire mobiliteit", "gain_cluster_en": "Outflow & Circular Mobility", "collection_flow_nl": "Verplichte loonbijdragen worden via de salarisadministratie geïnd voor het pensioenfonds HZMO en het nationale zorgfonds HZZO.", "collection_flow_en": "Mandatory wage contributions fund pension institute HZMO and national health insurance fund HZZO.", "payout_and_coverage_nl": "Pensioen, ziekte en zorg hangen direct samen met afgedragen bijdrageperioden bij HZMO en HZZO.", "payout_and_coverage_en": "Benefits follow contribution periods; growing post-Schengen/Eurozone mobility toward AT, DE, and SI strains bilateral checks.", "country_pain_and_fix_nl": "Pijnpunt: snelle groei van grensarbeid richting AT/DE/SI bij krappe IT-middelen. Voorstel: TSI financiert de lichte ISO-adapter en de 60/90-dagen trigger beschermt Kroatische werknemers tegen stilstand in buurlanden.", "country_pain_and_fix_en": "Pain: long waits with larger work states and limited IT capacity at HZMO/HZZO. Fix: TSI-funded adapter plus enforceable 60/90-day trigger.", "main_objection_en": "High national IT costs for HZMO/HZZO or rules accelerating youth outflow without reciprocal coverage.", "concrete_safeguard_en": "TSI/ESF+ funds the one-off adapter; the 60/90-day trigger (Vester C-134/18) gives Croatian workers equal leverage when larger states stall.", "eu_support_not_order_nl": "Vrijwillige TSI/ESF+-financiering voor de adapter op HZMO/HZZO en herbruikbare EU/ISO-vertaaltabel.", "eu_support_not_order_en": "Voluntary TSI/ESF+ co-funding and shared open ISO standard.", "state_benefit_nl": "Kroatië benut TSI/ESF+-steun voor één lichte adapter op HZMO/HZZO en krijgt met de 60/90-dagen escalatietrigger een gelijkwaardige positie tegenover grotere werklanden.", "business_benefit_nl": "Kroatische bedrijven in toerisme, bouw en industrie ervaren minder wachttijden bij grensoverschrijdende opdrachten richting Slovenië, Oostenrijk en Duitsland.", "unemployment_impact_nl": "Jongere vakmensen durven tijdelijk ervaring op te doen in andere EU-landen en weer terug te keren zonder opgebouwde rechten te verliezen, wat de regionale arbeidsmarkt versterkt.", "disability_protection_nl": "Kroatische werknemers met een chronische aandoening krijgen eerlijke pro-rata vergoeding uit het buitenlandse werkland zonder de Kroatische fondsen te overbelasten.", "neighbours": ["SI", "HU", "IT"], "neighbor_bridges": [{"neighbor_code": "SI", "neighbor_name_nl": "Slovenië", "neighbor_name_en": "Slovenia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Verplichte loonbijdragen worden via de salarisadministratie geïnd voor het pensioenfonds HZMO en het nationale zorgfonds HZZO. Pensioen, ziekte en zorg hangen direct samen met afgedragen bijdrageperioden bij HZMO en HZZO.", "country_b_collection_and_coverage_nl": "Verplichte loonpremies van werkgevers en werknemers stromen naar ZZZS (zorg en ziekte) en ZPIZ (pensioen en invaliditeit). Zorg, ziekte-uitkering en pensioen volgen opgebouwde verzekeringstijdvakken bij ZZZS en ZPIZ, met hoge dagelijkse grensarbeid naar AT en IT.", "friction_point_nl": "Hoewel zowel Kroatië als Slovenië binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen HR en SI frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Croatia and Slovenia operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the HR–SI corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Kroatië en Slovenië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit HR en SI direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Croatia and Slovenia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between HR and SI, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "HU", "neighbor_name_nl": "Hongarije", "neighbor_name_en": "Hungary", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Verplichte loonbijdragen worden via de salarisadministratie geïnd voor het pensioenfonds HZMO en het nationale zorgfonds HZZO. Pensioen, ziekte en zorg hangen direct samen met afgedragen bijdrageperioden bij HZMO en HZZO.", "country_b_collection_and_coverage_nl": "De nationale belastingdienst (NAV) int uniforme sociale bijdragen van werkgevers en werknemers voor zorg, ziekte en pensioen. Dekking en uitkeringen volgen de geregistreerde premie- en arbeidsstatus binnen de centrale staatsfondsen.", "friction_point_nl": "Hoewel zowel Kroatië als Hongarije binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen HR en HU frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Croatia and Hungary operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the HR–HU corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Kroatië en Hongarije: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit HR en HU direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Croatia and Hungary: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between HR and HU, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "IT", "neighbor_name_nl": "Italië", "neighbor_name_en": "Italy", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "Verplichte loonbijdragen worden via de salarisadministratie geïnd voor het pensioenfonds HZMO en het nationale zorgfonds HZZO. Pensioen, ziekte en zorg hangen direct samen met afgedragen bijdrageperioden bij HZMO en HZZO.", "country_b_collection_and_coverage_nl": "INPS int loongebonden premies voor pensioen en inkomensvervangende uitkeringen, terwijl de nationale gezondheidsdienst SSN (20 regio's) grotendeels uit belastingen wordt betaald. Uitkeringen volgen de opgebouwde bijdragepositie bij INPS; medische zorg en keuringen lopen via regionale ASL-diensten en INPS-artsen.", "friction_point_nl": "Stelselbotsing tussen Kroatië (Bismarck) en Italië (Hybride): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Croatia (Bismarck system) and Italy (Hybrid system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the HR–IT border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Kroatië en Italië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit HR en IT direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Croatia and Italy: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between HR and IT, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_HR_01", "country_or_scope": "HR", "scope_category": "Nationale Audit & Onderzoek (Kroatië)", "publication": "Total Croatia News (HZMO Pension Data)", "publication_notranslate": true, "title": "More & More Third Country Nationals Employed in Croatia", "date": "2024-02-29", "source_type": "Press", "factual_note_en": "News analysis citing HZMO records exceeding 150,000 foreign workers paying over €250 million annually into pensions while short-term workers face a 15-year domestic vesting hurdle.", "factual_note_nl": "Analyse van Kroatische HZMO-cijfers over meer dan 150.000 buitenlandse werknemers en het knelpunt rond de vijftienjarige binnenlandse referteperiode.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Centraal-Kroatië (Zagreb), Slavonië, Istrië en Dalmatië", "regions_en": "Central Croatia (Zagreb), Slavonia, Istria and Dalmatia", "history_origin_en": "Before modern Croatia emerged, Dalmatian coastal republics such as Dubrovnik, Venetian-influenced Istria, Slavonian plains and the Zagreb hinterland followed distinct Mediterranean and Central European legal customs.", "local_rules_example_en": "While national pension and health funds are centralised, county welfare offices and Adriatic coastal cities such as Split, Rijeka and Zagreb operate distinct municipal housing assistance, care subsidies and island mobility benefits.", "regional_flags": [{"name": "Zagreb", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#1d4ed8\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#ffffff\"/></svg>"}, {"name": "Dalmatia", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#0284c7\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#facc15\"/></svg>"}, {"name": "Istria", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#0284c7\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#15803d\"/></svg>"}]}, {"code": "HU", "country_nl": "Hongarije", "country_en": "Hungary", "financing_family": "Bismarck", "pressure_group_nl": "Eigen zeggenschap / CAO", "pressure_group_en": "National autonomy / Collective Agreements", "gain_cluster_nl": "Uitstroom & Circulaire mobiliteit", "gain_cluster_en": "Outflow & Circular Mobility", "collection_flow_nl": "De nationale belastingdienst (NAV) int uniforme sociale bijdragen van werkgevers en werknemers voor zorg, ziekte en pensioen.", "collection_flow_en": "Central tax authority collects wage-based social contributions funding unified national pension and health insurance.", "payout_and_coverage_nl": "Dekking en uitkeringen volgen de geregistreerde premie- en arbeidsstatus binnen de centrale staatsfondsen.", "payout_and_coverage_en": "Centrally managed national rules with strong commuting flows toward Austria and Slovakia.", "country_pain_and_fix_nl": "Pijnpunt: afwijzing van verplichte EU-centralisatie of verdragsverruiming. Voorstel: 100% vrijwillige aansluiting via nauwere samenwerking (art. 20 VEU) en volledig nationaal beheer onder SOLVIT-status.", "country_pain_and_fix_en": "Pain: strict defense of national legislative autonomy against EU centralization. Fix: voluntary participation (Article 20 TEU) and 100% domestic control.", "main_objection_en": "A mandatory supranational welfare system, a new EU agency with enforcement powers, or treaty expansion.", "concrete_safeguard_en": "Zero treaty change, zero EU-27 mandate (starts via Benelux and voluntary enhanced cooperation), and 100% national SOLVIT management.", "eu_support_not_order_nl": "Geen EU-bevel: enkel vrijwillige open standaard en optionele TSI-ondersteuning zodra Hongarije zelf wil aansluiten.", "eu_support_not_order_en": "Strictly voluntary opt-in once pilot results prove administrative and financial gains.", "state_benefit_nl": "Hongarije behoudt 100% wetgevende autonomie door vrijwillige aansluiting en verlaagt handmatige kosten voor grensdossiers met Oostenrijk en Slowakije.", "business_benefit_nl": "Hongaarse werkgevers in productie en logistiek langs de westelijke en noordelijke grens profiteren van duidelijke, snelle A1- en premie-verificatie.", "unemployment_impact_nl": "Grensregio's benutten wederzijdse arbeidsmarktkansen zonder dat werknemers bij ziekte of baanwissel tussen twee staten wegvallen.", "disability_protection_nl": "Burgers met een handicap die over de grens werken houden transparante pro-rata rechten en erkenning via ESSPASS zonder eenzijdige budgetlast voor Hongarije.", "neighbours": ["AT", "SK", "RO", "HR", "SI"], "neighbor_bridges": [{"neighbor_code": "AT", "neighbor_name_nl": "Oostenrijk", "neighbor_name_en": "Austria", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "De nationale belastingdienst (NAV) int uniforme sociale bijdragen van werkgevers en werknemers voor zorg, ziekte en pensioen. Dekking en uitkeringen volgen de geregistreerde premie- en arbeidsstatus binnen de centrale staatsfondsen.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers dragen verplichte loongebonden sociale premies af via de Oostenrijkse socialezekerheidsfondsen (ÖGK, PVA en AMS). Zorg, ziekte en pensioen volgen opgebouwde premiejaren en verzekeringsstatus; aanvullende bijstand valt apart onder de deelstaten (Bundesländer).", "friction_point_nl": "Hoewel zowel Hongarije als Oostenrijk binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen HU en AT frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Hungary and Austria operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the HU–AT corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Hongarije en Oostenrijk: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit HU en AT direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Hungary and Austria: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between HU and AT, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "SK", "neighbor_name_nl": "Slowakije", "neighbor_name_en": "Slovakia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "De nationale belastingdienst (NAV) int uniforme sociale bijdragen van werkgevers en werknemers voor zorg, ziekte en pensioen. Dekking en uitkeringen volgen de geregistreerde premie- en arbeidsstatus binnen de centrale staatsfondsen.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers betalen verplichte loonpremies aan het nationale verzekeringsinstituut Sociálna poisťovňa en aan publieke/private zorgverzekeraars. Ziekte-, invaliditeits- en pensioenuitkeringen worden door Sociálna poisťovňa vastgesteld op basis van premiejaren en medische beoordeling.", "friction_point_nl": "Hoewel zowel Hongarije als Slowakije binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen HU en SK frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Hungary and Slovakia operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the HU–SK corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Hongarije en Slowakije: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit HU en SK direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Hungary and Slovakia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between HU and SK, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "RO", "neighbor_name_nl": "Roemenië", "neighbor_name_en": "Romania", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "De nationale belastingdienst (NAV) int uniforme sociale bijdragen van werkgevers en werknemers voor zorg, ziekte en pensioen. Dekking en uitkeringen volgen de geregistreerde premie- en arbeidsstatus binnen de centrale staatsfondsen.", "country_b_collection_and_coverage_nl": "Verplichte loonbijdragen (CAS voor pensioen en CASS voor zorg) worden geïnd via de belastingdienst ANAF voor pensioenfonds CNPP en zorgfonds CNAS. Zorgdekking en pensioenrechten volgen betaalde bijdrageperioden; miljoenen mobiele burgers bouwen rechten op in andere EU-lidstaten.", "friction_point_nl": "Hoewel zowel Hongarije als Roemenië binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen HU en RO frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Hungary and Romania operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the HU–RO corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Hongarije en Roemenië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit HU en RO direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Hungary and Romania: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between HU and RO, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "HR", "neighbor_name_nl": "Kroatië", "neighbor_name_en": "Croatia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "De nationale belastingdienst (NAV) int uniforme sociale bijdragen van werkgevers en werknemers voor zorg, ziekte en pensioen. Dekking en uitkeringen volgen de geregistreerde premie- en arbeidsstatus binnen de centrale staatsfondsen.", "country_b_collection_and_coverage_nl": "Verplichte loonbijdragen worden via de salarisadministratie geïnd voor het pensioenfonds HZMO en het nationale zorgfonds HZZO. Pensioen, ziekte en zorg hangen direct samen met afgedragen bijdrageperioden bij HZMO en HZZO.", "friction_point_nl": "Hoewel zowel Hongarije als Kroatië binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen HU en HR frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Hungary and Croatia operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the HU–HR corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Hongarije en Kroatië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit HU en HR direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Hungary and Croatia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between HU and HR, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "SI", "neighbor_name_nl": "Slovenië", "neighbor_name_en": "Slovenia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "De nationale belastingdienst (NAV) int uniforme sociale bijdragen van werkgevers en werknemers voor zorg, ziekte en pensioen. Dekking en uitkeringen volgen de geregistreerde premie- en arbeidsstatus binnen de centrale staatsfondsen.", "country_b_collection_and_coverage_nl": "Verplichte loonpremies van werkgevers en werknemers stromen naar ZZZS (zorg en ziekte) en ZPIZ (pensioen en invaliditeit). Zorg, ziekte-uitkering en pensioen volgen opgebouwde verzekeringstijdvakken bij ZZZS en ZPIZ, met hoge dagelijkse grensarbeid naar AT en IT.", "friction_point_nl": "Hoewel zowel Hongarije als Slovenië binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen HU en SI frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Hungary and Slovenia operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the HU–SI corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Hongarije en Slovenië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit HU en SI direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Hungary and Slovenia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between HU and SI, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_HU_01", "country_or_scope": "HU", "scope_category": "Nationale Audit & Onderzoek (Hongarije)", "publication": "Daily News Hungary", "publication_notranslate": true, "title": "EU approves social security rules for workers abroad: What changes for Hungarians and those working in Hungary?", "date": "2026-07-07", "source_type": "Press", "factual_note_en": "News brief explaining how updated EU coordination rules adjust prior-insurance periods for posted workers, unemployment aggregation, and long-term care for Hungarian mobile workers.", "factual_note_nl": "Overzicht van gewijzigde EU-coördinatieregels voor Hongaarse mobiele werknemers rond voorafgaande verzekeringsduur, werkloosheid en langdurige zorg.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Centraal-Hongarije (Boedapest), Transdanubië en de Grote Hongaarse Laagvlakte", "regions_en": "Central Hungary (Budapest), Transdanubia and the Great Plain", "history_origin_en": "Across centuries of historical counties (vármegyék) before modern state borders, Transdanubia, the Great Hungarian Plain and royal free towns such as Buda, Pest and Debrecen maintained strong local municipal charters.", "local_rules_example_en": "Although contributory pensions and family tax credits are national, municipal governments in Budapest districts and county towns independently govern discretionary social aid, home care and emergency utility support.", "regional_flags": [{"name": "Budapest", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"4\" y=\"0\" fill=\"#dc2626\"/><rect width=\"18\" height=\"4\" y=\"4\" fill=\"#facc15\"/><rect width=\"18\" height=\"4\" y=\"8\" fill=\"#0284c7\"/></svg>"}, {"name": "Transdanubia", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#dc2626\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}, {"name": "Debrecen / Great Plain", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#0284c7\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#facc15\"/></svg>"}]}, {"code": "IE", "country_nl": "Ierland", "country_en": "Ireland", "financing_family": "Hybrid", "pressure_group_nl": "Instroom/Budget", "pressure_group_en": "Inflow / Budget", "gain_cluster_nl": "Krappe arbeidsmarkt", "gain_cluster_en": "Tight Labour Market", "collection_flow_nl": "Werkgevers en werknemers betalen Pay-Related Social Insurance (PRSI) aan het Department of Social Protection, naast belastingfinanciering van de publieke zorgdienst HSE.", "collection_flow_en": "Contribution-based PRSI payroll payments fund core insurance benefits alongside tax-funded healthcare and the Habitual Residence Condition (HRC).", "payout_and_coverage_nl": "Inkomensvervangende uitkeringen volgen PRSI-bijdrageklassen; bijstandsvoorzieningen vereisen de Habitual Residence Condition (HRC).", "payout_and_coverage_en": "Common Law system balancing EU coordination with the bilateral Common Travel Area (CTA) with the UK.", "country_pain_and_fix_nl": "Pijnpunt: samenloop van EU-regels met Common Law, HRC en de bilaterale Common Travel Area (CTA) met het VK. Voorstel: EU-eenheden koppelen alleen aan PRSI-werkperioden zonder HRC of CTA te raken.", "country_pain_and_fix_en": "Pain: protecting HRC and CTA agreements from EU harmonisation. Fix: EU units map strictly to verified PRSI work periods with zero impact on HRC or CTA.", "main_objection_en": "EU uniformization overriding the Habitual Residence Condition or clashing with UK Common Travel Area treaties.", "concrete_safeguard_en": "Units link strictly to verifiable PRSI contribution periods via one national hub while leaving HRC and CTA completely untouched.", "eu_support_not_order_nl": "Vrijwillige ISO-vertaaltabel en ESSPASS 2030-koppeling die volledig compatibel blijven met de Common Travel Area.", "eu_support_not_order_en": "Voluntary open standard compatible with both EU and bilateral UK interfaces.", "state_benefit_nl": "Ierland laat de Habitual Residence Condition en de Common Travel Area volledig ongemoeid en koppelt enkel aantoonbare PRSI-werkperioden via één nationaal vertaalpunt.", "business_benefit_nl": "Internationale technologie-, farma- en financiële bedrijven in Ierland verlagen HR-complexiteit bij het aantrekken en rouleren van Europese specialisten.", "unemployment_impact_nl": "Hoogwaardige vacatures worden sneller vervuld doordat Europese werknemers hun sociale rechten probleemloos meenemen naar en vanuit Ierland.", "disability_protection_nl": "Werknemers met een chronische ziekte behouden continue erkenning en pro-rata bescherming gekoppeld aan hun PRSI-opbouw zonder druk op niet-bijdragegebaseerde bijstand.", "neighbours": ["FR", "NL", "BE", "ES"], "neighbor_bridges": [{"neighbor_code": "FR", "neighbor_name_nl": "Frankrijk", "neighbor_name_en": "France", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers betalen Pay-Related Social Insurance (PRSI) aan het Department of Social Protection, naast belastingfinanciering van de publieke zorgdienst HSE. Inkomensvervangende uitkeringen volgen PRSI-bijdrageklassen; bijstandsvoorzieningen vereisen de Habitual Residence Condition (HRC).", "country_b_collection_and_coverage_nl": "URSSAF int loongebonden sociale premies en de CSG-heffing ten behoeve van de nationale omslagfondsen (CNAM voor zorg, CNAV voor pensioen). Uitkeringen en ziektevergoedingen volgen opgebouwde kwartalen en premiegrondslagen binnen het nationale omslagstelsel (répartition).", "friction_point_nl": "Stelselbotsing tussen Ierland (Hybride) en Frankrijk (Bismarck): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Ireland (Hybrid system) and France (Bismarck system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the IE–FR border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Ierland en Frankrijk: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit IE en FR direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Ireland and France: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between IE and FR, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "NL", "neighbor_name_nl": "Nederland", "neighbor_name_en": "Netherlands", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers betalen Pay-Related Social Insurance (PRSI) aan het Department of Social Protection, naast belastingfinanciering van de publieke zorgdienst HSE. Inkomensvervangende uitkeringen volgen PRSI-bijdrageklassen; bijstandsvoorzieningen vereisen de Habitual Residence Condition (HRC).", "country_b_collection_and_coverage_nl": "Combinatie van verplichte nominale zorgpolis plus inkomensafhankelijke zorgbijdrage (Zvw), werknemerspremies via de Belastingdienst voor UWV (WIA/WW) en volksverzekeringen via SVB (AOW). AOW-opbouw hangt aan woon-/werkjaren (SVB), arbeidsongeschiktheid aan loonverlieskeuring (UWV) en zorg aan polis en CAK-verdragsregels.", "friction_point_nl": "Hoewel zowel Ierland als Nederland binnen het Hybride-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen IE en NL frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Ireland and Netherlands operate within the Hybrid tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the IE–NL corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Ierland en Nederland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit IE en NL direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Ireland and Netherlands: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between IE and NL, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "BE", "neighbor_name_nl": "België", "neighbor_name_en": "Belgium", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers betalen Pay-Related Social Insurance (PRSI) aan het Department of Social Protection, naast belastingfinanciering van de publieke zorgdienst HSE. Inkomensvervangende uitkeringen volgen PRSI-bijdrageklassen; bijstandsvoorzieningen vereisen de Habitual Residence Condition (HRC).", "country_b_collection_and_coverage_nl": "RSZ int loongebonden sociale bijdragen van werkgevers en werknemers en verdeelt deze over de federale takken (RIZIV, RVA, FPD). Ziekte-, invaliditeits- en pensioenrechten worden berekend op basis van gewerkte tijdvakken en medische erkenning via ziekenfondsen en RIZIV.", "friction_point_nl": "Stelselbotsing tussen Ierland (Hybride) en België (Bismarck): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Ireland (Hybrid system) and Belgium (Bismarck system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the IE–BE border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Ierland en België: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit IE en BE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Ireland and Belgium: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between IE and BE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "ES", "neighbor_name_nl": "Spanje", "neighbor_name_en": "Spain", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers betalen Pay-Related Social Insurance (PRSI) aan het Department of Social Protection, naast belastingfinanciering van de publieke zorgdienst HSE. Inkomensvervangende uitkeringen volgen PRSI-bijdrageklassen; bijstandsvoorzieningen vereisen de Habitual Residence Condition (HRC).", "country_b_collection_and_coverage_nl": "Centrale loonpremies stromen naar Seguridad Social voor pensioen en uitkeringen, terwijl gezondheidszorg via algemene belastingen wordt gefinancierd voor 17 autonome regio's. Uitkeringen volgen bijdrageperioden bij Seguridad Social; medische zorg wordt geleverd door de 17 regionale gezondheidsdiensten (CC.AA.).", "friction_point_nl": "Hoewel zowel Ierland als Spanje binnen het Hybride-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen IE en ES frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Ireland and Spain operate within the Hybrid tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the IE–ES corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Ierland en Spanje: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit IE en ES direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Ireland and Spain: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between IE and ES, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_IE_01", "country_or_scope": "IE", "scope_category": "Nationale Audit & Onderzoek (Ierland)", "publication": "Economic and Social Research Institute (ESRI, Ireland)", "publication_notranslate": true, "title": "Cross-border working on the island of Ireland: Trends, drivers and policy challenges", "date": "2026-11-06", "source_type": "Academic / Think Tank", "factual_note_en": "Research report documenting steep growth in cross-border commuting alongside dual-tax-return burdens, remote-work payroll traps, and welfare access friction between Ireland and Northern Ireland.", "factual_note_nl": "Onderzoeksrapport over de groeiende grenspendel tussen Ierland en Noord-Ierland met dubbele aangiften, thuiswerkvalkuilen en uitkeringsdrempels.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Noord en West, Zuid-Ierland (Cork/Limerick) en Oost- en Middenlanden (Dublin)", "regions_en": "Northern and Western, Southern (Cork/Limerick) and Eastern and Midland (Dublin)", "history_origin_en": "For centuries before the Irish Free State of 1922, the island's four historic provinces: Leinster, Munster, Connacht and Ulster: preserved distinct county loyalties, Gaelic rural traditions and local parish structures.", "local_rules_example_en": "Today regional HSE health areas and county councils across Dublin, Cork, Galway and Donegal administer housing adaptation grants, fuel allowance deliveries and disability travel passes with local assessment timelines.", "regional_flags": [{"name": "Leinster", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#15803d\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#facc15\"/></svg>"}, {"name": "Munster", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#1d4ed8\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#facc15\"/></svg>"}, {"name": "Connacht", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#0284c7\"/></svg>"}]}, {"code": "IT", "country_nl": "Italië", "country_en": "Italy", "financing_family": "Hybrid", "pressure_group_nl": "Decentraal/Federale kassen", "pressure_group_en": "Decentralised / Federal Funds", "gain_cluster_nl": "Groot & Gedecentraliseerd", "gain_cluster_en": "Large & Decentralised", "collection_flow_nl": "INPS int loongebonden premies voor pensioen en inkomensvervangende uitkeringen, terwijl de nationale gezondheidsdienst SSN (20 regio's) grotendeels uit belastingen wordt betaald.", "collection_flow_en": "Central pension and benefit institution INPS collects payroll contributions while 20 regional health services (SSN/ASL) run tax-funded care.", "payout_and_coverage_nl": "Uitkeringen volgen de opgebouwde bijdragepositie bij INPS; medische zorg en keuringen lopen via regionale ASL-diensten en INPS-artsen.", "payout_and_coverage_en": "Large central INPS pensions alongside 20 regional health authorities and high priority on fighting undeclared work.", "country_pain_and_fix_nl": "Pijnpunt: versnippering tussen INPS en 20 regio's plus zorgen rond zwartwerk en trage invordering. Voorstel: één nationaal koppelpunt, A1 × DAC/CRS-controle en terugvordering via art. 84 Vo. 883/2004.", "country_pain_and_fix_en": "Pain: fragmentation between INPS and 20 regions plus slow cross-border recovery. Fix: one national hub, A1 x DAC/CRS anti-fraud checks, and Article 84 recovery.", "main_objection_en": "Mandatory restructuring of INPS or regional ASL systems, or vulnerability to ghost claims.", "concrete_safeguard_en": "INPS and 20 regional ASL bodies stay 100% untouched; A1 x DAC/CRS, WHO-ICF peer review, and Article 84 recovery close fraud gaps.", "eu_support_not_order_nl": "Open EU/ISO-vertaalbrug en anti-fraude-vlag op ESSPASS 2030 met optionele TSI-steun zonder herstructurering van INPS/SSN.", "eu_support_not_order_en": "Voluntary open EU/ISO translation component strengthening cross-border recovery without domestic reorganization.", "state_benefit_nl": "Italië behoudt INPS en de 20 regionale zorgdiensten (ASL) ongewijzigd onder één vertaalpunt en versterkt de aanpak van schijnconstructies en grensinvordering.", "business_benefit_nl": "Italiaanse familiebedrijven en exporteurs in het noorden en zuiden besparen administratieve kosten bij grensarbeid en tijdelijke uitzending binnen de EU.", "unemployment_impact_nl": "Circulaire mobiliteit en grensarbeid (met FR, AT, SI) verlopen zonder rechtenbreuk, waardoor werkzoekenden sneller duurzaam werk vinden.", "disability_protection_nl": "Personen met een handicap houden respectvolle erkenning via de neutrale WHO-ICF-schaal en Europese Gehandicaptenkaart zonder extra reorganisatie voor regionale zorgkassen.", "neighbours": ["FR", "AT", "SI", "EL", "MT", "HR"], "neighbor_bridges": [{"neighbor_code": "FR", "neighbor_name_nl": "Frankrijk", "neighbor_name_en": "France", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "INPS int loongebonden premies voor pensioen en inkomensvervangende uitkeringen, terwijl de nationale gezondheidsdienst SSN (20 regio's) grotendeels uit belastingen wordt betaald. Uitkeringen volgen de opgebouwde bijdragepositie bij INPS; medische zorg en keuringen lopen via regionale ASL-diensten en INPS-artsen.", "country_b_collection_and_coverage_nl": "URSSAF int loongebonden sociale premies en de CSG-heffing ten behoeve van de nationale omslagfondsen (CNAM voor zorg, CNAV voor pensioen). Uitkeringen en ziektevergoedingen volgen opgebouwde kwartalen en premiegrondslagen binnen het nationale omslagstelsel (répartition).", "friction_point_nl": "Stelselbotsing tussen Italië (Hybride) en Frankrijk (Bismarck): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Italy (Hybrid system) and France (Bismarck system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the IT–FR border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Italië en Frankrijk: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit IT en FR direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Italy and France: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between IT and FR, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "AT", "neighbor_name_nl": "Oostenrijk", "neighbor_name_en": "Austria", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "INPS int loongebonden premies voor pensioen en inkomensvervangende uitkeringen, terwijl de nationale gezondheidsdienst SSN (20 regio's) grotendeels uit belastingen wordt betaald. Uitkeringen volgen de opgebouwde bijdragepositie bij INPS; medische zorg en keuringen lopen via regionale ASL-diensten en INPS-artsen.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers dragen verplichte loongebonden sociale premies af via de Oostenrijkse socialezekerheidsfondsen (ÖGK, PVA en AMS). Zorg, ziekte en pensioen volgen opgebouwde premiejaren en verzekeringsstatus; aanvullende bijstand valt apart onder de deelstaten (Bundesländer).", "friction_point_nl": "Stelselbotsing tussen Italië (Hybride) en Oostenrijk (Bismarck): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Italy (Hybrid system) and Austria (Bismarck system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the IT–AT border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Italië en Oostenrijk: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit IT en AT direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Italy and Austria: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between IT and AT, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "SI", "neighbor_name_nl": "Slovenië", "neighbor_name_en": "Slovenia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "INPS int loongebonden premies voor pensioen en inkomensvervangende uitkeringen, terwijl de nationale gezondheidsdienst SSN (20 regio's) grotendeels uit belastingen wordt betaald. Uitkeringen volgen de opgebouwde bijdragepositie bij INPS; medische zorg en keuringen lopen via regionale ASL-diensten en INPS-artsen.", "country_b_collection_and_coverage_nl": "Verplichte loonpremies van werkgevers en werknemers stromen naar ZZZS (zorg en ziekte) en ZPIZ (pensioen en invaliditeit). Zorg, ziekte-uitkering en pensioen volgen opgebouwde verzekeringstijdvakken bij ZZZS en ZPIZ, met hoge dagelijkse grensarbeid naar AT en IT.", "friction_point_nl": "Stelselbotsing tussen Italië (Hybride) en Slovenië (Bismarck): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Italy (Hybrid system) and Slovenia (Bismarck system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the IT–SI border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Italië en Slovenië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit IT en SI direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Italy and Slovenia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between IT and SI, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "EL", "neighbor_name_nl": "Griekenland", "neighbor_name_en": "Greece", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "INPS int loongebonden premies voor pensioen en inkomensvervangende uitkeringen, terwijl de nationale gezondheidsdienst SSN (20 regio's) grotendeels uit belastingen wordt betaald. Uitkeringen volgen de opgebouwde bijdragepositie bij INPS; medische zorg en keuringen lopen via regionale ASL-diensten en INPS-artsen.", "country_b_collection_and_coverage_nl": "Werkgevers, werknemers en zelfstandigen dragen verplichte loon- en inkomenspremies af aan het geconsolideerde nationale fonds e-EFKA. Pensioen-, ziekte- en zorgrechten volgen de premiehistorie bij e-EFKA en medische beoordeling door nationale commissies.", "friction_point_nl": "Stelselbotsing tussen Italië (Hybride) en Griekenland (Bismarck): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Italy (Hybrid system) and Greece (Bismarck system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the IT–EL border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Italië en Griekenland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit IT en EL direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Italy and Greece: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between IT and EL, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "MT", "neighbor_name_nl": "Malta", "neighbor_name_en": "Malta", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "INPS int loongebonden premies voor pensioen en inkomensvervangende uitkeringen, terwijl de nationale gezondheidsdienst SSN (20 regio's) grotendeels uit belastingen wordt betaald. Uitkeringen volgen de opgebouwde bijdragepositie bij INPS; medische zorg en keuringen lopen via regionale ASL-diensten en INPS-artsen.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers dragen National Insurance (NI)-bijdragen af, aangevuld met algemene belastingmiddelen voor de publieke gezondheidszorg. Publieke zorg is breed toegankelijk voor verzekerde ingezetenen; pensioenen en ziekte-uitkeringen volgen het aantal betaalde NI-bijdrageweken.", "friction_point_nl": "Hoewel zowel Italië als Malta binnen het Hybride-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen IT en MT frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Italy and Malta operate within the Hybrid tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the IT–MT corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Italië en Malta: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit IT en MT direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Italy and Malta: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between IT and MT, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "HR", "neighbor_name_nl": "Kroatië", "neighbor_name_en": "Croatia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "INPS int loongebonden premies voor pensioen en inkomensvervangende uitkeringen, terwijl de nationale gezondheidsdienst SSN (20 regio's) grotendeels uit belastingen wordt betaald. Uitkeringen volgen de opgebouwde bijdragepositie bij INPS; medische zorg en keuringen lopen via regionale ASL-diensten en INPS-artsen.", "country_b_collection_and_coverage_nl": "Verplichte loonbijdragen worden via de salarisadministratie geïnd voor het pensioenfonds HZMO en het nationale zorgfonds HZZO. Pensioen, ziekte en zorg hangen direct samen met afgedragen bijdrageperioden bij HZMO en HZZO.", "friction_point_nl": "Stelselbotsing tussen Italië (Hybride) en Kroatië (Bismarck): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Italy (Hybrid system) and Croatia (Bismarck system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the IT–HR border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Italië en Kroatië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit IT en HR direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Italy and Croatia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between IT and HR, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_IT_01", "country_or_scope": "IT", "scope_category": "Nationale Audit & Onderzoek (Italië)", "publication": "SUPSI: University of Applied Sciences and Arts of Southern Switzerland", "publication_notranslate": true, "title": "Practical aspects of taxation and social security for Italian-Swiss (cross-border) workers", "date": "2024-06", "source_type": "Academic / Think Tank", "factual_note_en": "Academic analysis detailing how Italy-Switzerland rules decouple concurrent residence/source income taxation from strict workplace social security rules under Regulation 883/2004.", "factual_note_nl": "Academische analyse van het Italiaans-Zwitserse grensregime waarin gescheiden belastingregels botsen met strikte werklandregels voor sociale zekerheid.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}, {"id": "EU27_IT_02", "country_or_scope": "IT", "scope_category": "Nationale Audit & Onderzoek (Italië)", "publication": "INPS (Istituto Nazionale della Previdenza Sociale, Italy)", "publication_notranslate": true, "title": "Claim for pension under a bilateral agreement and EU international totalisation", "date": "2024-07", "source_type": "National Authority", "factual_note_en": "Official Italian social security specification detailing international totalisation and pro-rata pension calculation rules for mobile workers across EU and treaty jurisdictions.", "factual_note_nl": "Technische specificatie van het Italiaanse INPS over internationale samentelling en pro-rata pensioenberekening voor mobiele werknemers.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Noordwest-Italië (Lombardije, Piëmont), Noordoost (Veneto, Emilia-Romagna, Zuid-Tirol), Centrum (Lazio, Toscane), Mezzogiorno (Zuid-Italië) en Eilanden (Sicilië, Sardinië)", "regions_en": "North-West Italy (Lombardy, Piedmont), North-East (Veneto, Emilia-Romagna, South Tyrol), Centre (Lazio, Tuscany), Mezzogiorno (South) and Islands (Sicily, Sardinia)", "history_origin_en": "Prior to unification (Risorgimento) in 1861, the Italian peninsula and islands were a patchwork of sovereign states and proud city-republics: Lombardy, the Republic of Venice, Piedmont, the Grand Duchy of Tuscany, the Papal States and the Kingdom of the Two Sicilies: with living regional identities and dialects.", "local_rules_example_en": "Today Italy's 20 regions govern healthcare autonomously through regional health authorities (ASL): waiting lists, co-payments, nursing support and civic care differ markedly between northern regions such as Lombardy or Veneto and the southern Mezzogiorno.", "regional_flags": [{"name": "Lombardy", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#15803d\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#ffffff\"/></svg>"}, {"name": "Veneto", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#dc2626\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#facc15\"/></svg>"}, {"name": "Tuscany", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#dc2626\"/></svg>"}, {"name": "Sicily", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#dc2626\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#facc15\"/></svg>"}]}, {"code": "LT", "country_nl": "Litouwen", "country_en": "Lithuania", "financing_family": "Bismarck", "pressure_group_nl": "Uitstroom/Brain drain", "pressure_group_en": "Outflow / Circular Mobility", "gain_cluster_nl": "Uitstroom & Circulaire mobiliteit", "gain_cluster_en": "Outflow & Circular Mobility", "collection_flow_nl": "Het nationale socialezekerheidsfonds Sodra int loongebonden sociale verzekeringspremies voor pensioen, ziekte, ouderschap en zorg.", "collection_flow_en": "Centralised social insurance board Sodra collects payroll contributions for pensions, sickness, and health.", "payout_and_coverage_nl": "Rechten en uitkeringen worden digitaal berekend op basis van geregistreerde Sodra-bijdragen en arbeidsperioden.", "payout_and_coverage_en": "Digitalized Sodra records serve a large international transport, construction, and mobile workforce.", "country_pain_and_fix_nl": "Pijnpunt: legitieme Litouwse A1-verklaringen in transport en bouw lopen vast door wantrouwen en traag berichtenverkeer. Voorstel: automatische A1 × DAC/CRS-validatie op eIDAS 2.0 geeft objectieve zekerheid.", "country_pain_and_fix_en": "Pain: slow and distrustful foreign A1 inspections delaying legitimate Lithuanian firms. Fix: automated A1 x DAC/CRS clearance on eIDAS 2.0.", "main_objection_en": "New protectionist barriers or heavy bureaucracy slowing legitimate Lithuanian service providers on the single market.", "concrete_safeguard_en": "Automated A1 x DAC/CRS validation gives genuine firms instant objective clearance while filtering out letterbox schemes.", "eu_support_not_order_nl": "Open ISO-vertaalstandaard en digitale A1/ESSPASS-validatie zonder extra nationale bureaucratie boven Sodra.", "eu_support_not_order_en": "Voluntary TSI-supported lightweight ISO adapter on top of Sodra.", "state_benefit_nl": "Litouwen plaatst één lichte ISO-adapter boven het centrale fonds Sodra met TSI-steun en verlaagt geschillen over buitenlandse arbeidsperioden.", "business_benefit_nl": "Litouwse transport-, logistiek- en technologiebedrijven krijgen snelle, objectieve vrijgave van legitieme A1-verklaringen via geautomatiseerde DAC/CRS-controle.", "unemployment_impact_nl": "Circulaire mobiliteit en remigratie worden aantrekkelijker omdat in het buitenland opgebouwde premiejaren zonder vertraging meetellen bij terugkeer.", "disability_protection_nl": "Litouwse burgers met een beperking behouden eerlijke pro-rata dekking uit elk werkland via één aanspreekpunt bij Sodra.", "neighbours": ["LV", "PL"], "neighbor_bridges": [{"neighbor_code": "LV", "neighbor_name_nl": "Letland", "neighbor_name_en": "Latvia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Het nationale socialezekerheidsfonds Sodra int loongebonden sociale verzekeringspremies voor pensioen, ziekte, ouderschap en zorg. Rechten en uitkeringen worden digitaal berekend op basis van geregistreerde Sodra-bijdragen en arbeidsperioden.", "country_b_collection_and_coverage_nl": "De belastingdienst (VID) int verplichte sociale bijdragen over lonen ten behoeve van het socialezekerheidsagentschap VSAA. Pensioen-, ziekte- en arbeidsongeschiktheidsuitkeringen worden door VSAA vastgesteld op basis van geregistreerde premiebetalingen.", "friction_point_nl": "Hoewel zowel Litouwen als Letland binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen LT en LV frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Lithuania and Latvia operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the LT–LV corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Litouwen en Letland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit LT en LV direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Lithuania and Latvia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between LT and LV, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "PL", "neighbor_name_nl": "Polen", "neighbor_name_en": "Poland", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Het nationale socialezekerheidsfonds Sodra int loongebonden sociale verzekeringspremies voor pensioen, ziekte, ouderschap en zorg. Rechten en uitkeringen worden digitaal berekend op basis van geregistreerde Sodra-bijdragen en arbeidsperioden.", "country_b_collection_and_coverage_nl": "Het socialezekerheidsinstituut ZUS int loongebonden premies voor pensioen, arbeidsongeschiktheid en ziekte, naast de zorgpremie voor NFZ. Uitkeringen en pensioenen volgen strikt de individuele premie-account bij ZUS; gedetacheerde werknemers werken met digitale A1-verklaringen.", "friction_point_nl": "Hoewel zowel Litouwen als Polen binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen LT en PL frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Lithuania and Poland operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the LT–PL corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Litouwen en Polen: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit LT en PL direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Lithuania and Poland: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between LT and PL, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_LT_01", "country_or_scope": "LT", "scope_category": "Nationale Audit & Onderzoek (Litouwen)", "publication": "European Commission (Technical Support Instrument: Lithuania)", "publication_notranslate": true, "title": "Strengthening funded pension provision in Lithuania through the public provision of annuities", "date": "2021-09-22", "source_type": "EU Institution", "factual_note_en": "Institutional reform dossier addressing pension adequacy, administrative modernisation, and multi-pillar coordination for Lithuania's mobile workforce.", "factual_note_nl": "Litouws hervormingsdossier dat pensioenbehoud, modernisering van gegevensuitwisseling en meervoudige pijlers voor mobiele werknemers belicht.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Hoofdstedelijke regio (Vilnius), Kaunas en Midden- en West-Litouwen (Klaipėda)", "regions_en": "Capital region (Vilnius), Kaunas and Central/Western Lithuania (Klaipėda)", "history_origin_en": "Out of the historic Grand Duchy of Lithuania grew distinct cultural ethnographic regions: Aukštaitija, Samogitia (Žemaitija), Dzūkija and Suvalkija: each retaining strong regional speech and coastal or inland traditions.", "local_rules_example_en": "Municipalities in Vilnius, Kaunas and Klaipėda independently calibrate heating compensation, municipal social housing support and local long-term nursing slots alongside national SoDra social insurance.", "regional_flags": [{"name": "Vilnius", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#dc2626\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}, {"name": "Samogitia", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#ffffff\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#111827\"/></svg>"}, {"name": "Klaipėda", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#facc15\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#dc2626\"/></svg>"}]}, {"code": "LU", "country_nl": "Luxemburg", "country_en": "Luxembourg", "financing_family": "Bismarck", "pressure_group_nl": "Instroom/Budget", "pressure_group_en": "Inflow / Budget", "gain_cluster_nl": "Krappe arbeidsmarkt", "gain_cluster_en": "Tight Labour Market", "collection_flow_nl": "Het Centre commun de la sécurité sociale (CCSS) int centrale loonpremies van werkgevers, werknemers en overheid voor CNS (zorg/ziekte) en CNAP (pensioen).", "collection_flow_en": "Joint Social Security Centre (CCSS) collects payroll contributions for CNS (health) and CNAP (pensions) across a massive cross-border workforce.", "payout_and_coverage_nl": "Uitkeringen en zorgrechten volgen rechtstreeks de bij CCSS verzekerde arbeidsperioden, ook voor de grote groep dagelijkse grensarbeiders uit FR, BE en DE.", "payout_and_coverage_en": "Nearly half the workforce lives in FR, BE, or DE, making CNS and CNAP directly sensitive to medical and remote-work rules.", "country_pain_and_fix_nl": "Pijnpunt: extreem hoog aandeel inkomende grensarbeiders (>45%) maakt CNS/CNAP gevoelig voor buitenlandse medische claims. Voorstel: Benelux-pilot (art. 350 VWEU) met verplichte werkland-peer-review op WHO-ICF.", "country_pain_and_fix_en": "Pain: loss of medical or fiscal oversight over large cross-border claims from three neighbours. Fix: Benelux pilot with mandatory WHO-ICF work-state peer review.", "main_objection_en": "Losing medical or financial verification over high-volume sickness and disability claims filed from neighbouring countries.", "concrete_safeguard_en": "Direct Benelux pilot (Article 350 TFEU) with mandatory work-state WHO-ICF peer review above thresholds and annual DAC/CRS-verified clearing.", "eu_support_not_order_nl": "Vrijwillige Benelux-proeftuin, WHO-ICF peer-reviewkader en snelle ESSPASS-clearing met FR, BE en DE.", "eu_support_not_order_en": "Voluntary Benelux legal track and open EU/ISO standard protecting CNS and CNAP balance.", "state_benefit_nl": "Luxemburg krijgt via de Benelux-pilot betere medische en fiscale controle (WHO-ICF peer-review en DAC/CRS) over omvangrijke grensoverschrijdende claims op CNS en CNAP.", "business_benefit_nl": "Luxemburgse werkgevers in financiën, dienstverlening en bouw: waar bijna de helft van het personeel over de grens woont: verlagen hun HR- en thuiswerk-compliancekosten aanzienlijk.", "unemployment_impact_nl": "De enorme regionale arbeidsmarkt met Frankrijk, België en Duitsland blijft soepel bereikbaar zonder dat onduidelijkheid over sociale rechten arbeidskrachten afschrikt.", "disability_protection_nl": "Grensarbeiders met een chronische aandoening krijgen tijdige en objectieve bescherming, terwijl jaarlijkse clearing voorkomt dat één kas onterecht dubbele lasten draagt.", "neighbours": ["BE", "DE", "FR"], "neighbor_bridges": [{"neighbor_code": "BE", "neighbor_name_nl": "België", "neighbor_name_en": "Belgium", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Het Centre commun de la sécurité sociale (CCSS) int centrale loonpremies van werkgevers, werknemers en overheid voor CNS (zorg/ziekte) en CNAP (pensioen). Uitkeringen en zorgrechten volgen rechtstreeks de bij CCSS verzekerde arbeidsperioden, ook voor de grote groep dagelijkse grensarbeiders uit FR, BE en DE.", "country_b_collection_and_coverage_nl": "RSZ int loongebonden sociale bijdragen van werkgevers en werknemers en verdeelt deze over de federale takken (RIZIV, RVA, FPD). Ziekte-, invaliditeits- en pensioenrechten worden berekend op basis van gewerkte tijdvakken en medische erkenning via ziekenfondsen en RIZIV.", "friction_point_nl": "Hoewel zowel Luxemburg als België binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen LU en BE frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Luxembourg and Belgium operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the LU–BE corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Luxemburg en België: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit LU en BE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Luxembourg and Belgium: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between LU and BE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "DE", "neighbor_name_nl": "Duitsland", "neighbor_name_en": "Germany", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Het Centre commun de la sécurité sociale (CCSS) int centrale loonpremies van werkgevers, werknemers en overheid voor CNS (zorg/ziekte) en CNAP (pensioen). Uitkeringen en zorgrechten volgen rechtstreeks de bij CCSS verzekerde arbeidsperioden, ook voor de grote groep dagelijkse grensarbeiders uit FR, BE en DE.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid). Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "friction_point_nl": "Hoewel zowel Luxemburg als Duitsland binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen LU en DE frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Luxembourg and Germany operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the LU–DE corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Luxemburg en Duitsland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit LU en DE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Luxembourg and Germany: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between LU and DE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "FR", "neighbor_name_nl": "Frankrijk", "neighbor_name_en": "France", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Het Centre commun de la sécurité sociale (CCSS) int centrale loonpremies van werkgevers, werknemers en overheid voor CNS (zorg/ziekte) en CNAP (pensioen). Uitkeringen en zorgrechten volgen rechtstreeks de bij CCSS verzekerde arbeidsperioden, ook voor de grote groep dagelijkse grensarbeiders uit FR, BE en DE.", "country_b_collection_and_coverage_nl": "URSSAF int loongebonden sociale premies en de CSG-heffing ten behoeve van de nationale omslagfondsen (CNAM voor zorg, CNAV voor pensioen). Uitkeringen en ziektevergoedingen volgen opgebouwde kwartalen en premiegrondslagen binnen het nationale omslagstelsel (répartition).", "friction_point_nl": "Hoewel zowel Luxemburg als Frankrijk binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen LU en FR frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Luxembourg and France operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the LU–FR corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Luxemburg en Frankrijk: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit LU en FR direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Luxembourg and France: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between LU and FR, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_LU_01", "country_or_scope": "LU", "scope_category": "Nationale Audit & Onderzoek (Luxemburg)", "publication": "Paperjam (Luxembourg)", "publication_notranslate": true, "title": "Le Luxembourg dit non à 40% de télétravail, les 25% envisagés (Luxembourg Declines 40% Telework Ceiling; 25% Threshold Considered)", "date": "2026-01-05", "source_type": "Press", "factual_note_en": "Business press report documenting deadlock over lifting the 34-day tax telework limit, leaving fiscal rules misaligned with the 49.9% social security framework.", "factual_note_nl": "Luxemburgs zakennieuws over de patstelling rond verhoging van de 34-dagen fiscale thuiswerkdrempel tegenover de 49,9%-grens in de sociale zekerheid.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}, {"id": "EU27_LU_02", "country_or_scope": "LU", "scope_category": "Nationale Audit & Onderzoek (Luxemburg)", "publication": "Chambre des salariés Luxembourg (CSL)", "publication_notranslate": true, "title": "Telework and cross-border social security compliance", "date": "2025-11-12", "source_type": "National Authority", "factual_note_en": "Statutory chamber guidance warning employers and frontier workers against conflating the calendar-day tax ceiling with the working-time social security threshold.", "factual_note_nl": "Waarschuwing van de Luxemburgse beroepskamer aan werkgevers en grensarbeiders om fiscale thuiswerkdagen niet te verwarren met sociale drempels.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Groothertogdom Luxemburg (kantonregio's Luxemburg, Esch-sur-Alzette, Diekirch)", "regions_en": "Grand Duchy of Luxembourg (Luxembourg, Esch-sur-Alzette and Diekirch districts)", "history_origin_en": "Historically a strategic duchy at the crossroads of Romance and Germanic Europe since the Middle Ages before its modern borders were drawn in 1839, Luxembourg weaves French, German and Luxembourgish heritage across the Ardennes Oesling and southern Gutland.", "local_rules_example_en": "National social funds serve both residents and over 220,000 daily cross-border commuters from France, Belgium and Germany, while individual communes set local care home access, housing aid and multilingual school support.", "regional_flags": [{"name": "Grand Duchy (Roude Léiw)", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#ffffff\"/><rect width=\"18\" height=\"1.8\" y=\"1.8\" fill=\"#0284c7\"/><rect width=\"18\" height=\"1.8\" y=\"5.2\" fill=\"#0284c7\"/><rect width=\"18\" height=\"1.8\" y=\"8.6\" fill=\"#0284c7\"/></svg>"}, {"name": "Luxembourg City", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#0284c7\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}, {"name": "Esch / Minette", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#dc2626\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}]}, {"code": "LV", "country_nl": "Letland", "country_en": "Latvia", "financing_family": "Bismarck", "pressure_group_nl": "Uitstroom/Brain drain", "pressure_group_en": "Outflow / Circular Mobility", "gain_cluster_nl": "Uitstroom & Circulaire mobiliteit", "gain_cluster_en": "Outflow & Circular Mobility", "collection_flow_nl": "De belastingdienst (VID) int verplichte sociale bijdragen over lonen ten behoeve van het socialezekerheidsagentschap VSAA.", "collection_flow_en": "State Revenue Service collects mandatory payroll contributions managed by social insurance agency VSAA.", "payout_and_coverage_nl": "Pensioen-, ziekte- en arbeidsongeschiktheidsuitkeringen worden door VSAA vastgesteld op basis van geregistreerde premiebetalingen.", "payout_and_coverage_en": "Individual contribution accounts at VSAA cover pensions and sickness with high outbound EU mobility.", "country_pain_and_fix_nl": "Pijnpunt: risico dat langdurige uitval uit hogere-loonlanden op de Letse begroting drukt bij beperkte IT-capaciteit. Voorstel: 100% pro-rata clearing houdt buitenlandse werklanden financieel aansprakelijk.", "country_pain_and_fix_en": "Pain: manual cross-border aggregation delays for returning citizens. Fix: TSI-funded open ISO adapter on VSAA plus automatic pro-rata clearing.", "main_objection_en": "High domestic IT costs or forcing VSAA to pre-finance foreign work periods.", "concrete_safeguard_en": "TSI/ESF+ co-funds one lightweight adapter on VSAA; work states pay strictly for their own contribution years.", "eu_support_not_order_nl": "TSI- en ESF+-financiering voor één compacte ISO-adapter op VSAA plus herbruikbare EU-vertaaltabel.", "eu_support_not_order_en": "Voluntary TSI adapter co-funding without altering domestic Latvian databases.", "state_benefit_nl": "Letland sluit het agentschap VSAA met Europese TSI-steun aan op één open standaard, waardoor handmatige dossieruitwisseling met West- en Noord-Europa sterk afneemt.", "business_benefit_nl": "Letse mkb-bedrijven en dienstverleners besparen tijd bij grensoverschrijdende opdrachten en personeelsinzet in de Baltische regio en de rest van de EU.", "unemployment_impact_nl": "Terugkerende Letse arbeidskrachten behouden hun elders opgebouwde zekerheid, wat werkloosheid verlaagt en vakmensen terug naar de binnenlandse markt trekt.", "disability_protection_nl": "Mensen met een beperking die in meerdere landen werkten krijgen naadloze pro-rata erkenning via ESSPASS zonder eenzijdige financiële last voor VSAA.", "neighbours": ["EE", "LT"], "neighbor_bridges": [{"neighbor_code": "EE", "neighbor_name_nl": "Estland", "neighbor_name_en": "Estonia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "De belastingdienst (VID) int verplichte sociale bijdragen over lonen ten behoeve van het socialezekerheidsagentschap VSAA. Pensioen-, ziekte- en arbeidsongeschiktheidsuitkeringen worden door VSAA vastgesteld op basis van geregistreerde premiebetalingen.", "country_b_collection_and_coverage_nl": "Werkgevers dragen een uniforme sociale belasting (social tax) af over het loon, geïnd door de belasting- en douanedienst voor zorgfonds Tervisekassa en pensioenen. Zorgverzekering en inkomensvervangende uitkeringen koppelen direct aan geregistreerde arbeids- en premiegegevens via digitale X-Road-registers.", "friction_point_nl": "Hoewel zowel Letland als Estland binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen LV en EE frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Latvia and Estonia operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the LV–EE corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Letland en Estland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit LV en EE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Latvia and Estonia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between LV and EE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "LT", "neighbor_name_nl": "Litouwen", "neighbor_name_en": "Lithuania", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "De belastingdienst (VID) int verplichte sociale bijdragen over lonen ten behoeve van het socialezekerheidsagentschap VSAA. Pensioen-, ziekte- en arbeidsongeschiktheidsuitkeringen worden door VSAA vastgesteld op basis van geregistreerde premiebetalingen.", "country_b_collection_and_coverage_nl": "Het nationale socialezekerheidsfonds Sodra int loongebonden sociale verzekeringspremies voor pensioen, ziekte, ouderschap en zorg. Rechten en uitkeringen worden digitaal berekend op basis van geregistreerde Sodra-bijdragen en arbeidsperioden.", "friction_point_nl": "Hoewel zowel Letland als Litouwen binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen LV en LT frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Latvia and Lithuania operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the LV–LT corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Letland en Litouwen: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit LV en LT direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Latvia and Lithuania: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between LV and LT, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_LV_01", "country_or_scope": "LV", "scope_category": "Nationale Audit & Onderzoek (Letland)", "publication": "VSAA (State Social Insurance Agency of Latvia)", "publication_notranslate": true, "title": "Coordination of EU legislation on social security systems and international agreements", "date": "2025-03", "source_type": "National Authority", "factual_note_en": "National agency specification detailing pro-rata pension aggregation across EU states and mandatory periodic proof-of-life filings for Latvian beneficiaries abroad.", "factual_note_nl": "Letse uitvoeringsspecificatie voor pro-rata EU-pensioenberekening en de verplichte periodieke in-leven-verklaring bij verblijf in het buitenland.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Riga, Koerland, Zemgale, Vidzeme en Latgale", "regions_en": "Riga, Kurzeme, Zemgale, Vidzeme and Latgale", "history_origin_en": "Before Latvian statehood in 1918, historic provinces: Kurzeme (Courland), Vidzeme, Zemgale and Latgale: grew under differing Baltic, German municipal and Livonian rural traditions.", "local_rules_example_en": "Today Riga City and Latvia's 43 municipalities differ considerably in local guaranteed minimum income top-ups, housing benefit ceilings and municipal disability transport cards.", "regional_flags": [{"name": "Riga", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#0284c7\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}, {"name": "Kurzeme", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#dc2626\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#facc15\"/></svg>"}, {"name": "Latgale", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#1d4ed8\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}]}, {"code": "MT", "country_nl": "Malta", "country_en": "Malta", "financing_family": "Hybrid", "pressure_group_nl": "Klein/Eilandstaat", "pressure_group_en": "Small / Island State", "gain_cluster_nl": "Klein & Digitale-nomade-hub", "gain_cluster_en": "Small & Digital Nomad Hub", "collection_flow_nl": "Werkgevers en werknemers dragen National Insurance (NI)-bijdragen af, aangevuld met algemene belastingmiddelen voor de publieke gezondheidszorg.", "collection_flow_en": "Tax-collected social security contributions fund pensions, sickness, and universal public healthcare.", "payout_and_coverage_nl": "Publieke zorg is breed toegankelijk voor verzekerde ingezetenen; pensioenen en ziekte-uitkeringen volgen het aantal betaalde NI-bijdrageweken.", "payout_and_coverage_en": "Compact island administration serving international digital, maritime, and aviation workforces.", "country_pain_and_fix_nl": "Pijnpunt: zeer kleine ambtelijke staf kan geen apart nieuw bureau of eigen IT-platform bouwen. Voorstel: directe integratie binnen het bestaande SOLVIT Malta-knooppunt.", "country_pain_and_fix_en": "Pain: disproportionate EU compliance overhead on a small ministry. Fix: one lightweight TSI adapter plus automated eIDAS 2.0 anti-double-dipping flag.", "main_objection_en": "Disproportionate administrative burdens or unbacked claims on Malta's compact public system.", "concrete_safeguard_en": "Lightweight TSI-funded adapter and cryptographic eIDAS 2.0 flag block duplicate claims automatically.", "eu_support_not_order_nl": "Kant-en-klare open referentie-adapter gefinancierd uit TSI zonder extra nationaal agentschap.", "eu_support_not_order_en": "Proportional TSI technical assistance designed for small Member States.", "state_benefit_nl": "Malta vermijdt disproportionele EU-bureaucratie via één lichte TSI-adapter en stopt dubbele claims automatisch met de cryptografische eIDAS 2.0-vlag.", "business_benefit_nl": "Maltese bedrijven in digitale diensten, luchtvaart en scheepvaart trekken makkelijker internationaal personeel aan met heldere, voorspelbare sociale afhandeling.", "unemployment_impact_nl": "Vlotte overdraagbaarheid van sociale eenheden maakt tijdelijke en langdurige tewerkstelling op Malta aantrekkelijker zonder risico op werkloosheidsgaten.", "disability_protection_nl": "Mobiele werknemers met een handicap genieten volledige herkenning via de Europese Gehandicaptenkaart/ESSPASS terwijl het werkland pro-rata afrekent.", "neighbours": ["IT", "CY", "EL"], "neighbor_bridges": [{"neighbor_code": "IT", "neighbor_name_nl": "Italië", "neighbor_name_en": "Italy", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers dragen National Insurance (NI)-bijdragen af, aangevuld met algemene belastingmiddelen voor de publieke gezondheidszorg. Publieke zorg is breed toegankelijk voor verzekerde ingezetenen; pensioenen en ziekte-uitkeringen volgen het aantal betaalde NI-bijdrageweken.", "country_b_collection_and_coverage_nl": "INPS int loongebonden premies voor pensioen en inkomensvervangende uitkeringen, terwijl de nationale gezondheidsdienst SSN (20 regio's) grotendeels uit belastingen wordt betaald. Uitkeringen volgen de opgebouwde bijdragepositie bij INPS; medische zorg en keuringen lopen via regionale ASL-diensten en INPS-artsen.", "friction_point_nl": "Hoewel zowel Malta als Italië binnen het Hybride-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen MT en IT frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Malta and Italy operate within the Hybrid tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the MT–IT corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Malta en Italië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit MT en IT direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Malta and Italy: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between MT and IT, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "CY", "neighbor_name_nl": "Cyprus", "neighbor_name_en": "Cyprus", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers dragen National Insurance (NI)-bijdragen af, aangevuld met algemene belastingmiddelen voor de publieke gezondheidszorg. Publieke zorg is breed toegankelijk voor verzekerde ingezetenen; pensioenen en ziekte-uitkeringen volgen het aantal betaalde NI-bijdrageweken.", "country_b_collection_and_coverage_nl": "Werkgevers, werknemers en de overheid dragen bij aan het Social Insurance Fund en het universele zorgstelsel GESY via loon- en inkomensheffingen. Zorgdekking via GESY koppelt aan ingezetenschap en bijdragen, terwijl inkomensvervangende uitkeringen afhangen van opgebouwde verzekeringspunten.", "friction_point_nl": "Hoewel zowel Malta als Cyprus binnen het Hybride-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen MT en CY frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Malta and Cyprus operate within the Hybrid tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the MT–CY corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Malta en Cyprus: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit MT en CY direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Malta and Cyprus: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between MT and CY, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "EL", "neighbor_name_nl": "Griekenland", "neighbor_name_en": "Greece", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers dragen National Insurance (NI)-bijdragen af, aangevuld met algemene belastingmiddelen voor de publieke gezondheidszorg. Publieke zorg is breed toegankelijk voor verzekerde ingezetenen; pensioenen en ziekte-uitkeringen volgen het aantal betaalde NI-bijdrageweken.", "country_b_collection_and_coverage_nl": "Werkgevers, werknemers en zelfstandigen dragen verplichte loon- en inkomenspremies af aan het geconsolideerde nationale fonds e-EFKA. Pensioen-, ziekte- en zorgrechten volgen de premiehistorie bij e-EFKA en medische beoordeling door nationale commissies.", "friction_point_nl": "Stelselbotsing tussen Malta (Hybride) en Griekenland (Bismarck): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Malta (Hybrid system) and Greece (Bismarck system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the MT–EL border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Malta en Griekenland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit MT en EL direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Malta and Greece: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between MT and EL, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Malta (Valletta / Harbour) en het eiland Gozo", "regions_en": "Malta (Valletta / Harbour) and the island of Gozo", "history_origin_en": "Centuries before independence in 1964, Malta and its sister island Gozo maintained distinct fortified parish communities, Mediterranean harbour guilds and island municipal councils.", "local_rules_example_en": "Today Gozo maintains dedicated island transport subsidies, inter-island ferry patient stipends and local community care administration distinct from Malta's main harbour urban districts.", "regional_flags": [{"name": "Malta Harbour / Valletta", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#dc2626\"/></svg>"}, {"name": "Gozo", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#0284c7\"/><rect width=\"18\" height=\"4\" y=\"8\" fill=\"#15803d\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#facc15\"/></svg>"}]}, {"code": "NL", "country_nl": "Nederland", "country_en": "Netherlands", "financing_family": "Hybrid", "pressure_group_nl": "Instroom/Budget", "pressure_group_en": "Inflow / Budget", "gain_cluster_nl": "Krappe arbeidsmarkt", "gain_cluster_en": "Tight Labour Market", "collection_flow_nl": "Combinatie van verplichte nominale zorgpolis plus inkomensafhankelijke zorgbijdrage (Zvw), werknemerspremies via de Belastingdienst voor UWV (WIA/WW) en volksverzekeringen via SVB (AOW).", "collection_flow_en": "Tax administration collects national insurance premiums alongside wage-based employee insurance (UWV), mandatory private health premiums, and treaty care via CAK.", "payout_and_coverage_nl": "AOW-opbouw hangt aan woon-/werkjaren (SVB), arbeidsongeschiktheid aan loonverlieskeuring (UWV) en zorg aan polis en CAK-verdragsregels.", "payout_and_coverage_en": "Split domestic architecture across UWV, SVB, CAK, and health insurers; empirical NL–BE case proved 18 months of 0 EESSI messages alongside 100% DAC/CRS.", "country_pain_and_fix_nl": "Pijnpunt: circa 970 deelapplicaties binnen de Belastingdienst naast UWV/SVB/CAK maken interne ICT-ombouw onmogelijk; grensdossiers lopen vast (foutcode 5124). Voorstel: 0 interne IT-wijziging, één externe ISO-adapter + Benelux-pilot (art. 350 VWEU).", "country_pain_and_fix_en": "Pain: over 970 legacy tax/social applications cannot be rebuilt, yet border files stall. Fix: Benelux pilot (Article 350 TFEU) placing one SOLVIT/ISO adapter outside legacy IT.", "main_objection_en": "Massive domestic IT rebuilds, unbacked benefit export, or erosion of strict WIA/UWV medical standards.", "concrete_safeguard_en": "Zero replacement of existing IT (all 970+ domestic systems stay intact), Benelux pilot under Article 350 TFEU, WHO-ICF peer review, and 100% gross pro-rata clearing.", "eu_support_not_order_nl": "Vrijwillige Benelux-start, open EU/ISO-vertaaltabel en ESSPASS 2030-vlag met 100% behoud van nationale stelsels.", "eu_support_not_order_en": "Voluntary Benelux start and open EU/ISO standard with full Dutch legislative autonomy.", "state_benefit_nl": "Nederland ontlast UWV, SVB, CAK en Belastingdienst van vastlopende grensdossiers en bezwaarzaken zonder de interne 970+ applicaties aan te passen.", "business_benefit_nl": "Nederlandse werkgevers in grensregio's (Zeeland, Brabant, Limburg, Oost-Nederland) en grote bedrijven werven sneller personeel uit België en Duitsland met lagere verzuim- en HR-kosten.", "unemployment_impact_nl": "De structurele arbeidskrapte in zorg, techniek en logistiek neemt af doordat de inkomensval aan de grens voor werknemers aan beide zijden verdwijnt zonder extra overheidssubsidie.", "disability_protection_nl": "Mensen met een handicap of chronische ziekte krijgen één helder aanspreekpunt en respectvolle WHO-ICF-erkenning gekoppeld aan ESSPASS, terwijl elk werkland exact zijn eigen premiejaren betaalt.", "neighbours": ["BE", "DE"], "neighbor_bridges": [{"neighbor_code": "BE", "neighbor_name_nl": "België", "neighbor_name_en": "Belgium", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Combinatie van verplichte nominale zorgpolis plus inkomensafhankelijke zorgbijdrage (Zvw), werknemerspremies via de Belastingdienst voor UWV (WIA/WW) en volksverzekeringen via SVB (AOW). AOW-opbouw hangt aan woon-/werkjaren (SVB), arbeidsongeschiktheid aan loonverlieskeuring (UWV) en zorg aan polis en CAK-verdragsregels.", "country_b_collection_and_coverage_nl": "RSZ int loongebonden sociale bijdragen van werkgevers en werknemers en verdeelt deze over de federale takken (RIZIV, RVA, FPD). Ziekte-, invaliditeits- en pensioenrechten worden berekend op basis van gewerkte tijdvakken en medische erkenning via ziekenfondsen en RIZIV.", "friction_point_nl": "Stelselbotsing tussen Nederland (Hybride) en België (Bismarck): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Netherlands (Hybrid system) and Belgium (Bismarck system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the NL–BE border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Nederland en België: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit NL en BE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Netherlands and Belgium: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between NL and BE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "DE", "neighbor_name_nl": "Duitsland", "neighbor_name_en": "Germany", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Combinatie van verplichte nominale zorgpolis plus inkomensafhankelijke zorgbijdrage (Zvw), werknemerspremies via de Belastingdienst voor UWV (WIA/WW) en volksverzekeringen via SVB (AOW). AOW-opbouw hangt aan woon-/werkjaren (SVB), arbeidsongeschiktheid aan loonverlieskeuring (UWV) en zorg aan polis en CAK-verdragsregels.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid). Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "friction_point_nl": "Stelselbotsing tussen Nederland (Hybride) en Duitsland (Bismarck): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Netherlands (Hybrid system) and Germany (Bismarck system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the NL–DE border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Nederland en Duitsland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit NL en DE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Netherlands and Germany: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between NL and DE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_NL_01", "country_or_scope": "NL", "scope_category": "Nationale Audit & Onderzoek (Nederland)", "publication": "Maastricht University (ITEM)", "publication_notranslate": true, "title": "Thuiswerken over de grens: de Benelux-landen op zoek naar een werkbaar kader voor fiscaliteit en sociale zekerheid (Cross-Border Telework: Benelux States Seeking a Workable Tax and Social Security Framework)", "date": "2023-11", "source_type": "Academic / Think Tank", "factual_note_en": "University research paper analysing how cross-border telework triggers asynchronous tax and social security shifts across the Netherlands, Belgium, and Germany.", "factual_note_nl": "Universitaire studie naar hoe grensoverschrijdend thuiswerken asynchrone verschuivingen veroorzaakt tussen belastingheffing en sociale zekerheid in de Benelux-grensstreek.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}, {"id": "EU27_NL_02", "country_or_scope": "NL", "scope_category": "Nationale Audit & Onderzoek (Nederland)", "publication": "Rijksoverheid (Ministerie van Financiën, Nederland)", "publication_notranslate": true, "title": "Nederland wijzigt belastingverdrag met Duitsland voor grenswerkers (Netherlands Amends Tax Treaty with Germany for Cross-Border Workers)", "date": "2025-04-15", "source_type": "National Authority", "factual_note_en": "Official government announcement introducing a 34-day annual home-working tax tolerance in the NL-DE treaty to reduce administrative salary-split burdens.", "factual_note_nl": "Officiële aankondiging van een fiscale tolerantie van 34 thuiswerkdagen in het NL–DE-belastingverdrag om gesplitste salarisaangiften te beperken.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "West-Nederland (Holland & Utrecht), Zuid-Nederland (Zeeland & Brabant), Oost-Nederland (Gelderland & Overijssel) en Noord-Nederland (Friesland, Groningen & Drenthe)", "regions_en": "West Netherlands (Holland & Utrecht), South Netherlands (Zeeland & Brabant), East Netherlands (Gelderland & Overijssel) and North Netherlands (Friesland, Groningen & Drenthe)", "history_origin_en": "Before the unitary Kingdom of the Netherlands began in 1815, the territory functioned as the Republic of the Seven United Provinces: Zeeland, Holland, Friesland, Gelderland, Utrecht, Overijssel and Groningen alongside Generality Lands such as Brabant and Limburg: each safeguarding provincial charters, water boards and dialects.", "local_rules_example_en": "Regional divergence persists directly in municipal law: under the Social Support Act (WMO), central government sets the national framework while each individual municipality (such as Hulst compared with an adjacent town) defines local eligibility criteria, household co-payments and regional mobility transport differently.", "regional_flags": [{"name": "Zeeland", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#0284c7\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#facc15\"/></svg>"}, {"name": "Friesland", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"4\" y=\"0\" fill=\"#0284c7\"/><rect width=\"18\" height=\"4\" y=\"4\" fill=\"#ffffff\"/><rect width=\"18\" height=\"4\" y=\"8\" fill=\"#0284c7\"/></svg>"}, {"name": "Limburg", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"4\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"4\" y=\"4\" fill=\"#0284c7\"/><rect width=\"18\" height=\"4\" y=\"8\" fill=\"#facc15\"/></svg>"}, {"name": "North Brabant", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#dc2626\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}]}, {"code": "PL", "country_nl": "Polen", "country_en": "Poland", "financing_family": "Bismarck", "pressure_group_nl": "Uitstroom/Brain drain", "pressure_group_en": "Outflow / Circular Mobility", "gain_cluster_nl": "Uitstroom & Circulaire mobiliteit", "gain_cluster_en": "Outflow & Circular Mobility", "collection_flow_nl": "Het socialezekerheidsinstituut ZUS int loongebonden premies voor pensioen, arbeidsongeschiktheid en ziekte, naast de zorgpremie voor NFZ.", "collection_flow_en": "Social Insurance Institution ZUS collects mandatory payroll contributions for pensions, disability, and sickness alongside NFZ health funding.", "payout_and_coverage_nl": "Uitkeringen en pensioenen volgen strikt de individuele premie-account bij ZUS; gedetacheerde werknemers werken met digitale A1-verklaringen.", "payout_and_coverage_en": "Massive volume of cross-border and posted workers across DE, NL, BE, and Scandinavia managed through ZUS.", "country_pain_and_fix_nl": "Pijnpunt: willekeurige betwisting van legitieme ZUS-A1-verklaringen in West-Europa en trage clearing bij terugkeer. Voorstel: objectieve A1 × DAC/CRS-kruisvalidatie en symmetrische pro-rata clearing.", "country_pain_and_fix_en": "Pain: hundreds of thousands of slow bilateral dossiers and A1 disputes on ZUS. Fix: one open ISO adapter on ZUS plus automated A1 x DAC/CRS validation.", "main_objection_en": "Protectionist obstacles against Polish workers or uncompensated administrative burdens on ZUS.", "concrete_safeguard_en": "Automated A1 x DAC/CRS verification clears legitimate firms quickly while annual pro-rata clearing ensures Western work states pay their share.", "eu_support_not_order_nl": "Open EU/ISO-koppeling en geautomatiseerde A1/ESSPASS-verificatie die rechtszekerheid biedt zonder harmonisatiedwang.", "eu_support_not_order_en": "Voluntary open standard and TSI support relieving ZUS caseloads.", "state_benefit_nl": "Polen ontlast ZUS van honderdduizenden trage grensdossiers met Duitsland en Nederland via één open vertaaladapter en snellere pro-rata verrekening.", "business_benefit_nl": "Poolse ondernemingen in bouw, logistiek, industrie en IT winnen rechtszekerheid doordat digitale A1-verklaringen automatisch en objectief worden gevalideerd.", "unemployment_impact_nl": "Miljoenen mobiele Poolse werknemers kunnen vrij bewegen tussen werklanden en terugkeren naar Polen zonder rechtenverlies, wat regionale werkloosheid verlaagt.", "disability_protection_nl": "Poolse burgers met een chronische aandoening ontvangen gegarandeerde pro-rata uitbetaling uit buitenlandse werklanden zonder ongedekte last voor ZUS.", "neighbours": ["DE", "CZ", "SK", "LT"], "neighbor_bridges": [{"neighbor_code": "DE", "neighbor_name_nl": "Duitsland", "neighbor_name_en": "Germany", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Het socialezekerheidsinstituut ZUS int loongebonden premies voor pensioen, arbeidsongeschiktheid en ziekte, naast de zorgpremie voor NFZ. Uitkeringen en pensioenen volgen strikt de individuele premie-account bij ZUS; gedetacheerde werknemers werken met digitale A1-verklaringen.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid). Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "friction_point_nl": "Hoewel zowel Polen als Duitsland binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen PL en DE frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Poland and Germany operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the PL–DE corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Polen en Duitsland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit PL en DE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Poland and Germany: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between PL and DE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "CZ", "neighbor_name_nl": "Tsjechië", "neighbor_name_en": "Czechia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Het socialezekerheidsinstituut ZUS int loongebonden premies voor pensioen, arbeidsongeschiktheid en ziekte, naast de zorgpremie voor NFZ. Uitkeringen en pensioenen volgen strikt de individuele premie-account bij ZUS; gedetacheerde werknemers werken met digitale A1-verklaringen.", "country_b_collection_and_coverage_nl": "Verplichte loonpremies worden afgedragen aan de socialezekerheidsadministratie ČSSZ en aan zelfstandige publieke zorgverzekeraars. Pensioen en ziekte-uitkering volgen premiejaren bij ČSSZ; medische zorg loopt via de gekozen zorgverzekeraar met nationale tarieven.", "friction_point_nl": "Hoewel zowel Polen als Tsjechië binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen PL en CZ frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Poland and Czechia operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the PL–CZ corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Polen en Tsjechië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit PL en CZ direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Poland and Czechia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between PL and CZ, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "SK", "neighbor_name_nl": "Slowakije", "neighbor_name_en": "Slovakia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Het socialezekerheidsinstituut ZUS int loongebonden premies voor pensioen, arbeidsongeschiktheid en ziekte, naast de zorgpremie voor NFZ. Uitkeringen en pensioenen volgen strikt de individuele premie-account bij ZUS; gedetacheerde werknemers werken met digitale A1-verklaringen.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers betalen verplichte loonpremies aan het nationale verzekeringsinstituut Sociálna poisťovňa en aan publieke/private zorgverzekeraars. Ziekte-, invaliditeits- en pensioenuitkeringen worden door Sociálna poisťovňa vastgesteld op basis van premiejaren en medische beoordeling.", "friction_point_nl": "Hoewel zowel Polen als Slowakije binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen PL en SK frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Poland and Slovakia operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the PL–SK corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Polen en Slowakije: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit PL en SK direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Poland and Slovakia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between PL and SK, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "LT", "neighbor_name_nl": "Litouwen", "neighbor_name_en": "Lithuania", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Het socialezekerheidsinstituut ZUS int loongebonden premies voor pensioen, arbeidsongeschiktheid en ziekte, naast de zorgpremie voor NFZ. Uitkeringen en pensioenen volgen strikt de individuele premie-account bij ZUS; gedetacheerde werknemers werken met digitale A1-verklaringen.", "country_b_collection_and_coverage_nl": "Het nationale socialezekerheidsfonds Sodra int loongebonden sociale verzekeringspremies voor pensioen, ziekte, ouderschap en zorg. Rechten en uitkeringen worden digitaal berekend op basis van geregistreerde Sodra-bijdragen en arbeidsperioden.", "friction_point_nl": "Hoewel zowel Polen als Litouwen binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen PL en LT frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Poland and Lithuania operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the PL–LT corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Polen en Litouwen: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit PL en LT direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Poland and Lithuania: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between PL and LT, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_PL_01", "country_or_scope": "PL", "scope_category": "Nationale Audit & Onderzoek (Polen)", "publication": "Notes from Poland", "publication_notranslate": true, "title": "Poland needs 2 million immigrants to counteract ageing of society, says state insurance fund", "date": "2023-07-12", "source_type": "Press", "factual_note_en": "National media report citing ZUS demographic projections showing why cross-border labour mobility and ZUS contributor integration are vital to pension solvency.", "factual_note_nl": "Pools mediaonderzoek op basis van ZUS-prognoses over het belang van mobiele premiebetalers en digitale aansluiting voor pensioenhoudbaarheid.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Mazovië (Warschau), Silezië, Klein-Polen (Krakau), Groot-Polen (Poznań), Pommeren en Neder-Silezië", "regions_en": "Mazovia (Warsaw), Silesia, Lesser Poland (Kraków), Greater Poland (Poznań), Pomerania and Lower Silesia", "history_origin_en": "Historically shaped by distinct historic regions: Greater Poland, Lesser Poland, Masovia, Silesia and Pomerania: Poland kept strong regional customs, mining guilds and provincial identities across shifting borders.", "local_rules_example_en": "Today Poland's 16 voivodeships (województwa) and municipal social assistance centres (MOPS/GOPS) apply varying regional disability support supplements, family voucher rules and eldercare allocations alongside national ZUS pensions.", "regional_flags": [{"name": "Greater Poland", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#dc2626\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#ffffff\"/></svg>"}, {"name": "Silesia", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#facc15\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#0284c7\"/></svg>"}, {"name": "Lesser Poland", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"4\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"4\" y=\"4\" fill=\"#facc15\"/><rect width=\"18\" height=\"4\" y=\"8\" fill=\"#dc2626\"/></svg>"}, {"name": "Pomerania", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#facc15\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#111827\"/></svg>"}]}, {"code": "PT", "country_nl": "Portugal", "country_en": "Portugal", "financing_family": "Hybrid", "pressure_group_nl": "Uitstroom/Brain drain", "pressure_group_en": "Outflow / Brain Drain", "gain_cluster_nl": "Groot & Gedecentraliseerd", "gain_cluster_en": "Large & Decentralised", "collection_flow_nl": "Werkgevers en werknemers dragen een uniforme sociale bijdrage (TSU) af aan Segurança Social, terwijl de nationale gezondheidsdienst SNS uit belastingen wordt gefinancierd.", "collection_flow_en": "Segurança Social collects payroll contributions for pensions and sickness while the national health service (SNS) is tax-funded.", "payout_and_coverage_nl": "Pensioenen en ziekte-uitkeringen volgen de TSU-loopbaan bij Segurança Social; medische zorg wordt publiek verleend via het SNS.", "payout_and_coverage_en": "High outbound mobility to ES, FR, and LU alongside growing inbound remote workers and international tech talent.", "country_pain_and_fix_nl": "Pijnpunt: langdurige bilaterale achterstanden bij het onderling verrekenen van zorg- en pensioenkosten met andere EU-landen. Voorstel: automatische jaarlijkse pro-rata clearing gekoppeld aan art. 84 Vo. 883/2004.", "country_pain_and_fix_en": "Pain: slow bilateral dossier settlement for mobile citizens and remote workers. Fix: TSI-supported ISO adapter on Segurança Social with pro-rata clearing.", "main_objection_en": "Expensive IT replacement on Segurança Social or unbacked coverage for mobile residents without local contributions.", "concrete_safeguard_en": "TSI co-funds one lightweight adapter; contribution-linked units ensure zero unbacked fiscal exposure.", "eu_support_not_order_nl": "Vrijwillige aansluiting op het clearing-protocol en TSI-ondersteuning voor het ISO-vertaalpunt bij Segurança Social.", "eu_support_not_order_en": "Voluntary TSI adapter support and open EU/ISO standard.", "state_benefit_nl": "Portugal koppelt Segurança Social via een door TSI ondersteunde adapter aan één Europese vertaalbrug en versnelt grensdossiers met Spanje, Frankrijk en Luxemburg.", "business_benefit_nl": "Portugese ondernemingen en groeiende internationale tech-hubs (Lissabon, Porto) verlagen administratieve drempels bij het inzetten van mobiele werknemers.", "unemployment_impact_nl": "Gekwalificeerde jongeren en grenswerkers bouwen veilig rechten op in de EU en keren makkelijker terug, wat arbeidsmarktkansen in Portugal versterkt.", "disability_protection_nl": "Mensen met een beperking behouden via WHO-ICF en de Europese Gehandicaptenkaart hun status en hulpmiddelen over grenzen heen met eerlijke pro-rata clearing.", "neighbours": ["ES", "FR", "LU"], "neighbor_bridges": [{"neighbor_code": "ES", "neighbor_name_nl": "Spanje", "neighbor_name_en": "Spain", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers dragen een uniforme sociale bijdrage (TSU) af aan Segurança Social, terwijl de nationale gezondheidsdienst SNS uit belastingen wordt gefinancierd. Pensioenen en ziekte-uitkeringen volgen de TSU-loopbaan bij Segurança Social; medische zorg wordt publiek verleend via het SNS.", "country_b_collection_and_coverage_nl": "Centrale loonpremies stromen naar Seguridad Social voor pensioen en uitkeringen, terwijl gezondheidszorg via algemene belastingen wordt gefinancierd voor 17 autonome regio's. Uitkeringen volgen bijdrageperioden bij Seguridad Social; medische zorg wordt geleverd door de 17 regionale gezondheidsdiensten (CC.AA.).", "friction_point_nl": "Hoewel zowel Portugal als Spanje binnen het Hybride-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen PT en ES frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Portugal and Spain operate within the Hybrid tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the PT–ES corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Portugal en Spanje: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit PT en ES direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Portugal and Spain: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between PT and ES, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "FR", "neighbor_name_nl": "Frankrijk", "neighbor_name_en": "France", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers dragen een uniforme sociale bijdrage (TSU) af aan Segurança Social, terwijl de nationale gezondheidsdienst SNS uit belastingen wordt gefinancierd. Pensioenen en ziekte-uitkeringen volgen de TSU-loopbaan bij Segurança Social; medische zorg wordt publiek verleend via het SNS.", "country_b_collection_and_coverage_nl": "URSSAF int loongebonden sociale premies en de CSG-heffing ten behoeve van de nationale omslagfondsen (CNAM voor zorg, CNAV voor pensioen). Uitkeringen en ziektevergoedingen volgen opgebouwde kwartalen en premiegrondslagen binnen het nationale omslagstelsel (répartition).", "friction_point_nl": "Stelselbotsing tussen Portugal (Hybride) en Frankrijk (Bismarck): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Portugal (Hybrid system) and France (Bismarck system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the PT–FR border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Portugal en Frankrijk: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit PT en FR direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Portugal and France: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between PT and FR, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "LU", "neighbor_name_nl": "Luxemburg", "neighbor_name_en": "Luxembourg", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers dragen een uniforme sociale bijdrage (TSU) af aan Segurança Social, terwijl de nationale gezondheidsdienst SNS uit belastingen wordt gefinancierd. Pensioenen en ziekte-uitkeringen volgen de TSU-loopbaan bij Segurança Social; medische zorg wordt publiek verleend via het SNS.", "country_b_collection_and_coverage_nl": "Het Centre commun de la sécurité sociale (CCSS) int centrale loonpremies van werkgevers, werknemers en overheid voor CNS (zorg/ziekte) en CNAP (pensioen). Uitkeringen en zorgrechten volgen rechtstreeks de bij CCSS verzekerde arbeidsperioden, ook voor de grote groep dagelijkse grensarbeiders uit FR, BE en DE.", "friction_point_nl": "Stelselbotsing tussen Portugal (Hybride) en Luxemburg (Bismarck): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Portugal (Hybrid system) and Luxembourg (Bismarck system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the PT–LU border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Portugal en Luxemburg: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit PT en LU direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Portugal and Luxembourg: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between PT and LU, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Continentaal Portugal (Norte, Centro, Lissabon, Alentejo, Algarve) plus autonome Azoren en Madeira", "regions_en": "Continental Portugal (Norte, Centro, Lisbon, Alentejo, Algarve) plus autonomous Azores and Madeira", "history_origin_en": "Originating in the medieval County of Portugal and expanding across historic northern and southern provinces: Minho, Beira, Alentejo and Algarve plus the Atlantic archipelagos of the Azores and Madeira: each region retained distinct maritime and rural traditions.", "local_rules_example_en": "Today the Autonomous Regions of the Azores and Madeira manage their own regional health services (SRS) and social security institutes independently from continental Portugal, applying tailored island cost-of-living and patient-travel allowances.", "regional_flags": [{"name": "Norte / Porto", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#15803d\"/></svg>"}, {"name": "Azores", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#0284c7\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#facc15\"/></svg>"}, {"name": "Madeira", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"6\" height=\"12\" x=\"0\" fill=\"#0284c7\"/><rect width=\"6\" height=\"12\" x=\"6\" fill=\"#facc15\"/><rect width=\"6\" height=\"12\" x=\"12\" fill=\"#0284c7\"/></svg>"}]}, {"code": "RO", "country_nl": "Roemenië", "country_en": "Romania", "financing_family": "Bismarck", "pressure_group_nl": "Uitstroom/Brain drain", "pressure_group_en": "Outflow / Circular Mobility", "gain_cluster_nl": "Uitstroom & Circulaire mobiliteit", "gain_cluster_en": "Outflow & Circular Mobility", "collection_flow_nl": "Verplichte loonbijdragen (CAS voor pensioen en CASS voor zorg) worden geïnd via de belastingdienst ANAF voor pensioenfonds CNPP en zorgfonds CNAS.", "collection_flow_en": "Mandatory wage contributions fund public pension house CNPP and national health insurance CNAS.", "payout_and_coverage_nl": "Zorgdekking en pensioenrechten volgen betaalde bijdrageperioden; miljoenen mobiele burgers bouwen rechten op in andere EU-lidstaten.", "payout_and_coverage_en": "Large diaspora working across Western and Southern Europe faces slow paper-heavy aggregation upon illness or retirement.", "country_pain_and_fix_nl": "Pijnpunt: zieke of arbeidsongeschikte terugkeerders belasten CNAS/CNPP zonder tijdige financiële dekking uit het buitenlandse werkland. Voorstel: elk elders gewerkt jaar levert een direct opeisbare clearing-vordering op.", "country_pain_and_fix_en": "Pain: long delays aggregating foreign work years on CNPP and limited IT budgets. Fix: TSI/ESF+-funded adapter and work-state pro-rata clearing.", "main_objection_en": "Costly domestic IT mandates or shifting Western European benefit liabilities onto Romanian funds.", "concrete_safeguard_en": "TSI/ESF+ funds the adapter on CNPP; 100% gross pro-rata clearing ensures foreign work states pay for their own years.", "eu_support_not_order_nl": "Vrijwillige TSI/ESF+-cofinanciering voor één lichte ISO-adapter boven CNAS en CNPP.", "eu_support_not_order_en": "Voluntary TSI/ESF+ co-funding and shared open EU/ISO data standard.", "state_benefit_nl": "Roemenië versnelt de samentelling van buitenlandse arbeidsjaren bij CNPP met TSI/ESF+-financiering en voorkomt dat nationale kassen buitenlandse uitval voorfinancieren.", "business_benefit_nl": "Roemeense bedrijven in IT, techniek en bouw krijgen snellere en transparantere afhandeling van A1-detacheringen en grensoverschrijdende personeelsinzet.", "unemployment_impact_nl": "Circulaire arbeidsmobiliteit wordt veiliger voor grote aantallen Roemeense vakmensen in West-Europa, wat duurzame werkgelegenheid en terugkeer bevordert.", "disability_protection_nl": "Werknemers met een handicap of beroepsziekte ontvangen zonder jarenlange vertraging hun opgebouwde buitenlandse pro-rata rechten via één nationaal loket.", "neighbours": ["HU", "BG"], "neighbor_bridges": [{"neighbor_code": "HU", "neighbor_name_nl": "Hongarije", "neighbor_name_en": "Hungary", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Verplichte loonbijdragen (CAS voor pensioen en CASS voor zorg) worden geïnd via de belastingdienst ANAF voor pensioenfonds CNPP en zorgfonds CNAS. Zorgdekking en pensioenrechten volgen betaalde bijdrageperioden; miljoenen mobiele burgers bouwen rechten op in andere EU-lidstaten.", "country_b_collection_and_coverage_nl": "De nationale belastingdienst (NAV) int uniforme sociale bijdragen van werkgevers en werknemers voor zorg, ziekte en pensioen. Dekking en uitkeringen volgen de geregistreerde premie- en arbeidsstatus binnen de centrale staatsfondsen.", "friction_point_nl": "Hoewel zowel Roemenië als Hongarije binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen RO en HU frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Romania and Hungary operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the RO–HU corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Roemenië en Hongarije: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit RO en HU direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Romania and Hungary: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between RO and HU, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "BG", "neighbor_name_nl": "Bulgarije", "neighbor_name_en": "Bulgaria", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Verplichte loonbijdragen (CAS voor pensioen en CASS voor zorg) worden geïnd via de belastingdienst ANAF voor pensioenfonds CNPP en zorgfonds CNAS. Zorgdekking en pensioenrechten volgen betaalde bijdrageperioden; miljoenen mobiele burgers bouwen rechten op in andere EU-lidstaten.", "country_b_collection_and_coverage_nl": "Verplichte loonbijdragen voor pensioen, ziekte en zorg worden geïnd door de belastingdienst (NRA) ten behoeve van het verzekeringsinstituut NOI en zorgfonds NHIF. Uitkeringen en pensioenen volgen de individuele bijdragehistorie bij NOI; grote loonverschillen met West-Europa vertragen grensoverschrijdende samentelling.", "friction_point_nl": "Hoewel zowel Roemenië als Bulgarije binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen RO en BG frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Romania and Bulgaria operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the RO–BG corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Roemenië en Bulgarije: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit RO en BG direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Romania and Bulgaria: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between RO and BG, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_RO_01", "country_or_scope": "RO", "scope_category": "Nationale Audit & Onderzoek (Roemenië)", "publication": "Casa Județeană de Pensii Botoșani / CNPP Network", "publication_notranslate": true, "title": "Certificatul de viață pentru beneficiarii nerezidenți stabiliți în străinătate: Legea nr. 360/2023 (Life Certificate Requirement for Non-Resident Pensioners Living Abroad)", "date": "2024-09", "source_type": "National Authority", "factual_note_en": "Official Romanian pension notice enforcing biannual March/September life-certificate filings abroad, with automatic payment suspension upon missed deadlines.", "factual_note_nl": "Officiële Roemeense mededeling over halfjaarlijkse levensbewijzen in maart en september met automatische betalingstop bij overschrijding.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Boekarest-Ilfov, Transsylvanië (Noordwest & Centrum), Moldavië (Noordoost) en Walachije/Oltenië", "regions_en": "Bucharest-Ilfov, Transylvania (North-West & Centre), Moldavia (North-East) and Wallachia/Oltenia", "history_origin_en": "Modern Romania united distinct historical principalities and provinces: Wallachia, Moldavia, Transylvania, Banat and Dobruja: each bearing distinct architectural, agrarian and multilingual municipal traditions.", "local_rules_example_en": "Alongside national contribution pensions, county councils (județe) and city halls in Bucharest, Cluj and Timișoara decide municipal disability care allowances, local transport passes and social heating assistance separately.", "regional_flags": [{"name": "Transylvania", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"4\" y=\"0\" fill=\"#0284c7\"/><rect width=\"18\" height=\"4\" y=\"4\" fill=\"#dc2626\"/><rect width=\"18\" height=\"4\" y=\"8\" fill=\"#facc15\"/></svg>"}, {"name": "Moldavia", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#dc2626\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#0284c7\"/></svg>"}, {"name": "Wallachia", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#0284c7\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#facc15\"/></svg>"}]}, {"code": "SE", "country_nl": "Zweden", "country_en": "Sweden", "financing_family": "Beveridge", "pressure_group_nl": "Eigen zeggenschap / CAO", "pressure_group_en": "National autonomy / Collective Agreements", "gain_cluster_nl": "Krappe arbeidsmarkt", "gain_cluster_en": "Tight Labour Market", "collection_flow_nl": "Algemene regionale belastingen financieren de gezondheidszorg; werkgevers betalen algemene sociale heffingen (arbetsgivaravgifter) aan Skatteverket voor Försäkringskassan en pensioenen.", "collection_flow_en": "General taxation and employer payroll fees fund Försäkringskassan alongside autonomous collective bargaining agreements (kollektivavtal).", "payout_and_coverage_nl": "Basisrechten koppelen aan verblijf en werk in Zweden, aangevuld met collectieve cao-regelingen (kollektivavtal) beheerd door sociale partners.", "payout_and_coverage_en": "Strong social-partner autonomy and Nordic Convention mobility across Denmark and Finland.", "country_pain_and_fix_nl": "Pijnpunt: sterke bescherming van het Zweedse cao-model tegen EU-harmonisatie. Voorstel: zuivere coördinatie onder art. 48 VWEU (0 ingreep in cao's) met pro-rata verrekening van Zweedse bijdragen.", "country_pain_and_fix_en": "Pain: shielding Swedish collective agreements from EU harmonisation. Fix: strict Article 48 TFEU coordination limited to cross-border units, zero intrusion in kollektivavtal.", "main_objection_en": "Any EU legislation interfering with Swedish collective bargaining or opening tax-funded welfare without verified contributions.", "concrete_safeguard_en": "Parallel track operates strictly on verified cross-border contributions under Article 48 TFEU with 100% protection of kollektivavtal.", "eu_support_not_order_nl": "Vrijwillige ISO-vertaaltabel en ESSPASS-vlag naast de Noordse Conventie zonder enige aantasting van het cao-stelsel.", "eu_support_not_order_en": "Voluntary coordination compatible with the Nordic Convention and Swedish social-partner autonomy.", "state_benefit_nl": "Zweden beschermt zijn cao-model (kollektivavtal) en Försäkringskassan volledig door de parallelle baan strikt te beperken tot grensoverschrijdende eenheden en verifieerbare bijdragen.", "business_benefit_nl": "Zweedse werkgevers in Skåne (Öresund), industrie en groene technologie verlagen HR-drempels bij het aantrekken van grensarbeiders en internationale experts.", "unemployment_impact_nl": "Grensoverschrijdende mobiliteit rond Denemarken en Finland verloopt zonder uitkeringsgaten, waardoor openstaande vacatures sneller worden gevuld.", "disability_protection_nl": "Personen met een handicap behouden respectvolle erkenning en pro-rata rechten over grenzen heen zonder ingreep in de Zweedse cao-autonomie.", "neighbours": ["DK", "FI", "DE"], "neighbor_bridges": [{"neighbor_code": "DK", "neighbor_name_nl": "Denemarken", "neighbor_name_en": "Denmark", "neighbor_financing_family": "Beveridge", "country_a_collection_and_coverage_nl": "Algemene regionale belastingen financieren de gezondheidszorg; werkgevers betalen algemene sociale heffingen (arbetsgivaravgifter) aan Skatteverket voor Försäkringskassan en pensioenen. Basisrechten koppelen aan verblijf en werk in Zweden, aangevuld met collectieve cao-regelingen (kollektivavtal) beheerd door sociale partners.", "country_b_collection_and_coverage_nl": "Zorg en basisvoorzieningen worden grotendeels uit algemene inkomstenbelastingen gefinancierd; werkloosheidsverzekering verloopt via vrijwillige A-kassen. Zorg en basisdekking koppelen aan legaal verblijf en belastingbinding, aangevuld met arbeidsmarktgerelateerde uitkeringen onder het flexicurity-model.", "friction_point_nl": "Hoewel zowel Zweden als Denemarken binnen het Beveridge-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen SE en DK frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Sweden and Denmark operate within the Beveridge tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the SE–DK corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Zweden en Denemarken: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit SE en DK direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Sweden and Denmark: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between SE and DK, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "FI", "neighbor_name_nl": "Finland", "neighbor_name_en": "Finland", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "Algemene regionale belastingen financieren de gezondheidszorg; werkgevers betalen algemene sociale heffingen (arbetsgivaravgifter) aan Skatteverket voor Försäkringskassan en pensioenen. Basisrechten koppelen aan verblijf en werk in Zweden, aangevuld met collectieve cao-regelingen (kollektivavtal) beheerd door sociale partners.", "country_b_collection_and_coverage_nl": "Woonplaatsgebonden basisvoorzieningen (Kela) worden uit belastingen en heffingen betaald; arbeidspensioenen (ETK) uit verplichte werkgevers- en werknemerspremies. Kela waarborgt basisdekking op basis van legaal verblijf, terwijl ETK-rechten en loonvervangende uitkeringen rechtstreeks aansluiten op gewerkte tijdvakken.", "friction_point_nl": "Stelselbotsing tussen Zweden (Beveridge) en Finland (Hybride): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Sweden (Beveridge system) and Finland (Hybrid system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the SE–FI border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Zweden en Finland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit SE en FI direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Sweden and Finland: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between SE and FI, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "DE", "neighbor_name_nl": "Duitsland", "neighbor_name_en": "Germany", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Algemene regionale belastingen financieren de gezondheidszorg; werkgevers betalen algemene sociale heffingen (arbetsgivaravgifter) aan Skatteverket voor Försäkringskassan en pensioenen. Basisrechten koppelen aan verblijf en werk in Zweden, aangevuld met collectieve cao-regelingen (kollektivavtal) beheerd door sociale partners.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers betalen paritaire loonpremies aan zelfbesturende kassen (GKV voor zorg, DRV voor pensioen en BA voor werkloosheid). Uitkeringen rusten strikt op het Äquivalenzprinzip: recht en hoogte volgen rechtstreeks de vooraf betaalde verzekeringsbijdragen.", "friction_point_nl": "Stelselbotsing tussen Zweden (Beveridge) en Duitsland (Bismarck): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Sweden (Beveridge system) and Germany (Bismarck system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the SE–DE border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Zweden en Duitsland: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit SE en DE direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Sweden and Germany: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between SE and DE, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_SE_01", "country_or_scope": "SE", "scope_category": "Nationale Audit & Onderzoek (Zweden)", "publication": "Riksrevisionen (Swedish National Audit Office)", "publication_notranslate": true, "title": "Socialförsäkringsskyddet vid internationell rörlighet – Försäkringskassans och Pensionsmyndighetens kontroller, RiR 2025 (Social Insurance Protection in International Mobility: Agency Control Deficits)", "date": "2025-05-22", "source_type": "Audit Office", "factual_note_en": "Supreme audit report concluding that weak cross-border data exchange leaves Swedish social insurance and pension agencies unable to verify foreign income reliably.", "factual_note_nl": "Zweeds rekenkamerrapport dat vaststelt dat zwakke grensoverschrijdende gegevensuitwisseling controle op buitenlandse inkomsten vrijwel onmogelijk maakt.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Oost-Zweden (Stockholm), Zuid-Zweden (Skåne/Göteborg) en Noord-Zweden (Norrland)", "regions_en": "East Sweden (Stockholm), South Sweden (Skåne/Gothenburg) and North Sweden (Norrland)", "history_origin_en": "Before the centralised modern state, Sweden's historic provinces (landskap): including Svealand, Skåne, Småland, Dalarna and Norrland: built strong parish assemblies and northern forest and maritime traditions.", "local_rules_example_en": "Today Sweden's 21 self-governing regions levy regional taxes for hospitals while its 290 municipalities set local rules for eldercare, home assistance and social support (försörjningsstöd).", "regional_flags": [{"name": "Skåne", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#dc2626\"/><rect width=\"2.5\" height=\"12\" x=\"5\" fill=\"#facc15\"/><rect width=\"18\" height=\"2.5\" y=\"4.75\" fill=\"#facc15\"/></svg>"}, {"name": "Stockholm / Svealand", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#0284c7\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#facc15\"/></svg>"}, {"name": "Norrland", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#0284c7\"/></svg>"}]}, {"code": "SI", "country_nl": "Slovenië", "country_en": "Slovenia", "financing_family": "Bismarck", "pressure_group_nl": "Klein/Eilandstaat", "pressure_group_en": "Small / Island State", "gain_cluster_nl": "Klein & Digitale-nomade-hub", "gain_cluster_en": "Small & Digital Nomad Hub", "collection_flow_nl": "Verplichte loonpremies van werkgevers en werknemers stromen naar ZZZS (zorg en ziekte) en ZPIZ (pensioen en invaliditeit).", "collection_flow_en": "Mandatory wage contributions fund pension institute ZPIZ and health insurance institute ZZZS.", "payout_and_coverage_nl": "Zorg, ziekte-uitkering en pensioen volgen opgebouwde verzekeringstijdvakken bij ZZZS en ZPIZ, met hoge dagelijkse grensarbeid naar AT en IT.", "payout_and_coverage_en": "Intensive daily commuting across four borders (AT, IT, HR, HU) handled by a compact national administration.", "country_pain_and_fix_nl": "Pijnpunt: kleinere Sloveense instellingen wachten vaak lang op handmatige reacties uit grotere buurlanden. Voorstel: afdwingbare 60/90-dagen escalatietrigger (Vester C-134/18) op één open ISO-standaard.", "country_pain_and_fix_en": "Pain: high four-border commuting volume strains a compact bureaucracy. Fix: one TSI-funded ISO adapter on ZPIZ and ZZZS.", "main_objection_en": "Heavy administrative overhead or complex bilateral rules across four neighbouring states.", "concrete_safeguard_en": "One lightweight TSI-supported ISO adapter replaces fragmented bilateral friction across AT, IT, HR, and HU.", "eu_support_not_order_nl": "Open EU/ISO-vertaalstandaard en TSI-steun voor snelle digitale aansluiting van ZZZS en ZPIZ op ESSPASS 2030.", "eu_support_not_order_en": "Voluntary TSI adapter support and open EU/ISO standard.", "state_benefit_nl": "Slovenië vereenvoudigt de afhandeling van intensieve dagelijkse grensarbeid langs vier grenzen (AT, IT, HR, HU) met één lichte TSI-adapter op ZPIZ en ZZZS.", "business_benefit_nl": "Sloveense bedrijven en toeleveranciers besparen aanzienlijke administratieve tijd op grensoverschrijdende verzuim-, zorg- en A1-dossiers.", "unemployment_impact_nl": "Werknemers in grensregio's nemen makkelijker werk aan over de grens of keren terug naar Sloveense bedrijven zonder verlies van opgebouwde sociale rechten.", "disability_protection_nl": "Mensen met een beperking behouden via WHO-ICF en ESSPASS doorlopende erkenning, terwijl het werkland via jaarlijkse clearing exact zijn deel vergoedt.", "neighbours": ["IT", "AT", "HU", "HR"], "neighbor_bridges": [{"neighbor_code": "IT", "neighbor_name_nl": "Italië", "neighbor_name_en": "Italy", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "Verplichte loonpremies van werkgevers en werknemers stromen naar ZZZS (zorg en ziekte) en ZPIZ (pensioen en invaliditeit). Zorg, ziekte-uitkering en pensioen volgen opgebouwde verzekeringstijdvakken bij ZZZS en ZPIZ, met hoge dagelijkse grensarbeid naar AT en IT.", "country_b_collection_and_coverage_nl": "INPS int loongebonden premies voor pensioen en inkomensvervangende uitkeringen, terwijl de nationale gezondheidsdienst SSN (20 regio's) grotendeels uit belastingen wordt betaald. Uitkeringen volgen de opgebouwde bijdragepositie bij INPS; medische zorg en keuringen lopen via regionale ASL-diensten en INPS-artsen.", "friction_point_nl": "Stelselbotsing tussen Slovenië (Bismarck) en Italië (Hybride): premie-opbouw op basis van loon botst op woonplaats- of belastinggekoppelde dekking, waardoor grensarbeiders zonder vertaalbrug bij ziekte of verhuizing tussen beide stelsels vallen.", "friction_point_en": "Systemic interface friction between Slovenia (Bismarck system) and Italy (Hybrid system): contribution-linked entitlements collide with residence- or tax-based coverage rules across the SI–IT border.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Slovenië en Italië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit SI en IT direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Slovenia and Italy: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between SI and IT, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "AT", "neighbor_name_nl": "Oostenrijk", "neighbor_name_en": "Austria", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Verplichte loonpremies van werkgevers en werknemers stromen naar ZZZS (zorg en ziekte) en ZPIZ (pensioen en invaliditeit). Zorg, ziekte-uitkering en pensioen volgen opgebouwde verzekeringstijdvakken bij ZZZS en ZPIZ, met hoge dagelijkse grensarbeid naar AT en IT.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers dragen verplichte loongebonden sociale premies af via de Oostenrijkse socialezekerheidsfondsen (ÖGK, PVA en AMS). Zorg, ziekte en pensioen volgen opgebouwde premiejaren en verzekeringsstatus; aanvullende bijstand valt apart onder de deelstaten (Bundesländer).", "friction_point_nl": "Hoewel zowel Slovenië als Oostenrijk binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen SI en AT frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Slovenia and Austria operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the SI–AT corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Slovenië en Oostenrijk: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit SI en AT direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Slovenia and Austria: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between SI and AT, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "HU", "neighbor_name_nl": "Hongarije", "neighbor_name_en": "Hungary", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Verplichte loonpremies van werkgevers en werknemers stromen naar ZZZS (zorg en ziekte) en ZPIZ (pensioen en invaliditeit). Zorg, ziekte-uitkering en pensioen volgen opgebouwde verzekeringstijdvakken bij ZZZS en ZPIZ, met hoge dagelijkse grensarbeid naar AT en IT.", "country_b_collection_and_coverage_nl": "De nationale belastingdienst (NAV) int uniforme sociale bijdragen van werkgevers en werknemers voor zorg, ziekte en pensioen. Dekking en uitkeringen volgen de geregistreerde premie- en arbeidsstatus binnen de centrale staatsfondsen.", "friction_point_nl": "Hoewel zowel Slovenië als Hongarije binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen SI en HU frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Slovenia and Hungary operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the SI–HU corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Slovenië en Hongarije: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit SI en HU direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Slovenia and Hungary: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between SI and HU, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "HR", "neighbor_name_nl": "Kroatië", "neighbor_name_en": "Croatia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Verplichte loonpremies van werkgevers en werknemers stromen naar ZZZS (zorg en ziekte) en ZPIZ (pensioen en invaliditeit). Zorg, ziekte-uitkering en pensioen volgen opgebouwde verzekeringstijdvakken bij ZZZS en ZPIZ, met hoge dagelijkse grensarbeid naar AT en IT.", "country_b_collection_and_coverage_nl": "Verplichte loonbijdragen worden via de salarisadministratie geïnd voor het pensioenfonds HZMO en het nationale zorgfonds HZZO. Pensioen, ziekte en zorg hangen direct samen met afgedragen bijdrageperioden bij HZMO en HZZO.", "friction_point_nl": "Hoewel zowel Slovenië als Kroatië binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen SI en HR frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Slovenia and Croatia operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the SI–HR corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Slovenië en Kroatië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit SI en HR direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Slovenia and Croatia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between SI and HR, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_SI_01", "country_or_scope": "SI", "scope_category": "Nationale Audit & Onderzoek (Slovenië)", "publication": "European Commission Futurium (Border Focal Point Network)", "publication_notranslate": true, "title": "Cross-borders workers in Austria", "date": "2024-05", "source_type": "EU Institution", "factual_note_en": "EU border network case note documenting tens of thousands of Slovenian frontier workers commuting to Austria and navigating dual-tax-residency prepayments.", "factual_note_nl": "Europese grenspraktijknotitie over tienduizenden Sloveense pendelaars in Oostenrijk die kampen met dubbele voorlopige belastingafdrachten.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Oost-Slovenië (Maribor) en West-Slovenië (Ljubljana, Adriatische kust)", "regions_en": "Eastern Slovenia (Maribor) and Western Slovenia (Ljubljana, Adriatic coast)", "history_origin_en": "Spanning historic Carniola, Styria, Carinthia and the Adriatic Littoral before 1991, Slovenia grew out of Alpine valleys and Mediterranean port communes sharing distinct local speech and customs.", "local_rules_example_en": "While national social insurance is unified, municipal centres for social work in Ljubljana, Maribor and coastal Koper manage local long-term care waiting lists, housing subsidies and kindergarten fee reductions differently.", "regional_flags": [{"name": "Carniola / Ljubljana", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"4\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"4\" y=\"4\" fill=\"#0284c7\"/><rect width=\"18\" height=\"4\" y=\"8\" fill=\"#dc2626\"/></svg>"}, {"name": "Styria / Maribor", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#15803d\"/></svg>"}, {"name": "Littoral / Koper", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#0284c7\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}]}, {"code": "SK", "country_nl": "Slowakije", "country_en": "Slovakia", "financing_family": "Bismarck", "pressure_group_nl": "Uitstroom/Brain drain", "pressure_group_en": "Outflow / Circular Mobility", "gain_cluster_nl": "Uitstroom & Circulaire mobiliteit", "gain_cluster_en": "Outflow & Circular Mobility", "collection_flow_nl": "Werkgevers en werknemers betalen verplichte loonpremies aan het nationale verzekeringsinstituut Sociálna poisťovňa en aan publieke/private zorgverzekeraars.", "collection_flow_en": "Social Insurance Agency (Sociálna poisťovňa) collects mandatory payroll contributions alongside statutory health insurers.", "payout_and_coverage_nl": "Ziekte-, invaliditeits- en pensioenuitkeringen worden door Sociálna poisťovňa vastgesteld op basis van premiejaren en medische beoordeling.", "payout_and_coverage_en": "High cross-border commuting toward Austria, Czechia, Poland, and Hungary managed under contribution-linked rules.", "country_pain_and_fix_nl": "Pijnpunt: dubbele medische herkeuringen en trage dossieroverdracht voor de grote groep grensarbeiders in CZ, AT en DE. Voorstel: uniforme WHO-ICF-codering schrapt dubbele keuringen én doktershoppen.", "country_pain_and_fix_en": "Pain: complex multi-border dossiers and slow interstate settlement on Sociálna poisťovňa. Fix: TSI-supported open ISO adapter plus annual pro-rata clearing.", "main_objection_en": "Expensive IT restructuring or forcing Slovak funds to pre-finance foreign benefit levels.", "concrete_safeguard_en": "TSI/ESF+ funds the adapter; annual gross pro-rata clearing guarantees each work state pays strictly for its own years.", "eu_support_not_order_nl": "Vrijwillige TSI-financiering voor één licht vertaalpunt op Sociálna poisťovňa en gezamenlijke WHO-ICF-vertaaltabel.", "eu_support_not_order_en": "Voluntary TSI/ESF+ co-funding and shared open EU/ISO standard.", "state_benefit_nl": "Slowakije ontlast Sociálna poisťovňa van complexe grensdossiers met Oostenrijk, Tsjechië, Polen en Hongarije dankzij één open EU/ISO-vertaalbrug met TSI-steun.", "business_benefit_nl": "Slowaakse bedrijven in de automobiel-, maak- en dienstensector profiteren van kortere doorlooptijden bij grensarbeid en detachering.", "unemployment_impact_nl": "Door het wegnemen van de sociale inkomensval aan de grens dalen langdurige werkloosheidsverschillen tussen grensregio's en vullen werknemers sneller regionale vacatures.", "disability_protection_nl": "Slowaakse grensarbeiders met een chronische aandoening behouden volledige pro-rata bescherming uit hun werkland zonder eenzijdige belasting van Slowaakse kassen.", "neighbours": ["CZ", "PL", "HU", "AT"], "neighbor_bridges": [{"neighbor_code": "CZ", "neighbor_name_nl": "Tsjechië", "neighbor_name_en": "Czechia", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers betalen verplichte loonpremies aan het nationale verzekeringsinstituut Sociálna poisťovňa en aan publieke/private zorgverzekeraars. Ziekte-, invaliditeits- en pensioenuitkeringen worden door Sociálna poisťovňa vastgesteld op basis van premiejaren en medische beoordeling.", "country_b_collection_and_coverage_nl": "Verplichte loonpremies worden afgedragen aan de socialezekerheidsadministratie ČSSZ en aan zelfstandige publieke zorgverzekeraars. Pensioen en ziekte-uitkering volgen premiejaren bij ČSSZ; medische zorg loopt via de gekozen zorgverzekeraar met nationale tarieven.", "friction_point_nl": "Hoewel zowel Slowakije als Tsjechië binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen SK en CZ frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Slovakia and Czechia operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the SK–CZ corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Slowakije en Tsjechië: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit SK en CZ direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Slovakia and Czechia: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between SK and CZ, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "PL", "neighbor_name_nl": "Polen", "neighbor_name_en": "Poland", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers betalen verplichte loonpremies aan het nationale verzekeringsinstituut Sociálna poisťovňa en aan publieke/private zorgverzekeraars. Ziekte-, invaliditeits- en pensioenuitkeringen worden door Sociálna poisťovňa vastgesteld op basis van premiejaren en medische beoordeling.", "country_b_collection_and_coverage_nl": "Het socialezekerheidsinstituut ZUS int loongebonden premies voor pensioen, arbeidsongeschiktheid en ziekte, naast de zorgpremie voor NFZ. Uitkeringen en pensioenen volgen strikt de individuele premie-account bij ZUS; gedetacheerde werknemers werken met digitale A1-verklaringen.", "friction_point_nl": "Hoewel zowel Slowakije als Polen binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen SK en PL frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Slovakia and Poland operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the SK–PL corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Slowakije en Polen: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit SK en PL direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Slovakia and Poland: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between SK and PL, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "HU", "neighbor_name_nl": "Hongarije", "neighbor_name_en": "Hungary", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers betalen verplichte loonpremies aan het nationale verzekeringsinstituut Sociálna poisťovňa en aan publieke/private zorgverzekeraars. Ziekte-, invaliditeits- en pensioenuitkeringen worden door Sociálna poisťovňa vastgesteld op basis van premiejaren en medische beoordeling.", "country_b_collection_and_coverage_nl": "De nationale belastingdienst (NAV) int uniforme sociale bijdragen van werkgevers en werknemers voor zorg, ziekte en pensioen. Dekking en uitkeringen volgen de geregistreerde premie- en arbeidsstatus binnen de centrale staatsfondsen.", "friction_point_nl": "Hoewel zowel Slowakije als Hongarije binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen SK en HU frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Slovakia and Hungary operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the SK–HU corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Slowakije en Hongarije: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit SK en HU direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Slovakia and Hungary: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between SK and HU, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}, {"neighbor_code": "AT", "neighbor_name_nl": "Oostenrijk", "neighbor_name_en": "Austria", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Werkgevers en werknemers betalen verplichte loonpremies aan het nationale verzekeringsinstituut Sociálna poisťovňa en aan publieke/private zorgverzekeraars. Ziekte-, invaliditeits- en pensioenuitkeringen worden door Sociálna poisťovňa vastgesteld op basis van premiejaren en medische beoordeling.", "country_b_collection_and_coverage_nl": "Werkgevers en werknemers dragen verplichte loongebonden sociale premies af via de Oostenrijkse socialezekerheidsfondsen (ÖGK, PVA en AMS). Zorg, ziekte en pensioen volgen opgebouwde premiejaren en verzekeringsstatus; aanvullende bijstand valt apart onder de deelstaten (Bundesländer).", "friction_point_nl": "Hoewel zowel Slowakije als Oostenrijk binnen het Bismarck-stelsel werken, hanteren hun nationale fondsen verschillende premiegrondslagen, keuringsdrempels en EESSI-verwerkingstermijnen. Daardoor ontstaat bij grensarbeid tussen SK en AT frictie over wie tijdens wisseling van werk- of woonplaats het tijdelijke uitkerings- en zorggat dekt.", "friction_point_en": "Although both Slovakia and Austria operate within the Bismarck tradition, divergent contribution bases, medical threshold rules, and EESSI processing queues create coverage gaps along the SK–AT corridor.", "eu_nomad_solution_center_nl": "EU-Nomade Voorstel tussen Slowakije en Oostenrijk: beide landen behouden 100% hun eigen nationale wetten, talen en tradities. Een 5-velden ISO-koppeling vertaalt opgebouwde rechten uit SK en AT direct naar elkaar, met een automatisch 60/90-dagen voorschotslot tegen nul-inkomen en één jaarlijkse netto-verrekening tussen beide staten.", "eu_nomad_solution_center_en": "EU-Nomad Bridge between Slovakia and Austria: both states retain 100% of their domestic laws, languages and traditions. A 5-field ISO protocol translates accrued units between SK and AT, backed by an automatic 60/90-day provisional advance and annual interstate clearing."}], "local_corroboration": [{"id": "EU27_SK_01", "country_or_scope": "SK", "scope_category": "Nationale Audit & Onderzoek (Slowakije)", "publication": "TASR / Teraz.sk (reporting NKÚ Supreme Audit Office findings)", "publication_notranslate": true, "title": "NKÚ: Sociálna poisťovňa má pri dôchodkoch vysoký podiel manuálnej práce (Supreme Audit Office: Slovak Social Insurer Relies Heavily on Manual Pension Processing)", "date": "2026-10-02", "source_type": "Press", "factual_note_en": "Audit findings reported by Slovak media showing 77% manual steps and legacy COBOL constraints in pension claims, compounding delays on Austria-Slovakia cross-border files.", "factual_note_nl": "Slowaakse mediaverslaggeving over verouderde pensioen-IT waarbij 77% handmatige stappen grensdossiers met Oostenrijk extra vertragen.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"], "povs": ["Nationale overheden", "Europa"]}], "roles": ["Politicus", "Jurist", "Academicus", "Journalist", "Gewone lezer"], "povs": ["Nationale overheden", "Europa", "Het gezin"], "regions_nl": "Bratislava, West-, Midden- en Oost-Slowakije (Košice)", "regions_en": "Bratislava Region, Western, Central and Eastern Slovakia (Košice)", "history_origin_en": "Historic mining towns in Central Slovakia, the Danube crossroads of Bratislava and the eastern Spiš and Šariš regions developed distinct craft guilds and mountain traditions across centuries.", "local_rules_example_en": "Slovakia's eight self-governing regions (samosprávne kraje) and local municipalities oversee regional nursing homes, regional transport reductions and supplementary disability support independently of central pension offices.", "regional_flags": [{"name": "Bratislava", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#dc2626\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}, {"name": "Košice", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#0284c7\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#facc15\"/></svg>"}, {"name": "Spiš / Tatras", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#0284c7\"/></svg>"}]}], "corroborations": [{"id": "EU_02_REG883_LEGISLATIVE_TRAIN", "scope": "EU", "category": "Europese Wetgeving & Eigen Zeggenschap", "publication": "European Parliament (Legislative Train Schedule)", "title": "Revision of Regulation on social security coordination (Labour Mobility Package)", "date": "2026-06", "source_type": "EU Institution", "note_nl": "Toont aan dat de herziening van Verordening (EG) nr. 883/2004 jarenlang vastliep omdat lidstaten sterk vasthouden aan nationale zeggenschap over uitkeringen en exportregels.", "note_en": "Confirms that revising Regulation (EC) No 883/2004 took years of deadlock because member states strongly protect national control over welfare rules and benefit export.", "roles": ["Politicus", "Jurist", "Academicus"]}, {"id": "EU_14_ILO_EU_COORDINATION", "scope": "EU", "category": "Europese Wetgeving & Eigen Zeggenschap", "publication": "International Labour Organization (ILO)", "title": "Coordination of Social Security Systems in the European Union: An Explanatory Report on EC Regulation No 883/2004", "date": "2010-12-10", "source_type": "International Organization", "note_nl": "Bevestigt dat het EU-socialezekerheidsrecht uiteenlopende nationale stelsels coördineert via aanwijsregels in plaats van nationale structuren te harmoniseren.", "note_en": "Confirms that EU social security law coordinates distinct national welfare systems through conflict-of-law rules rather than harmonising domestic identity or benefit structures.", "roles": ["Politicus", "Jurist", "Academicus"]}, {"id": "EU_01_EESSI_DGEMPL", "scope": "EU", "category": "Uitvoeringskloof & EESSI-frictie", "publication": "European Commission (DG Employment, Social Affairs and Inclusion)", "title": "Electronic Exchange of Social Security Information (EESSI)", "date": "2024-08-23", "source_type": "EU Institution", "note_nl": "Beschrijft hoe 32 landen werken met het decentrale EESSI-netwerk, terwijl ongelijke nationale invoering nog altijd tot grensoverschrijdende vertragingen leidt.", "note_en": "Confirms that 32 countries rely on the decentralised EESSI network to exchange social security data electronically, yet uneven national implementation still causes cross-border delays.", "roles": ["Journalist", "Jurist", "Academicus"]}, {"id": "EU_03_SOLVIT_SCOREBOARD", "scope": "EU", "category": "Uitvoeringskloof & EESSI-frictie", "publication": "European Commission (Single Market and Competitiveness Scoreboard)", "title": "SOLVIT: Single Market Problem-Solving Network Performance and Caseload", "date": "2025-07", "source_type": "EU Institution", "note_nl": "Signaleert stijgende aantallen klachten in de interne markt, waarbij socialezekerheidsrechten en rechtserkenning blijvende knelpunten vormen.", "note_en": "Confirms rising cross-border complaint volumes across the Single Market, with social security entitlements and recognition of rights remaining recurring administrative bottlenecks.", "roles": ["Journalist", "Jurist", "Academicus"]}, {"id": "EU_06_DAC2_TAX_TRANSPARENCY", "scope": "EU", "category": "Uitvoeringskloof & EESSI-frictie", "publication": "European Commission (DG Taxation and Customs Union)", "title": "DAC2: Automatic Exchange of Financial Account Information (Directive 2014/107/EU)", "date": "2024-12-17", "source_type": "EU Institution", "note_nl": "Laat zien dat belastingdiensten jaarlijks automatisch financiële rekeninggegevens uitwisselen onder DAC2 en OESO-CRS, in scherp contrast met tragere uitkeringscoördinatie.", "note_en": "Confirms that tax authorities exchange cross-border financial account data automatically each year under DAC2 and OECD CRS, contrasting with slower manual benefit coordination.", "roles": ["Journalist", "Jurist", "Academicus"]}, {"id": "EU_07_ECA_HEALTHCARE_2019", "scope": "EU", "category": "Uitvoeringskloof & EESSI-frictie", "publication": "European Court of Auditors (ECA)", "title": "Special Report No 07/2019: EU actions for cross-border healthcare: significant ambitions but improved management required", "date": "2019-06-04", "source_type": "Audit Office", "note_nl": "Concludeert dat overlappende EU-regels, voorschietverplichtingen en vertraagde eHealth-koppelingen de feitelijke toegang tot grensoverschrijdende zorg beperken.", "note_en": "Confirms that overlapping EU legal tracks, upfront patient payment rules, and delayed eHealth links restrict practical cross-border healthcare access for citizens.", "roles": ["Journalist", "Jurist", "Academicus"]}, {"id": "EU_11_COMPETITIVENESS_2024", "scope": "EU", "category": "Interne Markt & Arbeidsmobiliteit", "publication": "European Commission (DG GROW)", "title": "The future of European competitiveness", "date": "2024-09-09", "source_type": "EU Institution", "note_nl": "Stelt vast dat versnipperde regelgeving en administratieve grensdrempels de Europese arbeidsmobiliteit en het concurrentievermogen afremmen.", "note_en": "Confirms that internal regulatory fragmentation and administrative barriers across borders hold back European labour mobility and Single Market competitiveness.", "roles": ["Politicus", "Academicus", "Journalist"]}, {"id": "EU_12_SINGLE_MARKET_2024", "scope": "EU", "category": "Interne Markt & Arbeidsmobiliteit", "publication": "Institut Jacques Delors", "title": "Much more than a Market: Speed, Security, Solidarity: Empowering the Single Market", "date": "2024-04-18", "source_type": "Academic / Think Tank", "note_nl": "Documenteert hoe hardnekkige administratieve en juridische wrijving tussen nationale stelsels het vrije verkeer van werknemers en burgers blijft belemmeren.", "note_en": "Confirms that persistent administrative and legal frictions between national systems continue to obstruct the free movement of workers and citizens across the Single Market.", "roles": ["Politicus", "Academicus", "Journalist"]}, {"id": "EU_04_ESSPASS_PROPOSAL", "scope": "EU", "category": "Interne Markt & Arbeidsmobiliteit", "publication": "European Commission / Eerste Kamer Dossier Factsheet", "title": "European Social Security Pass (ESSPASS): Digitalising Cross-Border Coordination", "date": "2026-11-06", "source_type": "EU Institution", "note_nl": "Licht het EU-wetgevingsinitiatief toe om draagbare documenten zoals A1 en EHIC te digitaliseren via de Europese digitale identiteitsportemonnee.", "note_en": "Confirms the EU legislative initiative to digitalise portable social security documents such as A1 and EHIC through the EU Digital Identity Wallet to cut manual verification delays.", "roles": ["Politicus", "Academicus", "Journalist"]}, {"id": "EU_13_WHO_ICF_PUBMED", "scope": "EU", "category": "Interne Markt & Arbeidsmobiliteit", "publication": "International Journal of Environmental Research and Public Health (NCBI PubMed)", "title": "20 Years of ICF-International Classification of Functioning, Disability and Health: Uses and Applications around the World", "date": "2022-09-08", "source_type": "Academic / Think Tank", "note_nl": "Onderbouwt twintig jaar wereldwijd gebruik van de WHO ICF als neutrale functiestaat om medische beperkingen vergelijkbaar te vertalen naar belastbaarheid.", "note_en": "Confirms two decades of global WHO ICF adoption as a neutral functional standard for translating medical conditions into comparable work-capacity assessments.", "roles": ["Politicus", "Academicus", "Journalist"]}, {"id": "EU27_AT_01", "scope": "AT", "category": "Nationale Audit & Onderzoek (Oostenrijk)", "publication": "Rechnungshof Österreich (Austrian Court of Audit)", "title": "Bundesrechnungsabschluss 2024 – Band 4: Sozialversicherung und Grenzgängerverrechnung (Austrian Federal Financial Audit: Social Security and Cross-Border Clearing)", "date": "2025-06", "source_type": "Audit Office", "note_nl": "Oostenrijkse rekenkameranalyse naar verrekenachterstanden, geblokkeerde tegoeden en statistische hiaten bij grensarbeiders tussen Oostenrijk en buurfondsen.", "note_en": "Federal audit examining clearing delays, escrow balances, and cross-border statistical gaps affecting frontier workers settled between Austrian and neighbouring social funds.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_AT_02", "scope": "AT", "category": "Nationale Audit & Onderzoek (Oostenrijk)", "publication": "Frankfurter Allgemeine Zeitung (FAZ)", "title": "Schweizer Wirtschaft warnt vor Migrationsgrenze (Swiss Business Warns Against Migration Cap: DACH Frontier Mobility)", "date": "2025-11", "source_type": "Press", "note_nl": "Economische berichtgeving over de afhankelijkheid van grenspendelaars in de DACH-regio en spanningen rond bilaterale mobiliteitsquota.", "note_en": "Economic reporting highlighting dependence on DACH cross-border commuters and tensions over bilateral labour mobility quotas affecting Austria and neighbouring border regions.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_BE_01", "scope": "BE", "category": "Nationale Audit & Onderzoek (België)", "publication": "HIVA – KU Leuven", "title": "Facts and figures on intra-EU social security coordination and intra-EU labour mobility", "date": "2026-08-17", "source_type": "Academic / Think Tank", "note_nl": "Langlopend universitair onderzoek dat het aantal draagbare formulieren (A1, S1, EHIC, U1) en de administratieve knelpunten rond België in kaart brengt.", "note_en": "Longitudinal university research quantifying portable document flows (A1, S1, EHIC, U1) and administrative friction in healthcare and pension coordination involving Belgium.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_BE_02", "scope": "BE", "category": "Nationale Audit & Onderzoek (België)", "publication": "Federale Overheidsdienst Sociale Zekerheid (België)", "title": "Grensarbeid en internationale sociale zekerheid (Cross-Border Work and International Social Security)", "date": "2024-07", "source_type": "National Authority", "note_nl": "Officiële Belgische handleiding over verplichte aansluiting in het werkland en de uitzonderingen rond het S1-document en telewerk voor grensarbeiders.", "note_en": "Official Belgian federal social security guidance detailing mandatory workplace-state affiliation rules and S1/telework exemptions for frontier workers.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_BG_01", "scope": "BG", "category": "Nationale Audit & Onderzoek (Bulgarije)", "publication": "WhereWeWork Bulgaria / NSSI Data Digest", "title": "Bulgaria cross-border pensions caseload and bilateral agreement gaps", "date": "2026-09-28", "source_type": "Press", "note_nl": "Verslag op basis van cijfers van het Bulgaarse NSSI over ruim 83.000 grensoverschrijdende pensioendossiers en hiaten bij onderlinge samentelling.", "note_en": "Report citing National Social Security Institute figures exceeding 83,000 cross-border pension files across EU labour corridors and pointing out bilateral totalisation gaps.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_BG_02", "scope": "BG", "category": "Nationale Audit & Onderzoek (Bulgarije)", "publication": "Bulgarian Telegraph Agency (BTA)", "title": "Bulgarian Pensioners Living Abroad Do Not Lose Pension Entitlement If They Miss Life Declaration Deadline", "date": "2026-11-13", "source_type": "Press", "note_nl": "Berichtgeving over de periodieke levensbewijzen voor Bulgaarse gepensioneerden in het buitenland en de tijdelijke opschorting van uitbetaling bij vertraging.", "note_en": "National press agency report clarifying administrative life-declaration friction faced by Bulgarian pensioners residing abroad and temporary suspension procedures.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_CY_01", "scope": "CY", "category": "Nationale Audit & Onderzoek (Cyprus)", "publication": "Audit Office of the Republic of Cyprus (via EUROSAI IT Working Group)", "title": "CYPRUS: Effectiveness and efficiency of IT Systems for Health Insurance Claims to and from EU Member States", "date": "2022-05", "source_type": "Audit Office", "note_nl": "Rekenkamerrapport dat handmatige omwegen en zwakke proceskoppelingen blootlegt binnen de Cypriotische zorgverzekerings-IT bij EU-dossiers.", "note_en": "Supreme audit report documenting manual workarounds and weak workflow integration in health insurance IT systems interacting with EU cross-border claims.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_CY_02", "scope": "CY", "category": "Nationale Audit & Onderzoek (Cyprus)", "publication": "Cyprus Mail", "title": "Auditor-general questions Gesy boss’ tardy response for explanation", "date": "2021-10-25", "source_type": "Press", "note_nl": "Nationaal krantenbericht over het verscherpte toezicht op de Cypriotische zorguitvoerder vanwege gebrekkige controlemechanismen en wachttijden.", "note_en": "National newspaper report detailing audit scrutiny of Cyprus Health Insurance Organisation regarding systemic controls and administrative delays.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_CZ_01", "scope": "CZ", "category": "Nationale Audit & Onderzoek (Tsjechië)", "publication": "Novinky.cz (Czechia)", "title": "S vyřízením penze v cizině pomohou české úřady (Czech Authorities Assist with Cross-Border Pension Claims)", "date": "2025-11-17", "source_type": "Press", "note_nl": "Tsjechisch nieuwsbericht over ČSSZ-procedures voor grenspendelaars, waaruit blijkt dat grensoverschrijdende pensioenaanvragen beduidend langer duren dan binnenlandse.", "note_en": "Czech news report detailing ČSSZ aggregation procedures for frontier workers (pendlers) and noting that cross-border pension assessments take markedly longer than domestic claims.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_DE_01", "scope": "DE", "category": "Nationale Audit & Onderzoek (Duitsland)", "publication": "Bundesrechnungshof (German Federal Court of Auditors)", "title": "Demografische Entwicklung: Finanzrisiken des Bundes aus seiner Beteiligung an der Finanzierung der Sozialversicherungen (Demographic Trends: Federal Fiscal Risks in Statutory Social Insurance Financing)", "date": "2022-05-23", "source_type": "Audit Office", "note_nl": "Duitse federale audit over de demografische druk op de wettelijke pensioenfinanciën met een oproep tot helderdere processturing.", "note_en": "Federal audit analysing demographic strain on statutory pension finances and urging structural transparency in non-contributory benefits and administrative processes.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_DE_02", "scope": "DE", "category": "Nationale Audit & Onderzoek (Duitsland)", "publication": "Datenstelle der Rentenversicherung (DSRV / Deutsche Rentenversicherung)", "title": "Elektronischer Datenaustausch in der europäischen Sozialversicherung (Electronic Data Exchange in European Social Security: EESSI)", "date": "2026-03-09", "source_type": "National Authority", "note_nl": "Officiële toelichting op het Duitse pensioengegevensknooppunt dat het elektronische Europese berichtenverkeer onder Verordening 883/2004 via EESSI verwerkt.", "note_en": "Official German pension data hub coordinating EU cross-border electronic information exchange under Regulation 883/2004 via EESSI.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_DK_01", "scope": "DK", "category": "Nationale Audit & Onderzoek (Denemarken)", "publication": "Region Sønderjylland-Schleswig / Pendlerinfo (b-solutions EU report)", "title": "The Danish Survivor's Pension in a Cross-Border Context", "date": "2025-07-10", "source_type": "Academic / Think Tank", "note_nl": "Juridische knelpuntanalyse over de Deense weigering van nabestaandenpensioen bij samenloop met een buitenlands EU-pensioen onder artikel 48-coördinatie.", "note_en": "Legal obstacle report finding that Section 48 enforcement by Udbetaling Danmark blocks Danish survivor benefits when an applicant receives a foreign pension, conflicting with Regulation 883/2004.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_DK_02", "scope": "DK", "category": "Nationale Audit & Onderzoek (Denemarken)", "publication": "Rigsrevisionen (National Audit Office of Denmark)", "title": "Beretning om fejludbetalinger af sociale ydelser (Audit Report on Erroneous Social Benefit Payments)", "date": "2014-02-20", "source_type": "Audit Office", "note_nl": "Deens auditonderzoek naar foutieve uitkeringen en tekortschietende gegevenskoppelingen tussen nationale uitkeringsinstanties.", "note_en": "Audit assessing erroneous social benefit disbursements and institutional data-matching controls across Danish benefit administrations.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_EE_01", "scope": "EE", "category": "Nationale Audit & Onderzoek (Estland)", "publication": "Sotsiaalkindlustusamet (Estonian Social Insurance Board)", "title": "Kas oled töötanud Soomes? Siis on sulle kogunenud pension (Have You Worked in Finland? You Have Accrued a Cross-Border Pension)", "date": "2024-05", "source_type": "National Authority", "note_nl": "Estse voorlichting voor pendelaars naar Finland dat opgebouwde pensioenrechten in het eigen stelsel blijven staan en gezamenlijk over de grens worden aangevraagd.", "note_en": "Official agency release advising Estonia-Finland commuters that pensions remain non-transferable between national systems and require cross-border joint applications.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_EE_02", "scope": "EE", "category": "Nationale Audit & Onderzoek (Estland)", "publication": "Õiguskantsler (Chancellor of Justice of Estonia)", "title": "Välisriigist saadud pensioni maksustamine ja maksuvaba tulu arvestus (Taxation of Foreign Pensions and Basic Tax-Free Allowance Calculation)", "date": "2024-12-18", "source_type": "Audit Office", "note_nl": "Juridisch advies van de Estse ombudsman over hoe buitenlandse EU-pensioenen doorwerken in de Estse belastingvrijstelling en daar frictie opleveren.", "note_en": "Ombudsman legal opinion evaluating how foreign EU pensions affect Estonian basic tax exemptions, exposing cross-border tax-vs-benefit friction.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_EL_01", "scope": "EL", "category": "Nationale Audit & Onderzoek (Griekenland)", "publication": "Greek City Times (Parliamentary Budget Data)", "title": "74,500 Overdue Pension Claims in Greece (Parliamentary Budget Backlog Report)", "date": "2024-11-07", "source_type": "Press", "note_nl": "Parlementaire begrotingscijfers die tienduizenden achterstallige aanvullende en internationale pensioenaanvragen bij het Griekse e-EFKA aan het licht brengen.", "note_en": "Confirms parliamentary budget figures showing tens of thousands of overdue supplementary and international pension claims exceeding statutory timeframes at e-EFKA.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_ES_01", "scope": "ES", "category": "Nationale Audit & Onderzoek (Spanje)", "publication": "Revista de la Seguridad Social (Ministerio de Inclusión, Seguridad Social y Migraciones)", "title": "La Seguridad Social comienza 2026 con cerca de 200.000 afiliados extranjeros más que hace un año (Spanish Social Security Begins 2026 with Nearly 200,000 Additional Foreign Contributors)", "date": "2026-02", "source_type": "National Authority", "note_nl": "Spaanse ministeriële cijfers over meer dan drie miljoen buitenlandse premiebetalers die vragen om waterdichte grensoverschrijdende rechtentracking.", "note_en": "Official ministry publication reporting over 3 million foreign social security contributors sustaining Spain's contributory system and requiring cross-border entitlement tracking.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_FI_01", "scope": "FI", "category": "Nationale Audit & Onderzoek (Finland)", "publication": "Kela (Social Insurance Institution of Finland)", "title": "Are you working in Finland but living in another country?", "date": "2026-08", "source_type": "National Authority", "note_nl": "Fins beleidsdocument dat verduidelijkt dat woonplaatsgebonden basispensioenen bij vertrek naar een andere EU-staat stoppen terwijl werkgebonden pensioen meeverhuist.", "note_en": "Official Finnish guidance showing that residence-based national pensions stop upon emigration to another EU state whereas earnings-related pensions remain exportable.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_FI_02", "scope": "FI", "category": "Nationale Audit & Onderzoek (Finland)", "publication": "Eläketurvakeskus (ETK: Finnish Centre for Pensions)", "title": "International Coordination of Finnish Statutory Pensions", "date": "2025-04", "source_type": "National Authority", "note_nl": "Institutionele richtlijn over de controle van A1-detacheringsverklaringen en pensioensamentelling tussen Finland, Zweden en Estland.", "note_en": "Institutional documentation on A1 posting verification and cross-border pension aggregation between Finland, Sweden, and Estonia.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_FR_01", "scope": "FR", "category": "Nationale Audit & Onderzoek (Frankrijk)", "publication": "Paperjam News (Cour des comptes / Unédic Coverage)", "title": "Ces 164 millions qui fâchent la France (The 164 Million Euros Creating Friction for France: Cross-Border Unemployment Costs)", "date": "2024-10-03", "source_type": "Press", "note_nl": "Verslaggeving over de Franse rekenkamerkritiek op EU-werkloosheidsregels die woonland Frankrijk verplichten uitkeringen te betalen op basis van Zwitserse of Luxemburgse lonen.", "note_en": "Reporting on French audit disputes over EU unemployment coordination rules forcing the residence state (France) to pay benefits based on high Luxembourg/Swiss wages.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_FR_02", "scope": "FR", "category": "Nationale Audit & Onderzoek (Frankrijk)", "publication": "CLEISS (Centre des liaisons européennes et internationales de sécurité sociale)", "title": "Vos droits aux soins de santé en tant que frontalier (Healthcare Entitlements for Cross-Border Workers)", "date": "2025-06-06", "source_type": "National Authority", "note_nl": "Frans overzicht van verplichte S1-inschrijvingen en keuzerechtfrictie tussen Franse zorgfondsen (CPAM) en buurlandverzekeraars.", "note_en": "Official French liaison body overview detailing mandatory S1 registration and right-of-option friction between CPAM and neighbouring health insurers.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_HR_01", "scope": "HR", "category": "Nationale Audit & Onderzoek (Kroatië)", "publication": "Total Croatia News (HZMO Pension Data)", "title": "More & More Third Country Nationals Employed in Croatia", "date": "2024-02-29", "source_type": "Press", "note_nl": "Analyse van Kroatische HZMO-cijfers over meer dan 150.000 buitenlandse werknemers en het knelpunt rond de vijftienjarige binnenlandse referteperiode.", "note_en": "News analysis citing HZMO records exceeding 150,000 foreign workers paying over €250 million annually into pensions while short-term workers face a 15-year domestic vesting hurdle.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_HU_01", "scope": "HU", "category": "Nationale Audit & Onderzoek (Hongarije)", "publication": "Daily News Hungary", "title": "EU approves social security rules for workers abroad: What changes for Hungarians and those working in Hungary?", "date": "2026-07-07", "source_type": "Press", "note_nl": "Overzicht van gewijzigde EU-coördinatieregels voor Hongaarse mobiele werknemers rond voorafgaande verzekeringsduur, werkloosheid en langdurige zorg.", "note_en": "News brief explaining how updated EU coordination rules adjust prior-insurance periods for posted workers, unemployment aggregation, and long-term care for Hungarian mobile workers.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_IE_01", "scope": "IE", "category": "Nationale Audit & Onderzoek (Ierland)", "publication": "Economic and Social Research Institute (ESRI, Ireland)", "title": "Cross-border working on the island of Ireland: Trends, drivers and policy challenges", "date": "2026-11-06", "source_type": "Academic / Think Tank", "note_nl": "Onderzoeksrapport over de groeiende grenspendel tussen Ierland en Noord-Ierland met dubbele aangiften, thuiswerkvalkuilen en uitkeringsdrempels.", "note_en": "Research report documenting steep growth in cross-border commuting alongside dual-tax-return burdens, remote-work payroll traps, and welfare access friction between Ireland and Northern Ireland.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_IT_01", "scope": "IT", "category": "Nationale Audit & Onderzoek (Italië)", "publication": "SUPSI: University of Applied Sciences and Arts of Southern Switzerland", "title": "Practical aspects of taxation and social security for Italian-Swiss (cross-border) workers", "date": "2024-06", "source_type": "Academic / Think Tank", "note_nl": "Academische analyse van het Italiaans-Zwitserse grensregime waarin gescheiden belastingregels botsen met strikte werklandregels voor sociale zekerheid.", "note_en": "Academic analysis detailing how Italy-Switzerland rules decouple concurrent residence/source income taxation from strict workplace social security rules under Regulation 883/2004.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_IT_02", "scope": "IT", "category": "Nationale Audit & Onderzoek (Italië)", "publication": "INPS (Istituto Nazionale della Previdenza Sociale, Italy)", "title": "Claim for pension under a bilateral agreement and EU international totalisation", "date": "2024-07", "source_type": "National Authority", "note_nl": "Technische specificatie van het Italiaanse INPS over internationale samentelling en pro-rata pensioenberekening voor mobiele werknemers.", "note_en": "Official Italian social security specification detailing international totalisation and pro-rata pension calculation rules for mobile workers across EU and treaty jurisdictions.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_LT_01", "scope": "LT", "category": "Nationale Audit & Onderzoek (Litouwen)", "publication": "European Commission (Technical Support Instrument: Lithuania)", "title": "Strengthening funded pension provision in Lithuania through the public provision of annuities", "date": "2021-09-22", "source_type": "EU Institution", "note_nl": "Litouws hervormingsdossier dat pensioenbehoud, modernisering van gegevensuitwisseling en meervoudige pijlers voor mobiele werknemers belicht.", "note_en": "Institutional reform dossier addressing pension adequacy, administrative modernisation, and multi-pillar coordination for Lithuania's mobile workforce.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_LU_01", "scope": "LU", "category": "Nationale Audit & Onderzoek (Luxemburg)", "publication": "Paperjam (Luxembourg)", "title": "Le Luxembourg dit non à 40% de télétravail, les 25% envisagés (Luxembourg Declines 40% Telework Ceiling; 25% Threshold Considered)", "date": "2026-01-05", "source_type": "Press", "note_nl": "Luxemburgs zakennieuws over de patstelling rond verhoging van de 34-dagen fiscale thuiswerkdrempel tegenover de 49,9%-grens in de sociale zekerheid.", "note_en": "Business press report documenting deadlock over lifting the 34-day tax telework limit, leaving fiscal rules misaligned with the 49.9% social security framework.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_LU_02", "scope": "LU", "category": "Nationale Audit & Onderzoek (Luxemburg)", "publication": "Chambre des salariés Luxembourg (CSL)", "title": "Telework and cross-border social security compliance", "date": "2025-11-12", "source_type": "National Authority", "note_nl": "Waarschuwing van de Luxemburgse beroepskamer aan werkgevers en grensarbeiders om fiscale thuiswerkdagen niet te verwarren met sociale drempels.", "note_en": "Statutory chamber guidance warning employers and frontier workers against conflating the calendar-day tax ceiling with the working-time social security threshold.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_LV_01", "scope": "LV", "category": "Nationale Audit & Onderzoek (Letland)", "publication": "VSAA (State Social Insurance Agency of Latvia)", "title": "Coordination of EU legislation on social security systems and international agreements", "date": "2025-03", "source_type": "National Authority", "note_nl": "Letse uitvoeringsspecificatie voor pro-rata EU-pensioenberekening en de verplichte periodieke in-leven-verklaring bij verblijf in het buitenland.", "note_en": "National agency specification detailing pro-rata pension aggregation across EU states and mandatory periodic proof-of-life filings for Latvian beneficiaries abroad.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_NL_01", "scope": "NL", "category": "Nationale Audit & Onderzoek (Nederland)", "publication": "Maastricht University (ITEM)", "title": "Thuiswerken over de grens: de Benelux-landen op zoek naar een werkbaar kader voor fiscaliteit en sociale zekerheid (Cross-Border Telework: Benelux States Seeking a Workable Tax and Social Security Framework)", "date": "2023-11", "source_type": "Academic / Think Tank", "note_nl": "Universitaire studie naar hoe grensoverschrijdend thuiswerken asynchrone verschuivingen veroorzaakt tussen belastingheffing en sociale zekerheid in de Benelux-grensstreek.", "note_en": "University research paper analysing how cross-border telework triggers asynchronous tax and social security shifts across the Netherlands, Belgium, and Germany.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_NL_02", "scope": "NL", "category": "Nationale Audit & Onderzoek (Nederland)", "publication": "Rijksoverheid (Ministerie van Financiën, Nederland)", "title": "Nederland wijzigt belastingverdrag met Duitsland voor grenswerkers (Netherlands Amends Tax Treaty with Germany for Cross-Border Workers)", "date": "2025-04-15", "source_type": "National Authority", "note_nl": "Officiële aankondiging van een fiscale tolerantie van 34 thuiswerkdagen in het NL–DE-belastingverdrag om gesplitste salarisaangiften te beperken.", "note_en": "Official government announcement introducing a 34-day annual home-working tax tolerance in the NL-DE treaty to reduce administrative salary-split burdens.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_PL_01", "scope": "PL", "category": "Nationale Audit & Onderzoek (Polen)", "publication": "Notes from Poland", "title": "Poland needs 2 million immigrants to counteract ageing of society, says state insurance fund", "date": "2023-07-12", "source_type": "Press", "note_nl": "Pools mediaonderzoek op basis van ZUS-prognoses over het belang van mobiele premiebetalers en digitale aansluiting voor pensioenhoudbaarheid.", "note_en": "National media report citing ZUS demographic projections showing why cross-border labour mobility and ZUS contributor integration are vital to pension solvency.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_RO_01", "scope": "RO", "category": "Nationale Audit & Onderzoek (Roemenië)", "publication": "Casa Județeană de Pensii Botoșani / CNPP Network", "title": "Certificatul de viață pentru beneficiarii nerezidenți stabiliți în străinătate: Legea nr. 360/2023 (Life Certificate Requirement for Non-Resident Pensioners Living Abroad)", "date": "2024-09", "source_type": "National Authority", "note_nl": "Officiële Roemeense mededeling over halfjaarlijkse levensbewijzen in maart en september met automatische betalingstop bij overschrijding.", "note_en": "Official Romanian pension notice enforcing biannual March/September life-certificate filings abroad, with automatic payment suspension upon missed deadlines.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_SE_01", "scope": "SE", "category": "Nationale Audit & Onderzoek (Zweden)", "publication": "Riksrevisionen (Swedish National Audit Office)", "title": "Socialförsäkringsskyddet vid internationell rörlighet – Försäkringskassans och Pensionsmyndighetens kontroller, RiR 2025 (Social Insurance Protection in International Mobility: Agency Control Deficits)", "date": "2025-05-22", "source_type": "Audit Office", "note_nl": "Zweeds rekenkamerrapport dat vaststelt dat zwakke grensoverschrijdende gegevensuitwisseling controle op buitenlandse inkomsten vrijwel onmogelijk maakt.", "note_en": "Supreme audit report concluding that weak cross-border data exchange leaves Swedish social insurance and pension agencies unable to verify foreign income reliably.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_SI_01", "scope": "SI", "category": "Nationale Audit & Onderzoek (Slovenië)", "publication": "European Commission Futurium (Border Focal Point Network)", "title": "Cross-borders workers in Austria", "date": "2024-05", "source_type": "EU Institution", "note_nl": "Europese grenspraktijknotitie over tienduizenden Sloveense pendelaars in Oostenrijk die kampen met dubbele voorlopige belastingafdrachten.", "note_en": "EU border network case note documenting tens of thousands of Slovenian frontier workers commuting to Austria and navigating dual-tax-residency prepayments.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "EU27_SK_01", "scope": "SK", "category": "Nationale Audit & Onderzoek (Slowakije)", "publication": "TASR / Teraz.sk (reporting NKÚ Supreme Audit Office findings)", "title": "NKÚ: Sociálna poisťovňa má pri dôchodkoch vysoký podiel manuálnej práce (Supreme Audit Office: Slovak Social Insurer Relies Heavily on Manual Pension Processing)", "date": "2026-10-02", "source_type": "Press", "note_nl": "Slowaakse mediaverslaggeving over verouderde pensioen-IT waarbij 77% handmatige stappen grensdossiers met Oostenrijk extra vertragen.", "note_en": "Audit findings reported by Slovak media showing 77% manual steps and legacy COBOL constraints in pension claims, compounding delays on Austria-Slovakia cross-border files.", "roles": ["Journalist", "Jurist", "Politicus", "Academicus"]}, {"id": "NONEU_01_CH_EFTA", "scope": "CH/EFTA", "category": "Internationale Grensreferentie (Switzerland & EFTA)", "publication": "Swiss Confederation (KMU Portal / State Secretariat for Economic Affairs)", "title": "Cross-border telecommuting: Multilateral social security rules and bilateral tax limits", "date": "2024-07", "source_type": "National Authority", "note_nl": "Zwitserse richtlijn over de EFTA/EU-telewerkovereenkomst tot 49,9% onder A1-verklaring tegenover uiteenlopende bilaterale belastinggrenzen.", "note_en": "Swiss federal guidance detailing the 49.9% EFTA/EU social security telework framework agreement with mandatory A1 certification versus divergent bilateral tax ceilings.", "roles": ["Academicus", "Jurist", "Politicus"]}, {"id": "NONEU_02_UK", "scope": "UK", "category": "Internationale Grensreferentie (United Kingdom)", "publication": "UK Government (Department of Health and Social Care)", "title": "Charging overseas visitors in England: guidance for providers of NHS services", "date": "2024-12-24", "source_type": "National Authority", "note_nl": "Britse wettelijke leidraad over hoe S1-formulieren, het Terugtrekkingsakkoord en het EU–VK-akkoord grensoverschrijdende NHS-toegang regelen.", "note_en": "Official post-Brexit statutory guidance defining how S1 forms, Withdrawal Agreement protections, and EU-UK TCA social security protocols govern cross-border NHS access.", "roles": ["Academicus", "Jurist", "Politicus"]}, {"id": "NONEU_03_US", "scope": "US", "category": "Internationale Grensreferentie (United States)", "publication": "Congressional Research Service (CRS, via EveryCRSReport)", "title": "International Social Security Agreements (CRS Report R41009)", "date": "2010-01-11", "source_type": "Academic / Think Tank", "note_nl": "Onderzoeksrapport van het Amerikaanse Congres over hoe bilaterale totalisatieverdragen dubbele premies voorkomen via losse verdragen zonder gedeeld systeem.", "note_en": "Congressional research report explaining how U.S. totalization agreements prevent dual social security taxation and aggregate foreign credits through bilateral treaties rather than multilateral software.", "roles": ["Academicus", "Jurist", "Politicus"]}, {"id": "NONEU_05_AUNZ", "scope": "AU/NZ", "category": "Internationale Grensreferentie (Australia & New Zealand)", "publication": "New Zealand Ministry of Social Development (MSD)", "title": "Social Security Agreement between New Zealand and Australia", "date": "2017-06-30", "source_type": "National Authority", "note_nl": "Officiële Trans-Tasman-verklaring over evenredige pensioenverrekening tussen Australië en Nieuw-Zeeland met uitsluiting van kortdurende werkloosheidsexport.", "note_en": "Official Trans-Tasman release detailing proportional age and disability pension cost-sharing while excluding short-term unemployment transfers across the border.", "roles": ["Academicus", "Jurist", "Politicus"]}, {"id": "NONEU_06_ASEAN_MERCOSUR_AU", "scope": "GLOBAL_BLOCS", "category": "Internationale Grensreferentie (ASEAN, Mercosur & African Union)", "publication": "ASEAN Secretariat / International Labour Organization (ILO)", "title": "Study Report on the Portability of Social Security Rights between ASEAN Member States", "date": "2021-10-26", "source_type": "International Organization", "note_nl": "Vergelijkende regionale studie naar sociale zekerheidsmeeneembaarheid in ASEAN versus Mercosur en de EU waarin administratieve schotten centraal staan.", "note_en": "Regional comparative study evaluating migrant worker social security portability in ASEAN against Mercosur and EU multilateral models, citing administrative fragmentation barriers.", "roles": ["Academicus", "Jurist", "Politicus"]}], "non_eu_regions": [{"code": "CH/EFTA", "name_nl": "Zwitserland & EFTA", "name_en": "Switzerland & EFTA", "domestic_structure": "26 autonome kantons met eigen uitvoeringskassen naast bilaterale akkoorden voor vrij personenverkeer met de EU.", "cross_border_pain": "Honderdduizenden dagelijkse grensarbeiders uit Frankrijk, Duitsland, Italië en Oostenrijk zorgen voor complexe afstemming rond thuiswerken, zorg en keuringen.", "protocol_fit": "Eén open ISO/WHO-ICF-vertaalmodule koppelt rechtstreeks aan bestaande bilaterale verdragen zonder EU-lidmaatschap en met volledig behoud van kantonale autonomie.", "key_safeguard": "0 overdracht van Zwitserse of EFTA-zeggenschap; 100% premie-gekoppelde pro-rata clearing.", "domestic_structure_en": "26 autonomous cantons operating domestic funds alongside bilateral free-movement agreements with the EU.", "cross_border_pain_en": "Hundreds of thousands of daily commuters from France, Germany, Italy and Austria face complex threshold rules on telework, healthcare and medical assessments.", "protocol_fit_en": "One open EU/ISO and WHO-ICF translation bridge plugs directly into existing bilateral agreements with full preservation of cantonal autonomy.", "key_safeguard_en": "Zero transfer of Swiss or EFTA legal authority; 100% contribution-linked pro-rata clearing.", "inline_corroborations": [{"id": "NONEU_01_CH_EFTA", "scope": "CH/EFTA", "category": "Internationale Grensreferentie (Switzerland & EFTA)", "publication": "Swiss Confederation (KMU Portal / State Secretariat for Economic Affairs)", "title": "Cross-border telecommuting: Multilateral social security rules and bilateral tax limits", "date": "2024-07", "source_type": "National Authority", "note_nl": "Zwitserse richtlijn over de EFTA/EU-telewerkovereenkomst tot 49,9% onder A1-verklaring tegenover uiteenlopende bilaterale belastinggrenzen.", "note_en": "Swiss federal guidance detailing the 49.9% EFTA/EU social security telework framework agreement with mandatory A1 certification versus divergent bilateral tax ceilings.", "roles": ["Academicus", "Jurist", "Politicus"]}]}, {"code": "UK", "name_nl": "Verenigd Koninkrijk", "name_en": "United Kingdom", "domestic_structure": "Zelfstandig nationaal stelsel (NHS en National Insurance) met de Common Travel Area (CTA) richting Ierland en het post-Brexit Handels- en Samenwerkingsakkoord met de EU.", "cross_border_pain": "Post-Brexit verificatie van opgebouwde bijdragejaren, detacheringsverklaringen en grensoverschrijdende zorg vraagt veel handmatige controle zonder gedeelde digitale vertaalmodule.", "protocol_fit": "Een open, vrijwillige ISO-adapter ondersteunt digitale verificatie met zowel Ierland (CTA) als EU-lidstaten met 100% behoud van Britse wetgevende eigen zeggenschap.", "key_safeguard": "Vrijwillige technische standaard zonder politieke binding of rechtsmacht van buitenlandse rechtbanken.", "domestic_structure_en": "Independent national framework (NHS and National Insurance) linked to Ireland via the Common Travel Area (CTA) and the EU via the Trade and Cooperation Agreement.", "cross_border_pain_en": "Post-Brexit verification of contribution records, posting certificates and cross-border care requires heavy manual checking without a shared open translation standard.", "protocol_fit_en": "A voluntary open EU/ISO adapter supports digital verification with both Ireland (CTA) and EU Member States while preserving 100% UK legislative autonomy.", "key_safeguard_en": "Voluntary technical standard with zero political binding and zero jurisdiction of foreign courts.", "inline_corroborations": [{"id": "NONEU_02_UK", "scope": "UK", "category": "Internationale Grensreferentie (United Kingdom)", "publication": "UK Government (Department of Health and Social Care)", "title": "Charging overseas visitors in England: guidance for providers of NHS services", "date": "2024-12-24", "source_type": "National Authority", "note_nl": "Britse wettelijke leidraad over hoe S1-formulieren, het Terugtrekkingsakkoord en het EU–VK-akkoord grensoverschrijdende NHS-toegang regelen.", "note_en": "Official post-Brexit statutory guidance defining how S1 forms, Withdrawal Agreement protections, and EU-UK TCA social security protocols govern cross-border NHS access.", "roles": ["Academicus", "Jurist", "Politicus"]}]}, {"code": "US", "name_nl": "Verenigde Staten", "name_en": "United States", "domestic_structure": "50 deelstaten met eigen arbeidsongeschiktheids-, werkloosheids- en zorgregels naast federale Social Security en meer dan 30 bilaterale totalisatieverdragen.", "cross_border_pain": "Werknemers die tussen deelstaten of tussen de VS en Europa verhuizen verliezen tijd en rechten door losse statelijke databases en papieren totalisatieprocedures.", "protocol_fit": "Dezelfde open adapter verbindt zowel deelstatelijke kassen onderling als Amerikaanse totalisatieverdragen met internationale partners via neutrale WHO-ICF- en ISO-eenheden.", "key_safeguard": "Federale en statelijke wetten en belastingverdragen blijven 100% ongewijzigd.", "domestic_structure_en": "50 US states operating state disability, unemployment and health programmes alongside federal Social Security and over 30 bilateral totalisation agreements.", "cross_border_pain_en": "Workers moving between US states or between the US and Europe lose months and continuity due to disconnected state registries and paper totalisation.", "protocol_fit_en": "The same open adapter bridges both inter-state funds and US totalisation treaties with international partners via neutral WHO-ICF and ISO units.", "key_safeguard_en": "Federal and state laws and bilateral tax treaties remain 100% untouched.", "inline_corroborations": [{"id": "NONEU_03_US", "scope": "US", "category": "Internationale Grensreferentie (United States)", "publication": "Congressional Research Service (CRS, via EveryCRSReport)", "title": "International Social Security Agreements (CRS Report R41009)", "date": "2010-01-11", "source_type": "Academic / Think Tank", "note_nl": "Onderzoeksrapport van het Amerikaanse Congres over hoe bilaterale totalisatieverdragen dubbele premies voorkomen via losse verdragen zonder gedeeld systeem.", "note_en": "Congressional research report explaining how U.S. totalization agreements prevent dual social security taxation and aggregate foreign credits through bilateral treaties rather than multilateral software.", "roles": ["Academicus", "Jurist", "Politicus"]}]}, {"code": "CA", "name_nl": "Canada", "name_en": "Canada", "domestic_structure": "Gedeelde bevoegdheid tussen federaal niveau (Canada Pension Plan, CPP) en provincies (waaronder Québec Pension Plan, QPP, en provinciale zorgstelsels).", "cross_border_pain": "Afstemming tussen federale en provinciale kassen en internationale sociale verdragen leidt tot trage handmatige dossieruitwisseling bij arbeidsmobiliteit.", "protocol_fit": "Eén open vertaalmodule overbrugt CPP, QPP en provinciale zorgkassen naar internationale partners zonder enige grondwetswijziging of herverdeling van bevoegdheden.", "key_safeguard": "Volledig respect voor de constitutionele taakverdeling tussen Ottawa en de provincies.", "domestic_structure_en": "Shared constitutional jurisdiction between federal pensions (Canada Pension Plan, CPP) and provinces (including the Québec Pension Plan, QPP, and provincial health systems).", "cross_border_pain_en": "Coordinating federal, provincial and international social security agreements still relies on slow manual file exchanges during labour mobility.", "protocol_fit_en": "One open translation module connects CPP, QPP and provincial health funds with international partners with zero constitutional reallocation.", "key_safeguard_en": "Full respect for the constitutional division of powers between Ottawa and the provinces.", "inline_corroborations": []}, {"code": "AU/NZ", "name_nl": "Australië & Nieuw-Zeeland", "name_en": "Australia & New Zealand", "domestic_structure": "Trans-Tasman mobiliteitsruimte met op woonplaats en arbeid gebaseerde regelingen (Superannuation, ACC, Centrelink) naast internationale pensioenverdragen.", "cross_border_pain": "Woonplaatsvoorwaarden en uiteenlopende medische keuringen bemoeilijken naadloze bescherming bij emigratie, terugkeer of tijdelijk werk over de grens.", "protocol_fit": "WHO-ICF biedt een neutrale, taalonafhankelijke medische schaal voor Trans-Tasman en internationale pensioen- en zorgverdragen zonder binnenlandse stelselwijziging.", "key_safeguard": "Woonplaatsregels voor binnenlandse bijstand blijven intact; alleen opgebouwde eenheden worden pro-rata verrekend.", "domestic_structure_en": "Trans-Tasman mobility area combining residence- and contribution-based schemes (Superannuation, ACC, Centrelink) alongside international agreements.", "cross_border_pain_en": "Residence thresholds and differing medical assessments complicate seamless protection during migration, return or temporary cross-border work.", "protocol_fit_en": "WHO-ICF supplies a neutral, language-independent medical capacity scale for Trans-Tasman and international agreements without domestic reform.", "key_safeguard_en": "Domestic assistance residence rules remain intact; only earned contribution units clear pro-rata.", "inline_corroborations": [{"id": "NONEU_05_AUNZ", "scope": "AU/NZ", "category": "Internationale Grensreferentie (Australia & New Zealand)", "publication": "New Zealand Ministry of Social Development (MSD)", "title": "Social Security Agreement between New Zealand and Australia", "date": "2017-06-30", "source_type": "National Authority", "note_nl": "Officiële Trans-Tasman-verklaring over evenredige pensioenverrekening tussen Australië en Nieuw-Zeeland met uitsluiting van kortdurende werkloosheidsexport.", "note_en": "Official Trans-Tasman release detailing proportional age and disability pension cost-sharing while excluding short-term unemployment transfers across the border.", "roles": ["Academicus", "Jurist", "Politicus"]}]}, {"code": "GLOBAL_BLOCS", "name_nl": "ASEAN, Mercosur & Afrikaanse Unie", "name_en": "ASEAN, Mercosur & African Union", "domestic_structure": "Regionale handels- en mobiliteitsblokken waarin landen met uiteenlopende loonniveaus en uiteenlopende digitale volwassenheid samenwerken.", "cross_border_pain": "Grote loonverschillen en de vrees voor budgettaire afschuiving blokkeren vaak regionale sociale akkoorden, waardoor arbeidsmigranten onbeschermd blijven.", "protocol_fit": "100% premie-gekoppelde eenheden met koopkrachtweging en bruto pro-rata verrekening maken regionale mobiliteit budgetneutraal uitvoerbaar met lichte open-source adapters.", "key_safeguard": "Nul gratis instroom en nul gezamenlijke schuldenpot: elk werkland draagt exact zijn eigen betaalde premiejaren.", "domestic_structure_en": "Regional mobility blocs uniting partner countries with widely differing wage levels and varying digital administrative maturity.", "cross_border_pain_en": "Wide wage gaps and fear of budget spillovers frequently stall regional social agreements, leaving migrant workers unprotected.", "protocol_fit_en": "100% contribution-linked calculation units with purchasing-power weighting and gross pro-rata clearing keep regional coordination budget-neutral using lightweight open adapters.", "key_safeguard_en": "Zero unbacked inflow and zero shared debt pool: every work country covers solely its own paid contribution years.", "inline_corroborations": [{"id": "NONEU_06_ASEAN_MERCOSUR_AU", "scope": "GLOBAL_BLOCS", "category": "Internationale Grensreferentie (ASEAN, Mercosur & African Union)", "publication": "ASEAN Secretariat / International Labour Organization (ILO)", "title": "Study Report on the Portability of Social Security Rights between ASEAN Member States", "date": "2021-10-26", "source_type": "International Organization", "note_nl": "Vergelijkende regionale studie naar sociale zekerheidsmeeneembaarheid in ASEAN versus Mercosur en de EU waarin administratieve schotten centraal staan.", "note_en": "Regional comparative study evaluating migrant worker social security portability in ASEAN against Mercosur and EU multilateral models, citing administrative fragmentation barriers.", "roles": ["Academicus", "Jurist", "Politicus"]}]}], "eu_staff_benchmark": {"title": "Bewezen EU-Bouwmal: Het Bestaande Stelsel voor EU-Personeel (JSIS & PSEO)", "positioning": "Geen nieuw experiment, maar een aantoonbaar werkende bouwmal die al decennia grensoverschrijdende dekking biedt aan mobiel EU-personeel over alle 27 lidstaten.", "collection_flow": "Vaste procentuele looninhouding op het salaris van de medewerker, aangevuld met een vaste werkgeversbijdrage vanuit de EU-instelling.", "coverage_and_payout": "Gezondheidszorg loopt via het Gemeenschappelijk stelsel van ziektekostenverzekering (JSIS) en pensioen/invaliditeit via het EU-pensioenstelsel (PSEO), met directe draagbaarheid ongeacht het woonland.", "cost_of_living_correction": "De uitkering wordt objectief gewogen met officiële Eurostat-correctiecoëfficiënten per woonland, zodat de koopkracht evenwichtig blijft zonder overcompensatie.", "bridge_to_eu_nomade": "De parallelle EU-Nomade baan kopieert deze bewezen rekenlogica naar mobiele burgers, maar laat de uitvoering en geldstroom volledig bij de 27 nationale staten in plaats van bij een Brusselse kas."}, "eu_support_role": {"title": "Rol van de EU: Vrijwillige Ondersteuning, Geen Bevel", "core_principle": "De EU neemt geen enkele nationale kas, belastingheffing of uitkeringsbeslissing over. Brussel levert uitsluitend de open standaard, het digitale paspoortkader en vrijwillige financiering.", "instruments": ["Open EU/ISO-datastandaard vastgesteld binnen de bestaande Administratieve Commissie (Vo. 883/2004, DG EMPL E.2).", "Lichte uitbreiding van de geplande ESSPASS 2030-wallet (eIDAS 2.0) met één cryptografische anti-double-dipping vlag.", "Cofinanciering voor nationale vertaaladapters via het bestaande Technical Support Instrument (TSI, Vo. 2021/240) en ESF+ (Vo. 2021/1057).", "Start zonder 27-landen-dwang via Benelux-pilot (art. 350 VWEU) en vrijwillige opschaling via nauwere samenwerking (art. 20 VEU / art. 326–334 VWEU)."]}, "eu_perspective": {"current_bottlenecks": ["Concurrerende topprioriteiten in Brussel (defensie, energiezekerheid, migratiebeheer en begrotingsdiscipline) laten weinig politieke bandbreedte voor zware sociale verdrags- of harmonisatiedossiers.", "Besluitvorming rond grensoverschrijdende sociale zekerheid raakt direct gevoelige nationale begrotingen, waardoor 27-landen-compromissen in de Raad jarenlang kunnen blijven steken.", "De Europese Commissie, het Europees Parlement en de Raad worden wel aangesproken op individuele uitval langs grenzen, maar hebben zelf geen uitvoeringsbevoegdheid over nationale kassen of interne IT."], "what_worked": ["SOLVIT (Aanbeveling 2013/461/EU): licht, niet-bureaucratisch netwerk van nationale overheidsteams dat zonder nieuwe EU-macht praktische marktknelpunten oplost.", "DAC/CRS (Richtlijn 2011/16/EU): jaarlijkse geautomatiseerde fiscale gegevensuitwisseling tussen belastingdiensten bewijst dat grensoverschrijdende standaardisatie technisch uitvoerbaar is.", "JSIS (Gemeenschappelijk stelsel van ziektekostenverzekering voor EU-personeel): toont aan dat een draagbaar, landsgrens-overstijgend coördinatiemodel met objectieve vergoedingsregels praktisch werkt.", "b-solutions (DG REGIO Border Focal Point): legt concrete juridische en administratieve grensblokkades bloot zonder wetgevende dwang."], "what_stalled": ["Herziening van Verordening (EG) 883/2004 en 987/2009: langdurig geblokkeerd in de Raad op gevoelige punten zoals voorafgaande kennisgeving, werkloosheidsuitkeringen voor grensarbeiders en exportregels.", "EESSI-uitrol: traag en ongelijk geïmplementeerd tussen nationale instellingen; in het empirische NL–BE bewijsdossier bleven sociale berichten anderhalf jaar op nul staan met netwerkfoutcode 5124.", "ELA (Europese Arbeidsautoriteit, Vo. (EU) 2019/1149): waardevol voor bemiddeling en inspectie-ondersteuning, maar zonder wetgevend mandaat of doorzettingsmacht bij vastgelopen uitkeringsdossiers.", "ESSPASS 2030 (in huidige passieve opzet): dreigt zonder koppelbare eenheden- en anti-fraudecontrole beperkt te blijven tot een digitale bewaarmap voor bestaande documenten (PDA1/EHIC) terwijl onderliggende stilstand voortduurt."], "expected_eu_pushback": ["\"Geen politieke bandbreedte of tijd op de agenda naast defensie, energie en begroting.\"", "\"Geen nieuw EU-agentschap, geen extra Brusselse ambtenaren en geen nieuwe EU-begrotingslijn.\"", "\"Bevoegdheidsgrenzen (art. 48 & 153 VWEU): de EU mag nationale socialezekerheidsstelsels niet harmoniseren.\""], "how_model_relieves_brussels": ["Minder verantwoordelijkheid zonder echte bevoegdheid voor Brussel: 0 overdracht van nationale uitkerings- of belastingbevoegdheid en 0 nieuw EU-agentschap; uitvoering blijft 100% bij de 27 nationale vertaalpunten onder SOLVIT-status.", "Geen nieuw wetgevingsfront op 27 landen tegelijk: directe start via bestaande Benelux-rechtsgrond (art. 350 VWEU) en vrijwillige opschaling via nauwere samenwerking (art. 20 VEU / art. 326–334 VWEU).", "Volledig meeliften op lopende motoren: de Administratieve Commissie (DG EMPL E.2) vergadert al, ESSPASS 2030 wordt al ontwikkeld en kleine lidstaten financieren hun eenmalige adapter uit bestaand TSI- (Vo. 2021/240) en ESF+-budget (Vo. 2021/1057)."]}, "iso_protocol_spec": {"standard_name": "Open EU/ISO-JSON Vertaalprotocol voor Grensoverschrijdende Sociale Coördinatie", "purpose": "Vervangt honderden losse grensverbindingen door één open vertaalmodule op EESSI en ESSPASS 2030, zonder interne nationale IT-systemen te wijzigen.", "five_core_fields": [{"field_id": "1_premie_eenheden", "label": "Premie-gekoppelde EU-rekeneenheden", "description": "Gestandaardiseerde vastlegging van daadwerkelijk gewerkte en afgedragen tijdvakken per werkland. Zonder betaalde premie of arbeidsbijdrage ontstaan nul eenheden."}, {"field_id": "2_who_icf_functiecode", "label": "WHO-ICF medische functiecode", "description": "Objectieve beschrijving van lichamelijke of psychische restcapaciteit via de bestaande wereldwijde WHO-ICF-codering. Nationale medische dossiers blijven binnenslands."}, {"field_id": "3_eidas_esspass_vlag", "label": "eIDAS 2.0 / ESSPASS anti-double-dipping vlag", "description": "Eén pseudonieme, cryptografisch ondertekende ja/nee-statusvlag (ACTIVE_CLAIM_FLAG) die gelijktijdige dubbele loonvervangende claims in twee lidstaten direct blokkeert."}, {"field_id": "4_dac_crs_a1_kruischeck", "label": "DAC/CRS + digitale A1 kruisvalidatie", "description": "Automatische koppeling tussen de digitale A1-verklaring, opgebouwde eenheden en het werkende fiscale DAC/CRS-kanaal tegen brievenbusfirma's en schijnconstructies."}, {"field_id": "5_eurostat_koopkrachtindex", "label": "Begrensde Eurostat-koopkrachtindex", "description": "Koppeling aan de officiële Eurostat-prijspeilindex van het feitelijke woonland binnen afgesproken bandbreedtes, zodat koopkracht eerlijk en begrotingsneutraal blijft."}], "dual_flow_separation": {"administrative_flow": {"label": "Administratieve Flow (Direct & Realtime)", "description": "Loopt direct via de 27 nationale vertaalbureaus met SOLVIT-status (Aanbeveling 2013/461/EU). Zij vertalen nationale dossiers in het open EU/ISO-formaat en bewaken de 60/90-dagen escalatietrigger (HvJ EU C-134/18 Vester)."}, "financial_flow": {"label": "Geldstroom (Nationaal & Jaarlijkse Clearing)", "description": "Alle premies en belastingen blijven 100% binnen de eigen nationale schatkist. Alleen wanneer een grensdossier langer dan 60/90 dagen geblokkeerd blijft, schakelt de voorlopige uitbetaling in met één jaarlijkse 100% pro-rata clearing tussen de betrokken werklanden."}}}, "medical_protocol": {"title": "Het 3-Stappen Medisch Vertaalmodel (WHO ICD-11 → WHO-ICF → EU/ISO)", "summary": "Scheidt medische diagnose, functionele beperking en nationale uitkeringswetgeving in drie transparante stappen. Artsen krijgen nul extra administratie en nationale medische dossiers blijven altijd binnenslands.", "core_principle": "Geen enkel medisch dossier verlaat het land. Alleen een objectieve, taalonafhankelijke functiescore (0–4) reist mee via het nationale SOLVIT-vertaalbureau.", "layers": [{"layer_id": "laag_1_icd11", "layer_number": 1, "name": "Stap 1: Diagnose (WHO ICD-11)", "actor": "Behandelend ziekenhuis of specialist in het woon- of behandelland", "description": "De arts legt de diagnose en behandeling gewoon vast in het eigen ziekenhuisdossier en de eigen landstaal volgens de bestaande internationale WHO ICD-11-code. Dit levert nul extra papierwerk op voor de behandelend arts.", "data_boundary": "Blijft 100% binnen het eigen nationale medische dossier (AVG-veilig)."}, {"layer_id": "laag_2_who_icf", "layer_number": 2, "name": "Stap 2: Functionele Impact (WHO-ICF)", "actor": "Geaccrediteerde verzekerings- of keuringsarts in het woonland", "description": "Vertaalt het bestaande ziekenhuisverslag naar neutrale, taalonafhankelijke scores van 0 tot 4 op 12 vaste functiedomeinen (zoals mobiliteit, belasting, cognitie, zintuigen, uithouding en zelfzorg).", "data_boundary": "Enkel de 12 numerieke WHO-ICF-functiescores (0–4) worden vastgelegd in het open EU/ISO-bericht."}, {"layer_id": "laag_3_eu_iso_table", "layer_number": 3, "name": "Stap 3: Nationale Vertaaltabel (EU/ISO)", "actor": "Nationaal vertaalbureau met SOLVIT-status", "description": "Koppelt de objectieve WHO-ICF-functiescores via een vooraf gepubliceerde nationale vertaaltabel automatisch aan eigen wettelijke drempels (zoals een arbeidsongeschiktheidspercentage of zelfredzaamheidspunten).", "data_boundary": "Elke lidstaat bepaalt zelf zijn eigen wettelijke drempels en vergoedingsregels."}], "score_scale": ["0: Geen beperking (0–4%)", "1: Lichte beperking (5–24%)", "2: Matige beperking (25–49%)", "3: Ernstige beperking (50–95%)", "4: Volledige beperking (96–100%)"], "twelve_domains": ["1. Mobiliteit en verplaatsing (lopen, staan, traplopen, vervoer)", "2. Fysieke belasting en draagkracht (tillen, bukken, houding)", "3. Fijnmotoriek en handfunctie (grijpen, typen, precisiewerk)", "4. Uithoudingsvermogen en herstel (duurbelasting per dag/week)", "5. Energiehuishouding en vermoeidheid (structurele belastbaarheid)", "6. Zintuiglijke functies (zien, horen, evenwicht)", "7. Cognitie en concentratie (geheugen, aandacht, probleemoplossing)", "8. Communicatie en begrip (spreken, lezen, prikkelverwerking)", "9. Psychische belastbaarheid en stressregulatie (werkdruk, prikkels)", "10. Zelfzorg en dagelijkse verrichtingen (wassen, kleden, medicatie)", "11. Dagstructuur en zelfstandig huishouden (planning, mobiliteit thuis)", "12. Noodzaak voor hulpmiddelen of werkplekaanpassing"], "equality_safeguard": {"title": "Dubbele Gelijkheidswaarborg (Geen Doktershoppen & Geen Afschuiven)", "pillars": ["Openbare WHO-ICF-richtlijn: alle 27 lidstaten hanteren dezelfde transparante scoringsdefinities (0–4) op de 12 vaste domeinen.", "Automatische digitale steekproefcontrole (peer review): boven een vast grensbedrag controleert een onafhankelijke arts uit het betalende werkland de onderbouwing van de WHO-ICF-score.", "Bindende gezamenlijke artsencommissie: bij verschil van inzicht tussen woonland en werkland geldt binnen het nationale bemiddelingsnetwerk een wettelijke antwoordplicht binnen vaste termijn met automatische bestuurlijke escalatie voor de clearing."]}}, "four_safeguards": [{"lock_id": "1_financieel_slot", "number": "1", "category": "Financieel slot", "title": "Automatische 60/90-Dagen Voorschotklep & Vertragingsprikkel", "mechanism": "Zodra een grensdossier langer dan 60 tot 90 dagen vastzit, schakelt automatisch een voorlopig voorschot in op basis van reeds opgebouwde premie-eenheden (conform HvJ EU C-134/18 Vester). Bij de jaarlijkse pro-rata clearing worden aantoonbare administratieve vertragingskosten doorbelast aan de instantie die de stilstand veroorzaakte.", "prevents": "Voorkomt dat een gezin met opgebouwde premiejaren maandenlang op € 0,00 inkomen valt en maakt bestuurlijk rekken financieel onaantrekkelijk."}, {"lock_id": "2_menselijk_slot", "number": "2", "category": "Menselijk slot", "title": "1 Uniforme WHO-ICF-Status & 1 Aanspreekpunt", "mechanism": "De erkende WHO-ICF-functiescore geldt via één nationaal aanspreekpunt gelijktijdig als herkenbare basis voor zorgtoegang, hulpmiddelen, de Europese Gehandicaptenkaart/ESSPASS 2030 en inkomensbescherming.", "prevents": "Heft het statusvacuüm op waarin een chronisch zieke of gehandicapte burger in het ene land wel erkend wordt maar aan de andere kant van de grens opnieuw zonder status staat."}, {"lock_id": "3_institutioneel_slot", "number": "3", "category": "Institutioneel slot", "title": "Verplichte Ontvangstbevestiging, Tijdstempel & 14-Dagen Escalatie", "mechanism": "Elke grensaanvraag krijgt automatisch een digitale ontvangstbevestiging met cryptografische tijdstempel. Na 14 dagen zonder inhoudelijke actie escaleert het dossier automatisch naar het nationale SOLVIT-vertaalbureau.", "prevents": "Keert de bewijslast om van de kwetsbare burger naar de betrokken overheidsinstanties, zodat stille foutcodes (zoals EESSI-code 5124) nooit meer anderhalf jaar onzichtbaar blijven."}, {"lock_id": "4_politiek_slot", "number": "4", "category": "Politiek slot", "title": "Anonieme Kwartaal-Knelpuntenradar voor Parlementen", "mechanism": "Het vertaalnetwerk genereert elk kwartaal een volledig geanonimiseerd overzicht van terugkerende botsende wetsartikelen en wachttijden per landsgrens, rechtstreeks gericht aan nationale parlementen en de Administratieve Commissie.", "prevents": "Voorkomt dat structurele wetgevingslekken verdwijnen in individuele klachtdossiers en geeft wetgevers objectieve stuurdata zonder nieuwe Brusselse bevoegdheid."}], "closed_loopholes": [{"id": "bruto_netto_belastinggrens", "title": "1. Bruto-Netto Belastinggrens", "problem": "Verschillende belastingtarieven tussen woon- en werkland kunnen discussie geven over hoeveel een werkland precies moet verrekenen.", "solution": "De jaarlijkse interstatelijke clearing gebeurt altijd strikt op de bruto opgebouwde waarde van de EU-eenheden. De netto belastingheffing op de uitkering blijft 100% geregeld door bestaande bilaterale belastingverdragen zonder één fiscale regel te wijzigen."}, {"id": "overgangsrecht", "title": "2. Strak Overgangsrecht (Geen Terugwerkende Openbreking)", "problem": "Lidstaten vrezen onbeheersbare financiële claims als decennia aan afgesloten grensdossiers met terugwerkende kracht zouden worden heropend.", "solution": "De parallelle baan geldt uitsluitend voor nieuwe grensdossiers en aantoonbaar actieve, onopgeloste blokkades vanaf de datum van inwerkingtreding. Afgesloten dossiers uit het verleden blijven juridisch dicht."}, {"id": "medische_second_opinion", "title": "3. Bindende Medische Second Opinion (WHO-ICF)", "problem": "Wanneer woonland en werkland van mening verschillen over de mate van arbeidsongeschiktheid, kan een dossier opnieuw maandenlang vastlopen.", "solution": "Bij verschil van inzicht over de WHO-ICF-functiecode volgt via het bemiddelingsnetwerk een verplichte gemotiveerde herbeoordeling binnen vaste termijn met bestuurlijke escalatie. De uitkomst is bindend voor de clearing en voorkomt zowel doktershoppen als willekeurige afwijzing."}], "audio_scripts_nl": {"diagram_rode_lijn_eigenheid": {"title": "Gesproken toelichting: De Rode Lijn van Eigenheid", "script": "Dit schema toont vier concentrische kaders rondom het driegeneratieverhaal: binnenin de mens met eigen geschiedenis, daaromheen de regio met eigen talen en tradities, vervolgens het land met eigen wetten en kas, en daarbuiten de Unie met vrij verkeer. Een rechte doorlopende lijn snijdt dwars door alle vier de kaders als symbool voor de parallelle stroom die mensen en landen verbindt zonder iemands eigenheid te wissen."}, "diagram_pleisters_vs_parallel": {"title": "Gesproken toelichting: Pleisters versus Parallelle Stroom", "script": "Links in beeld ziet u zes landen die via een wirwar van gestippelde lijnen honderden losse grensverbindingen en pleisters vormen, wat leidt tot stilstand. Rechts ziet u precies dezelfde zes landen, ieder aangesloten via één korte vaste lijn op één centrale open vijfvelden ISO-rail zonder machtsoverdracht."}, "diagram_dubbele_stroom": {"title": "Gesproken toelichting: Dubbele Stroom van het Voorstel", "script": "Dit schema splitst het grensverkeer in twee gescheiden sporen. Het bovenste spoor verwerkt rechtstreeks via nationale SOLVIT-punten de vijf ISO-velden en de voorschotklep na zestig tot negentig dagen. Het onderste stippenspoor toont dat de geldstroom volledig binnen elke eigen schatkist blijft, met één jaarlijkse bruto verrekening tussen staten."}, "diagram_nl_be_kernvergelijking": {"title": "Gesproken toelichting: Drie Nationale Families vs. EU-Personeelsmodel", "script": "Dit overzicht vergelijkt de drie nationale stelselfamilies in Europa: zeventien Bismarck-landen, twee Beveridge-landen en acht hybride landen: met de bewezen rekenlogica van het EU-personeelsmodel JSIS en PSEO. Mobiele burgers nemen opgebouwde rechten mee naar hun woonland tegen officiële koopkrachtcorrectie, terwijl nationale wetten, belastingen en kassen ongemoeid blijven."}, "diagram_dac_crs_vs_eessi_5124": {"title": "Gesproken toelichting: Datastroom Fiscaal (DAC/CRS) versus Sociaal (EESSI 5124)", "script": "De bovenste balk voor fiscaal verkeer onder DAC en CRS loopt volledig door op honderd procent automatische jaarlijkse uitwisseling: geld innen werkt zonder moeite. De onderste gearceerde balk voor sociaal verkeer via EESSI blijft gedurende anderhalf jaar steken op nul verzonden berichten met foutcode 5124, waardoor bescherming stilvalt terwijl vaste lasten doorlopen."}, "diagram_eu27_buurlanden_brug": {"title": "Gesproken toelichting: EU-27 Kaart met Vlaggen, Gewesten en Kleinstaten", "script": "Bovenaan ziet u de interactieve kaart van alle zevenentwintig EU-lidstaten met hun eigen vlaggen en gestippelde interne gewestgrenzen, aangevuld met alle vijf Europese kleinstaten: Andorra, Liechtenstein, Monaco, San Marino aan de Adriatische zijde en Vaticaanstad in Rome. Met de knoppen boven de kaart zet u gewestgrenzen of vlaggen naar wens aan of uit voor maximale rust en leesbaarheid. Zodra u een land of kleinstaat aanklikt, toont het detailpaneel de nationale vlag, de eigen gewesten of deelstaten, de geldende wetten en dekking, terwijl de buurlandvergelijker laat zien hoe landen kunnen samenwerken met behoud van eigen talen en tradities."}, "diagram_vier_structurele_sloten": {"title": "Gesproken toelichting: De Vier Structurele Waarborgen en Bruto Verrekening", "script": "Op deze kaart staan vier vaste waarborgen en drie dichtgemaakte juridische lekken onder elkaar. Eén: de automatische voorschotklep na zestig tot negentig dagen voorkomt nul-inkomen. Twee: één uniforme WHO-ICF-status via één aanspreekpunt. Drie: een digitale tijdstempel met escalatie na veertien dagen. Vier: een anonieme kwartaalradar voor parlementen."}, "diagram_medische_vertaalmodule": {"title": "Gesproken toelichting: 3-Stappen Medisch Vertaalschema", "script": "Van links naar rechts toont dit schema drie gescheiden vakken. In stap één noteert het eigen ziekenhuis de diagnose volgens WHO ICD-11 in de eigen taal zonder extra werk. In stap twee vertaalt de woonlandarts dat naar twaalf taalneutrale WHO-ICF-functiedomeinen op een schaal van nul tot vier. In stap drie past het nationale vertaalpunt hierop uitsluitend zijn eigen wettelijke drempel toe met steekproefcontrole."}, "diagram_familieverhaal_waterval": {"title": "Gesproken toelichting: Feitelijke Kettingreactie in het Gezinsdossier", "script": "Dit overzicht beschrijft de feitelijke uitgangssituatie na ruim twintig jaar premieafdracht in België en hoofdverblijf in Nederland. Vijf behandelende artsen en ziekenhuizen bevestigen de ernstige medische uitval, maar door anderhalf jaar stilstand op EESSI onder code 5124 viel het gezinsinkomen op nul euro terwijl de woonlasten in Nederland doorliepen."}, "diagram_drie_standpunten_wisselaar": {"title": "Gesproken toelichting: Drie Invalshoeken op Dezelfde Grens", "script": "Drie kaarten naast elkaar belichten hetzelfde dossier vanuit de burger, nationale overheden en Europa. Elke uitvoeringsdienst past zijn eigen landelijke regels correct binnen de eigen koker toe, terwijl onderbemande grensloketten vastlopen zonder beslissingsbevoegdheid en parlementen een structureel coördinatielek constateren."}, "diagram_kernrechten_wegwijzer": {"title": "Gesproken toelichting: Overzicht van Ruim Vijftien Wettelijke Regelingen", "script": "Onder de filterbalk ziet u ruim vijftien Belgische en Nederlandse regelingen met hun actuele dossierstatus: Actief, Lopend, Aangevraagd, Vastgelopen of Afgesloten. Per kaart leest u welke uitvoerder bevoegd is en waarom rechten bij zorg, uitkering of gezinstoeslagen aan de grens wel of niet doorgaan."}, "eu_double_standard_flags": {"title": "Gesproken toelichting: Eigen regels en gewesten versus één enkel hokje", "script": "Dit vlaggen-tweeluik zet de nationale en regionale werkelijkheid tegenover de Europese aanpak. Links ziet u voorbeelden uit zes lidstaten met hun eigen gewesten: Nederland met Zeeland, België met Vlaanderen en Wallonië, Frankrijk met de Elzas en Île-de-France, Italië met Lombardije, Duitsland met Beieren en Spanje met Catalonië. Rechts is één enkel uniform EU-stelsel doorgekruist: alle zevenentwintig lidstaten kozen er bewust voor om onder één gezamenlijke vlag elk hun eigen vlaggen, regels, talen en tradities te behouden. Onderaan blijkt de dubbele maat: als een land zijn eigen identiteit met al zijn historische bagage mag behouden binnen Europa, dan mag een mens die niet in één enkel hokje past of in meerdere plaatsen tegelijk thuishoort dat zeker ook vrij kiezen. De parallelle weg biedt die aansluiting zonder enig land te vragen zijn eigen regels op te geven."}, "eu_sociology_roots": {"title": "Gesproken toelichting: Oude deelstaten, streekgroepen en menselijke trek", "script": "Landen als Frankrijk en Italië zijn niet uit één stuk ontstaan, maar groeiden uit losse deelstaten, families en lokale gemeenschappen met eigen wortels, talen en tradities die bij elkaar bleven omdat het klikte. Die streekverschillen leven nog volop: denk aan de Elzas in Frankrijk, Noord-Italië zoals Lombardije tegenover het Zuiden, Vlaanderen tegenover Wallonië, Beieren en Catalonië, precies zoals Europeanen dat kennen uit het dagelijks leven en films als Bienvenue chez les Ch'tis en Benvenuti al Sud. Tegelijk bewegen mensen over grenzen heen al sinds mensenheugenis, terwijl moderne nationale kassen en wetboeken ooit zijn ontworpen voor stilstaande groepen binnen vaste grenzen."}, "diagram_tijdpad_esspass": {"title": "Gesproken toelichting: Realisatieroute 2027–2030+ zonder verdragswijziging", "script": "Dit tijdpad toont drie opeenvolgende stappen van links naar rechts. In fase een, in tweeduizendzesentwintig en tweeduizendzevenentwintig, starten Nederland en België direct een proeftuin via artikel driehonderdvijftig van het Verdrag met hun nationale SOLVIT-punten en bestaande fiscale kruiscontrole. In fase twee sluiten belangstellende buurlanden vrijwillig aan via nauwere samenwerking zonder te wachten op een veto van zevenentwintig staten. In fase drie rond tweeduizenddertig sluiten de vijf open ISO-velden en de WHO-ICF-functiescore aan op de Europese ESSPASS-portemonnee."}, "docC_fig1": "Schema 1: Twee afgesloten nationale stelsels binnen één Unie. Twee buurlanden binnen één Europese Unie sluiten hun deuren hermetisch voor elkaar. Het gezin zit precies in de knel tussen twee starre systemen. Op deze eerste afbeelding zie je hoe dat mechanisme visueel werkt. Binnen het grote kader van de Europese Unie liggen twee afgesloten nationale cellen: links in het rood de Cel België als werkland, met het ziekenfonds C M en de fiscus. Rechts in het blauw ligt de Cel Nederland als woonland, met het uitkeringsorgaan U W V en het CAK. Beide cellen dragen een positieve lading op hun buitenwand en stoten elkaar af. Precies in de smalle ruimte tussen die twee muren zit het gezin, vader, moeder en kind, gekneld. België zegt: geen uitkering zonder woonplaats in België. Nederland zegt: wij zijn niet bevoegd want u werkte in België. Onderaan de afbeelding zie je drie verbindingsbuizen die onder de grens door lopen. Buis één, de belastingdata, is groen en staat wagenwijd open: zodra er belasting geheven moet worden, stroomt de data automatisch. Buis twee, de zorgpolis S072, is oranje en wordt halverwege dichtgeknepen. En buis drie, het medisch en sociaal dossier, is rood en zit met twee kruisen volledig op slot, waardoor de zieke burger zelf zevenhonderd gram papier over de grens moet dragen. De tabel onder de afbeelding vat dit contrast samen. Waar de brief op de mat belooft dat je als E U burger in beide lidstaten beschermd bent, sluiten in werkelijkheid beide systemen de deur zodra je in het ene land woont en in het andere werkt. Waar de overheid beweert dat gegevens digitaal worden uitgewisseld, stroomt alleen de belastingheffing automatisch en bestaat het medisch dossier voor het buurland niet. En waar men adviseert om naar het loket in het woonland te gaan, wijzen beide landen in de praktijk permanent naar elkaar.", "docC_fig2": "Schema 2: Twee ritmes die op elkaar botsen. België en Nederland draaien op een andere administratieve klok en meten met een andere lat. Het gezin zit precies op het breukvlak. Op de afbeelding zie je aan de linkerkant twee grote golven die tegen elkaar in bewegen: bovenaan de rode Belgische golf van het werkland, en onderaan de blauwe Nederlandse golf van het woonland. Omdat beide stelsels een ander ritme volgen, ontstaan er in het midden vier harde breuklijnen die aan de rechterkant van de afbeelding op een rij staan. Breuklijn één is de eerste ziektedag: België telt vanaf de ziekenhuisopname op 11 april, terwijl Nederland pas telt na dertig dagen gewaarborgd loon op 11 mei. Gevolg: een gat van precies één maand waardoor de Nederlandse W I A aanvraag direct wordt afgewezen. Breuklijn twee is de wachttijd: België hanteert honderdtachtig dagen wachttijd en Nederland honderdvier weken, waarbij zowel het Belgische ziekenfonds als het Nederlandse U W V weigeren om de gewerkte jaren uit beide landen bij elkaar op te tellen. Breuklijn drie is de medische meetlat: de overheidsarts kent 8 punten toe voor de handicap, terwijl de belastingdienst pas vanaf 9 punten fiscaal voordeel toekent, en de gemeente Hulst een Nederlandse loopnorm eist die niet in het Belgische attest staat. Breuklijn vier is het betaalritme: het Belgische onderwijsloon wordt op de laatste werkdag van de maand gestort, maar het Nederlandse incassosysteem schrijft halverwege de maand op de vijftiende af en blokkeert bij één mislukte poging direct de vervoerspas. De tabel onder de afbeelding laat het resultaat zien: achter formele afwijzingen over referteperiodes, peildata en openstaande ritbijdragen gaat een systeem schuil dat ruim 20 jaar loopbaan uitwist en een burger straft omdat twee buurlanden een andere kalender hanteren.", "docC_fig3": "Schema 3: Vijf behandelaars zien het lichaam, twee loketten zien het papier. Vijf artsen in twee landen onderzoeken het lichaam en zien dezelfde zware schade. Twee administratieve artsen beslissen op papier het tegendeel. Op de afbeelding zie je een grote, scheefgezakte weegschaal. Op de linkerschaal staat de patiënt, omringd door vijf groene cirkels van de behandelende zorgverleners die het lichaam daadwerkelijk hebben geopereerd, verzorgd en onderzocht: ziekenhuis Vitaz, het Universitair Ziekenhuis Gent, de vaste huisarts, de Nederlandse thuiszorg ZorgSaam en schoentechnoloog Orthovano. Zij stellen allemaal dezelfde fysieke feiten vast: amputaties, blindheid aan één oog en chronische wondzorg. Toch wordt deze linkerschaal omhoog geduwd. Op de rechterschaal liggen namelijk twee zware rode stempelblokken die de weegschaal volledig naar beneden trekken. Blok één is de adviserend arts van het ziekenfonds C M, die de patiënt nooit fysiek heeft gezien maar op papier tot arbeidsgeschikt oordeelt. Blok twee is de keuringsarts van de overheid, die ondanks alle verslagen stopt op 8 van de vereiste 9 punten. Twee formulieren wegen in het systeem zwaarder dan vijf behandelende artsen. In de tabel onder de plaat zie je die tegenstelling terug: op papier heet het dat je niet arbeidsongeschikt bent of één punt tekortkomt, maar achter de muur wint een bureaucratische rekenformule van de tastbare medische werkelijkheid en wordt medische erkenning geweigerd zodra er geen uitkering tegenover staat.", "docC_fig4": "Schema 4: Hoe één ontbrekend vinkje zes deuren op slot gooit. Eén leeg veld in een centrale databank veroorzaakt een grensoverschrijdende kettingreactie. Zes deuren vallen tegelijk in het slot. Op de afbeelding zie je twee rijen met vallende dominostenen: bovenaan de Belgische keten en onderaan de Nederlandse keten. In de bovenste rij staat links de rode startsteen van België: op 31 juli 2025 wist het ziekenfonds C M het ziektevinkje in de centrale Kruispuntbank van de Sociale Zekerheid. Die ene steen tikt vier witte dominostenen achter elkaar omver: steen één zet het ziektegeld op nul euro; steen twee verhoogt het eigen remgeld met zevenhonderdvijftig euro per jaar omdat de verhoogde tegemoetkoming wegvalt; steen drie blokkeert de sociale toeslag op het Groeipakket; en steen vier blokkeert de automatische belastingvrijstelling voor invaliditeit. Vier sluitingen in België door één gewist vinkje. Daaronder zie je in het blauw de Nederlandse dominorij. De startsteen is hier het CAK, dat weigert om de verplichte grensarbeiderspolis aan te vinken in het Nederlandse verzekerdenregister. Die steen gooit direct steen vijf en zes omver: de Dienst Toeslagen zet de zorgtoeslag op nul euro, en de gemeente Hulst wijst de bijzondere bijstand af en wist de aanvraag na drieënzeventig dagen. De tabel onder de afbeelding laat zien hoe dit aan de voordeur klinkt: elke dienst stuurt een eigen afwijzingsbrief over inkomensgrenzen of ontbrekende registraties, terwijl ze in werkelijkheid allemaal blindelings dezelfde twee lege databasevelden kopiëren.", "docC_fig5": "Schema 5: De waterval: hoe bestuurlijke stilstand een gezinslast wordt. Wanneer de overheid weigert te beslissen, vangt de bankrekening de klap op. De commerciële markt neemt het gat over tegen rente en sancties. De afbeelding toont deze financiële kettingreactie van links naar rechts in drie kolommen. In de linkerkolom zie je vier gesloten rode kranen die allemaal nul euro opleveren: het loon van de vader stopt na de uitval, de ziekte uitkering bij de C M staat op nul, de W I A uitkering bij het U W V staat op nul, en de zorgtoeslag en bijzondere bijstand staan op nul. Daaronder staat slechts één groene kraan die nog openstaat: het onderwijsloon van de moeder en het basisbedrag van de kinderbijslag, die het gezin ternauwernood overeind houden. In de middelste kolom zie je het gevolg voor de gezamenlijke bankrekening: het waterpeil zakt ver onder de rode nulgrens naar een negatief saldo van min 6708 euro aan roodstand en creditcardschuld bij de I N G bank, plus min 2418 euro en 53 cent aan achterstand bij energieleverancier Vattenfall, samen ruim 9126 euro onder nul. Vanuit dat leeggelopen reservoir lopen drie dikke pijlen naar de rechterkolom, de commerciële overname: doorlopende medische kosten van meer dan veertienhonderd euro voor niet vergoede oogzorg, een verplichte kredietaflossing van 286 euro en 55 cent per maand bij de I N G waarbij de roodstand direct wordt vernietigd en het waterbedrijf storneert, én incassobureau Flanderijn dat 516 euro aan incassokosten oplegt terwijl netbeheerder Stedin met afsluiting van energie dreigt. De tabel eronder vat de menselijke prijs samen: het gezin betaalt rente en incassoboetes over een schuld die rechtstreeks is ontstaan doordat overheidsdiensten hun wettelijke uitkeringen vasthouden.", "docC_fig6": "Schema 6: Dezelfde muur in twee talen: C M tegenover CZ en RVA tegenover U W V. Aan weerszijden van de grens leiden gescheiden nationale procedures steeds tot exact dezelfde blokkade voor de burger. De Europese digitale snelweg blijft leeg. Op deze afbeelding zie je twee hoge muren die symmetrisch tegenover elkaar staan. Links staat de rode Belgische muur van ziekenfonds C M en arbeidsbureau RVA; rechts staat de blauwe Nederlandse muur van zorgverzekeraar CZ en uitkeringsinstantie U W V. Als je de drie blokken in beide muren met elkaar vergelijkt, zie je precies dezelfde logica in twee talen. Op de eerste rij betaalt de C M in België wél de ziekenhuisoperaties, maar weigert zij de uitkering en het invaliditeitsattest; precies zo betaalt CZ in Nederland wél de thuiszorg aan huis, maar weigert zij het noodzakelijke ziekenvervoer naar het ziekenhuis. Op de tweede rij weigert de Belgische RVA om de Nederlandse werkmaanden in te lezen met het argument wij zijn alleen zender; precies zo telt ruim twintig jaar Belgische loopbaan in de Nederlandse beoordeling niet mee en honderdzesentwintig verslagen van de thuiszorg. Op de derde rij eist België een C4 ontslagbewijs uit de privésector dat voor een vastbenoemde leerkracht niet bestaat; precies zo eist CZ in Nederland een gezichtsveldonderzoek dat het Belgische ziekenhuis niet uitvoert. Helemaal onderaan de plaat loopt een zwarte tweebaansweg: de Europese digitale datasnelweg Essie. Op die snelweg staat een groot rood verkeersbord met de uitkomst van het A V G onderzoek uit september en oktober 2026: nul geslaagde berichten over achttien maanden tijd, formeel bevestigd via de zesmaands D P O audit tot oktober tweeduizendzesentwintig. De tabel onder de plaat bevestigt dit: terwijl elke brief beweert dat de uitwisseling automatisch via Essie verloopt, bewijzen de logboeken dat de snelweg volledig verlaten is.", "kaart_lokaal_nlbe_uitleg": "Oriëntatiekaart: Waar wonen, werk, zorg en drie generaties samenkomen. Aan de linkerzijde ziet u het dagelijkse grensgebied tussen Zeeuws-Vlaanderen in Nederland, links gearceerd, en Vlaanderen in België, in effen tint, gescheiden door de volle rijksgrens onder de Westerschelde. Het gezin woont rechtmatig in Paal bij Graauw in de gemeente Hulst, terwijl werk, school, geboorte en academische zorg zich pal over de grens bevinden in Sint-Niklaas, Antwerpen-Wilrijk en het UZ Gent. Aan de rechterzijde ziet u hoe die grensoverschrijdende mobiliteit over drie generaties heen ontstond: vanuit Vertova in Lombardije en Bondy bij Parijs, via Sélestat en Colmar in de Elzas, naar Antwerpen en uiteindelijk naar Paal in Zeeuws-Vlaanderen."}, "audio_scripts_en": {"diagram_rode_lijn_eigenheid": {"title": "Spoken Explanation: The Red Thread of Distinct Identity", "script": "This diagram draws four concentric frames around the three-generation story: the individual inside, the region with its languages and traditions, the nation with its own laws and treasury, and the Union enabling free movement. A single solid horizontal track cuts through all four frames, connecting citizens across borders without erasing any level of identity."}, "diagram_pleisters_vs_parallel": {"title": "Spoken Explanation: Sticking Plasters vs. Parallel Track", "script": "On the left panel, six national blocks are tangled in dashed lines representing hundreds of bilateral treaties and sticking plasters that end in deadlock. On the right panel, the same six national blocks remain unchanged and link with a single short solid line each to one open five-field ISO rail without power transfer."}, "diagram_dubbele_stroom": {"title": "Spoken Explanation: Dual Flow of the Proposal", "script": "This diagram separates cross-border administration from domestic money. The upper solid track moves five open ISO fields in real time via domestic SOLVIT offices with a sixty-to-ninety-day advance trigger. The lower dashed track keeps tax revenue and contributions inside national treasuries with one annual gross pro-rata clearing."}, "diagram_nl_be_kernvergelijking": {"title": "Spoken Explanation: Three National Families vs. EU Staff Benchmark", "script": "This comparison sets all three EU-27 welfare traditions: seventeen Bismarck, two Beveridge, and eight Hybrid states: beside the operational arithmetic of the EU staff schemes JSIS and PSEO. Mobile workers carry earned units weighted by Eurostat purchasing-power coefficients while national tax laws and treasuries remain intact."}, "diagram_dac_crs_vs_eessi_5124": {"title": "Spoken Explanation: Fiscal Pipeline (DAC/CRS) vs. Social Deadlock (EESSI 5124)", "script": "The top solid bar for fiscal DAC and CRS exchange runs automatically every year at one hundred percent delivery, proving revenue collection works across borders. Below it, the dashed patterned bar for social security under EESSI stays stalled at zero messages over one and a half years on error code 5124, leaving household protection frozen."}, "diagram_eu27_buurlanden_brug": {"title": "Spoken Explanation: EU-27 Map with Flags, Regions and Microstates", "script": "At the top is the interactive map of all twenty-seven EU Member States displaying their national flags and dotted internal regional borders, alongside all five European microstates: Andorra, Liechtenstein, Monaco, San Marino on the Adriatic coast and Vatican City in Rome. The toggle buttons above the map let any visitor show or hide regional boundaries and flags for a calm or detailed view. Selecting any country or microstate opens its national flag, distinct regions or federal states, domestic rules and local confirmations, while the neighbour comparator illustrates parallel cooperation preserving each nation's languages and traditions."}, "diagram_vier_structurele_sloten": {"title": "Spoken Explanation: Four Structural Safeguards and Gross Clearing", "script": "Four numbered safeguard cards and three closed loopholes work together below: first, the automatic sixty-to-ninety-day advance valve preventing zero income; second, one unified WHO-ICF status and single desk; third, a cryptographic timestamp with fourteen-day SOLVIT escalation; and fourth, an anonymous quarterly bottleneck radar for parliaments."}, "diagram_medische_vertaalmodule": {"title": "Spoken Explanation: Three-Step Medical Translation Flow", "script": "From left to right, three separated boxes protect patient privacy and domestic law. Step one records WHO ICD-11 diagnoses inside the treating hospital in its own language with zero extra work. Step two scores functional impact across twelve WHO-ICF domains from zero to four. Step three applies each state's own statutory threshold with audit peer review."}, "diagram_familieverhaal_waterval": {"title": "Spoken Explanation: Empirical Household Cascade", "script": "After more than twenty years of social contributions in Belgium while living in the Netherlands, five treating doctors confirmed severe physical impairment. Because EESSI recorded zero messages for one and a half years on error code 5124, household income fell to zero euros while local living expenses continued."}, "diagram_drie_standpunten_wisselaar": {"title": "Spoken Explanation: Three Perspectives on the Same Border", "script": "Three side-by-side cards view the same empirical evidence through citizen, national authority, and European eyes. Each national desk follows domestic law inside its own silo, while understaffed frontline border desks act as a buffer without authority to unlock stagnant files."}, "diagram_kernrechten_wegwijzer": {"title": "Spoken Explanation: Over Fifteen Statutory Entitlements", "script": "Below the filter bar are more than fifteen Dutch and Belgian entitlements categorized by live dossier status: Active, Ongoing, Requested, Stalled, or Closed. Selecting filters shows which authority handles each claim and why cross-border coordination succeeds or stalls."}, "eu_double_standard_flags": {"title": "Spoken Explanation: Distinct rules and regions versus one single box", "script": "This flags diptych places national and regional reality side by side with the European arrangement. On the left you see examples from six Member States with their regions: the Netherlands with Zeeland, Belgium with Flanders and Wallonia, France with Alsace and Île-de-France, Italy with Lombardy, Germany with Bavaria and Spain with Catalonia. On the right, a single uniform box is crossed out: all twenty-seven Member States deliberately kept their own flags, laws, languages and traditions beneath one common flag. At the bottom stands the double standard: if a country may keep its own identity with all of its historical baggage within Europe, then a human being who does not fit into a single box or who belongs in several places at once may certainly choose that freely too. The parallel track provides that coverage without altering any domestic system."}, "eu_sociology_roots": {"title": "Spoken Explanation: Historic sub-states, regional groups and timeless movement", "script": "Countries like France and Italy did not emerge as uniform blocks; they grew historically from separate principalities, families and local communities with distinct roots, languages and traditions who stayed together because their bond worked. Those regional identities remain alive across Europe: Alsace in France, northern regions like Lombardy versus southern Italy, Flanders and Wallonia, Bavaria and Catalonia, familiar to every citizen from daily life and films such as Bienvenue chez les Ch'tis and Benvenuti al Sud. At the same time, human movement across valleys and borders has existed since time immemorial, while modern national treasuries and legal codes were built for stationary populations inside fixed frontiers."}, "diagram_tijdpad_esspass": {"title": "Spoken Explanation: Implementation Roadmap 2027–2030+", "script": "This timeline moves from left to right across three steps requiring zero treaty reform. In Phase one, 2026 to 2027, the Netherlands and Belgium test the open 5-field EU/ISO translation adapter through national SOLVIT offices and DAC/CRS checks under Article 350 TFEU. In Phase two, 2027 to 2028, willing neighbouring countries join voluntarily through enhanced cooperation without waiting for a unanimous veto. In Phase three, by 2030, verified contribution units, the WHO-ICF functional score and the anti-double-dipping flag plug straight into the European Social Security Pass wallet."}}, "search_index": [{"title": "Start: Cross-Border Systems Audit & Eight Levels", "cat": "Page", "path": "index.html", "desc": "Entry point for the Eight Levels European synthesis and the NL–BE Field Audit (1,200+ records, 75+ authorities)."}, {"title": "Eight Levels, One Mechanism (Interactive Zoom)", "cat": "Theory", "path": "eu/patterns.html", "desc": "Interactive zoom from 0 metres to 10,000 kilometres with European maps, 87 flags, and 7 practical BOTH/AND steps."}, {"title": "Scale 1 (0 m): Workfloor & Automated Forms", "cat": "Scale 1", "path": "eu/patterns.html#scale-1", "desc": "Why portal checklists hide the wall and why a mandatory human override unlocks it."}, {"title": "Scale 2 (5 m): Split Desks & Ticket Bouncing", "cat": "Scale 2", "path": "eu/patterns.html#scale-2", "desc": "Desk A vs Desk B closed loops and the warm-handoff case transfer."}, {"title": "Scale 3 (50 m): Municipality & Town Borders", "cat": "Scale 3", "path": "eu/patterns.html#scale-3", "desc": "Why adapted transport, home care, and schools stop at municipal borders."}, {"title": "Scale 4 (5 km): Regions, CBS/Statbel & The Double Paradox", "cat": "Scale 4", "path": "eu/patterns.html#scale-4", "desc": "12 Dutch provinces (CBS), 10 Belgian provinces (Statbel 1961 ban), and 6 split border regions."}, {"title": "Scale 5 (100 km): National Silos & EU-27 Internal Zones Map", "cat": "Scale 5", "path": "eu/patterns.html#scale-5", "desc": "4 interactive pillars, Human vs Material table, and 5 EU-27 internal zones (Single Market, Benelux, Schengen 25, Eurozone 21, Opt-Outs)."}, {"title": "Scale 6 (1,000 km): EU vs United States & Five Microstates", "cat": "Scale 6", "path": "eu/patterns.html#scale-6", "desc": "Settlers vs Movers, 4-pillar US/EU comparison, transatlantic friction, and Andorra, Monaco, San Marino, Liechtenstein & Vatican City."}, {"title": "Scale 7 (2,500 km): Europe's Outer Ring & Switzerland Mini-Lab", "cat": "Scale 7", "path": "eu/patterns.html#scale-7", "desc": "Fixed Outer-Ring map (Norway, Iceland, Liechtenstein, Switzerland, UK, Montenegro, Kosovo, microstates) and 26 Swiss cantons."}, {"title": "Scale 8 (10,000 km): 193 UN States & Seven Practical BOTH/AND Steps", "cat": "Scale 8", "path": "eu/patterns.html#scale-8", "desc": "Planetary scale across 193 UN countries, the single BOTH/AND hinge diagram, and 7 legally feasible steps."}, {"title": "EU-Nomad 2030 (Practical Proposal)", "cat": "In Practice", "path": "eu/proposal.html", "desc": "Three 2030 building blocks: Digital Wallet & Pass advance valve, 12-domain functional score, and veto-free Benelux pilot."}, {"title": "EU-27 Hotspots & Financing Families (Interactive Map)", "cat": "In Practice", "path": "eu/countries.html", "desc": "Interactive Eurostat vector map of 27 EU states, 88 major regions, 5 microstates, and 10 border corridors A–J."}, {"title": "Eight Levels, One Mechanism: Visual A4 PDF", "cat": "PDF", "path": "downloads/en/Eight_Scales_One_Mechanism_EU.pdf", "desc": "Downloadable 10-page visual A4 synthesis monograph (1429 KB) under CC-BY-4.0."}, {"title": "Contact, Colophon, Methodology & Privacy", "cat": "Transparency", "path": "contact.html", "desc": "Independent research colophon, methodology (1,200+ records, 75+ authorities), cookieless GoatCounter privacy disclosure, and human-verified contact form."}, {"title": "PDF Briefs & Open-Science Library", "cat": "Downloads", "path": "eu/downloads.html", "desc": "Five English European synthesis PDFs and six primary Dutch empirical audit volumes."}, {"title": "NL–BE Praktijkdossier: Overzicht (NL)", "cat": "Audit NL", "path": "nl/overzicht.html", "desc": "Forensisch praktijkgeval Nederland–België (18+ maanden, 1.200+ stukken, 75+ instanties)."}, {"title": "75+ Betrokken Instanties & Ketenanalyse (NL)", "cat": "Audit NL", "path": "nl/organisaties.html", "desc": "Dossieranalyse per Nederlandse, Belgische en Europese organisatie."}, {"title": "Chronologisch Feitenregister: 1.200+ stukken (NL)", "cat": "Audit NL", "path": "nl/feitenregister.html", "desc": "Alle 1.200+ geverifieerde dossierstukken met filter op kernfeiten of alles."}, {"title": "Rechten op Papier vs. Praktijk & Datastromen (NL)", "cat": "Audit NL", "path": "nl/rechten-en-blokkades.html", "desc": "Wettelijke regelingen, systeemweigeringen en fiscale vs. sociale datastromen."}], "micro_states": [{"code": "AD", "country_nl": "Andorra", "country_en": "Andorra", "is_microstate": true, "financing_family": "Eigen kleinstaat-stelsel (CASS)", "pressure_group_nl": "Pyreneeën · Dagelijkse grenspendel ES/FR", "pressure_group_en": "Pyrenees · Daily commuter corridor ES/FR", "gain_cluster_nl": "Catalaanse taal en eigen wetgeving behouden", "gain_cluster_en": "Catalan language and domestic legislation preserved", "collection_flow_nl": "Het eigen publieke fonds CASS int vaste loongebonden bijdragen van werknemers en werkgevers onder Andorrees recht en in het Catalaans.", "collection_flow_en": "Andorra's public CASS fund collects wage-based social contributions under domestic Andorran law and Catalan administration.", "payout_and_coverage_nl": "Ziektekosten en pensioen worden binnenslands gedekt via CASS; dagelijkse grensarbeiders uit Spanje en Frankrijk vallen terug op losse bilaterale verdragen.", "payout_and_coverage_en": "Healthcare and pensions are covered domestically via CASS; daily frontier workers residing in Spain and France rely on separate bilateral treaties.", "country_pain_and_fix_nl": "Pijnpunt: losse bilaterale verdragen met Spanje en Frankrijk sluiten niet aan op één digitaal kanaal. Voorstel: vrijwillige aansluiting op de open 5-velden ISO-module zonder EU-lidmaatschap.", "country_pain_and_fix_en": "Friction: separate bilateral agreements with Spain and France lack unified digital data exchange. Proposal: voluntary connection via the open 5-field ISO rail without EU membership.", "main_objection_en": "Preserving domestic fiscal autonomy, Catalan legal autonomy, and non-EU status.", "concrete_safeguard_en": "Strictly optional bilateral API bridge; zero EU treaty extension or tax harmonisation.", "eu_support_not_order_nl": "100% vrijwillige technische koppeling met Spanje en Frankrijk met volledig behoud van Andorrese wetten, Catalaanse taal en tradities.", "eu_support_not_order_en": "100% voluntary technical connector alongside Spain and France while fully retaining Andorran law, Catalan language and traditions.", "state_benefit_nl": "Andorra voorkomt handmatige papieren verificaties met Spaanse en Franse fondsen zonder eigen begrotingsbeheer prijs te geven.", "business_benefit_nl": "Horeca-, retail- en dienstensector werven vlotter grensarbeiders uit de Pyreneeën met kortere wachttijden bij ziekte-uitval.", "unemployment_impact_nl": "Premietijdvakken in Andorra en buurlanden tellen zuiver mee tegen nul-inkomen bij arbeidsongeschiktheid.", "disability_protection_nl": "WHO-ICF functiescores vertalen Andorrese medische verslagen zonder patiëntendossiers buiten de Pyreneeën te sturen.", "neighbours": ["ES", "FR"], "neighbor_bridges": [{"neighbor_code": "ES", "neighbor_name_nl": "Spanje", "neighbor_name_en": "Spain", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "Het Andorrese CASS int verplichte loonpremies volgens eigen nationale tarieven en wetten.", "country_b_collection_and_coverage_nl": "Spaanse loonpremies lopen via Seguridad Social naast regionale gezondheidsdiensten in Catalonië.", "friction_point_nl": "Dagelijkse grensarbeiders tussen La Seu d'Urgell en Andorra lopen bij ziekte of meeneembaarheid vast op trage bilaterale formulieren tussen CASS en INSS.", "friction_point_en": "Daily frontier workers between Catalonia and Andorra face slow paper bilateral exchanges between CASS and Spain's INSS.", "eu_nomad_solution_center_nl": "Parallel EU-Nomade Voorstel (AD–ES): zowel Andorra als Spanje behoudt volledig zijn eigen wetten, talen en tradities; één open 5-velden ISO-brug verwerkt tijdvakken en WHO-ICF-codes direct.", "eu_nomad_solution_center_en": "Parallel EU-Nomad Proposal (AD–ES): Andorra and Spain retain full domestic laws, languages and traditions while one open 5-field ISO adapter synchronizes contribution periods and WHO-ICF scores."}, {"neighbor_code": "FR", "neighbor_name_nl": "Frankrijk", "neighbor_name_en": "France", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "CASS regelt zorg- en pensioenopbouw in Andorra onder eigen nationale regels.", "country_b_collection_and_coverage_nl": "Frankrijk int bijdragen via URSSAF en beheert uitkeringen via CPAM en CNAV.", "friction_point_nl": "Bij wonen in Occitanië en werken in Andorra ontstaat wrijving door verschil tussen het Franse omslagstelsel en Andorrese CASS-voorwaarden.", "friction_point_en": "Workers residing in southern France while contributing to Andorra face coordination lag between CPAM/URSSAF and CASS.", "eu_nomad_solution_center_nl": "Parallel EU-Nomade Voorstel (AD–FR): volledige eerbiediging van Frans en Andorrees recht met geautomatiseerde pro-rata eenheden en 60/90-dagen bescherming.", "eu_nomad_solution_center_en": "Parallel EU-Nomad Proposal (AD–FR): preserves French and Andorran domestic systems while enabling instant contribution translation and 60/90-day safeguards."}], "local_corroboration": [], "roles": ["Politicus", "Jurist", "Journalist", "Academicus"], "povs": ["Nationale overheden", "Europa"], "regions_nl": "7 parochies (paroquiës), waaronder Andorra la Vella, Escaldes-Engordany en Encamp (Pyreneeën, Catalaans als landstaal)", "regions_en": "7 parishes (parròquies), including Andorra la Vella, Escaldes-Engordany and Encamp (Pyrenees, Catalan official language)", "history_origin_en": "Governed since the 13th-century Paréage charters across its seven Pyrenean valleys and parishes, Andorra preserves Catalan as its official language alongside long-standing bilateral ties with both Spain and France.", "local_rules_example_en": "Each of the seven parishes (parròquies) manages local civic services and social tariffs while CASS coordinates cross-border healthcare coverage with Spanish and French hospitals.", "regional_flags": [{"name": "Andorra la Vella", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#15803d\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#facc15\"/></svg>"}, {"name": "Escaldes-Engordany", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#0284c7\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}]}, {"code": "LI", "country_nl": "Liechtenstein", "country_en": "Liechtenstein", "is_microstate": true, "financing_family": "EER-lid · Vo. 883/2004 (AHV/IV)", "pressure_group_nl": "Meer dan 50% buitenlandse pendelaars", "pressure_group_en": "Over 50% daily cross-border workforce", "gain_cluster_nl": "EER-deelname zonder EU-lidmaatschap", "gain_cluster_en": "EEA participation without EU membership", "collection_flow_nl": "Liechtenstein int verplichte bijdragen via eigen publieke kassen (AHV/IV/FAK en zorgverzekeraars onder OKP) voor zowel inwoners als duizenden dagpendelaars.", "collection_flow_en": "Liechtenstein collects mandatory payroll contributions via AHV/IV/FAK and statutory OKP insurers for residents and over half its workforce who commute daily.", "payout_and_coverage_nl": "Valt als EER-staat rechtstreeks onder Verordening 883/2004 met Oostenrijk en Zwitserse grensverdragen, maar mist geautomatiseerde EESSI-koppeling bij vertraagde keuringen.", "payout_and_coverage_en": "Operates under EEA Regulation 883/2004 with Austria and Swiss bilateral treaties, yet lacks automated fallback during stalled cross-border medical reviews.", "country_pain_and_fix_nl": "Pijnpunt: als klein vorstendom heeft Liechtenstein beperkte ambtelijke verwerkingscapaciteit terwijl ruim de helft van de beroepsbevolking uit AT en CH komt. Voorstel: lichte 5-velden ISO-adapter op bestaand EER-verkeer.", "country_pain_and_fix_en": "Friction: small administration capacity handling daily cross-border claims for over half its workforce. Proposal: lightweight 5-field ISO adapter integrated cleanly with EEA rules.", "main_objection_en": "Avoiding centralised EU bureaucracy while protecting high-volume EER commuter stability.", "concrete_safeguard_en": "Existing EEA treaty baseline untouched; pro-rata treasury independence preserved.", "eu_support_not_order_nl": "Liechtenstein blijft 100% EER-staat met eigen wetten, eigen taal en eigen kas, en sluit optioneel aan op de lichte ISO-vertaalmodule.", "eu_support_not_order_en": "Liechtenstein remains a non-EU EEA member keeping its domestic laws, German administration and independent funds.", "state_benefit_nl": "Automatische pro-rata verificatie ontlast de compacte overheidsadministratie in Vaduz bij grote pendelstromen.", "business_benefit_nl": "Industrie en financiële dienstverleners behouden vlotte instroom van dagpendelaars uit Vorarlberg en Zwitserland.", "unemployment_impact_nl": "Zorgt bij ontslag of ziekte voor heldere verdeling tussen werkland Liechtenstein en woonland Oostenrijk.", "disability_protection_nl": "WHO-ICF functiescores versnellen IV-beoordelingen over de Rijn-grens zonder herkeuringen.", "neighbours": ["AT"], "neighbor_bridges": [{"neighbor_code": "AT", "neighbor_name_nl": "Oostenrijk", "neighbor_name_en": "Austria", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "Liechtenstein int premies voor AHV/IV/FAK en ALV over alle banen binnen het vorstendom.", "country_b_collection_and_coverage_nl": "Oostenrijk (Vorarlberg) regelt woonzorg en gezinstoeslagen via ÖGK, PVA en AMS.", "friction_point_nl": "Ruim de helft van alle werknemers in Liechtenstein pendelt uit Oostenrijk of Zwitserland; trage dossieroverdracht tussen AHV/IV en ÖGK/PVA raakt direct het gezinsinkomen.", "friction_point_en": "Over half of workers in Liechtenstein commute from Austria and Switzerland, making fast EESSI/medical sync between Vaduz and ÖGK/PVA critical.", "eu_nomad_solution_center_nl": "Parallel EU-Nomade Voorstel (LI–AT): zonder wijziging aan EER- of nationaal recht verbindt de 5-velden ISO-koppeling AHV/IV en Oostenrijkse fondsen met vaste pro-rata verrekening.", "eu_nomad_solution_center_en": "Parallel EU-Nomad Proposal (LI–AT): connects AHV/IV and Austrian funds on 5 standardised ISO fields under existing EEA law without changing domestic rules."}], "local_corroboration": [], "roles": ["Politicus", "Jurist", "Journalist", "Academicus"], "povs": ["Nationale overheden", "Europa"], "regions_nl": "Oberland (Vaduz, Schaan) en Unterland (Eschen, Mauren) langs de Alpiene Rijnvallei", "regions_en": "Oberland (Vaduz, Schaan) and Unterland (Eschen, Mauren) along the Alpine Rhine Valley", "history_origin_en": "Formed from the historic Alpine lordships of Vaduz and Schellenberg before becoming an imperial principality in 1719, Liechtenstein links Oberland and Unterland municipalities along the Upper Rhine Valley.", "local_rules_example_en": "While tightly coordinated with Switzerland in currency and customs, Liechtenstein applies distinct EEA Regulation 883/2004 rules for daily commuters arriving from Austria, Switzerland and Germany.", "regional_flags": [{"name": "Vaduz (Oberland)", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#dc2626\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}, {"name": "Schellenberg (Unterland)", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#facc15\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#111827\"/></svg>"}]}, {"code": "MC", "country_nl": "Monaco", "country_en": "Monaco", "is_microstate": true, "financing_family": "Eigen kleinstaat-stelsel (CCSS / CAMTI)", "pressure_group_nl": "Tienduizenden dagpendelaars FR / IT", "pressure_group_en": "Tens of thousands of FR / IT daily commuters", "gain_cluster_nl": "Volledig behoud Monegaskische kassen", "gain_cluster_en": "Full preservation of Monegasque funds", "collection_flow_nl": "De Monegaskische kassen CCSS (werknemers) en CAMTI/CARTI (zelfstandigen) innen loon- en ondernemerspremies volgens eigen nationale Monegaskische wetgeving.", "collection_flow_en": "Monaco's CCSS and CAMTI/CARTI funds collect domestic payroll and self-employed contributions strictly under Monegasque law.", "payout_and_coverage_nl": "Tienduizenden Franse en Italiaanse grensarbeiders bouwen rechten op bij CCSS terwijl zij wonen in Nice, Menton of Ligurië, geregeld via oudere bilaterale akkoorden.", "payout_and_coverage_en": "Tens of thousands of French and Italian frontier commuters earn CCSS benefits while residing in France or Italy under separate bilateral conventions.", "country_pain_and_fix_nl": "Pijnpunt: handmatige uitwisseling tussen Monegaskische kassen, Franse CPAM/URSSAF en Italiaanse INPS zorgt voor vertraging bij arbeidsongeschiktheid of verandering van werkland. Voorstel: vrijwillige ISO-koppeling.", "country_pain_and_fix_en": "Friction: manual coordination between Monegasque CCSS, French CPAM/URSSAF and Italian INPS delays claims across Riviera commuters. Proposal: voluntary open ISO bridge.", "main_objection_en": "Protecting Monaco's independent social security treasury and non-EU status.", "concrete_safeguard_en": "Bilateral agreements remain sovereign; open 5-field adapter merely accelerates existing entitlement checks.", "eu_support_not_order_nl": "Monaco behoudt 100% eigen nationale wetgeving, financiële autonomie en CCSS/CAMTI-beheer naast één snelle digitale brug richting Frankrijk en Italië.", "eu_support_not_order_en": "Monaco keeps 100% domestic law and independent CCSS/CAMTI funds while eliminating cross-border paper bottlenecks with France and Italy.", "state_benefit_nl": "CCSS vermindert papieren navraag met Franse en Italiaanse instellingen voor meer dan veertigduizend pendelaars.", "business_benefit_nl": "Monegaskische werkgevers behouden directe aantrekkingskracht langs de Rivièra zonder administratieve frictie.", "unemployment_impact_nl": "Heldere overdracht van gewerkte tijdvakken richting het woonland voorkomt gaten bij beëindiging van contracten.", "disability_protection_nl": "Taalneutrale WHO-ICF codes vertalen arbeidsongeschiktheidskeuringen naadloos tussen Monaco, Frankrijk en Italië.", "neighbours": ["FR", "IT"], "neighbor_bridges": [{"neighbor_code": "FR", "neighbor_name_nl": "Frankrijk", "neighbor_name_en": "France", "neighbor_financing_family": "Bismarck", "country_a_collection_and_coverage_nl": "CCSS beheert premies en rechten in Monaco volgens eigen wetgeving zonder overdracht naar Parijs.", "country_b_collection_and_coverage_nl": "Frankrijk regelt woongerelateerde zorg en pensioenopslag via CPAM, URSSAF en CNAV langs de Côte d'Azur.", "friction_point_nl": "Ondanks het nauwe bilaterale Frans-Monegaskische verdrag lopen gecombineerde loopbanen en ziekte-uitkeringen in de praktijk vast op gescheiden ICT-systemen.", "friction_point_en": "Despite long-standing bilateral conventions between France and Monaco, fragmented IT pipelines still delay combined career and sickness claims.", "eu_nomad_solution_center_nl": "Parallel EU-Nomade Voorstel (MC–FR): één lichte 5-velden ISO-brug synchroniseert CCSS en Franse kassen met volledig behoud van beide rechtsstelsels.", "eu_nomad_solution_center_en": "Parallel EU-Nomad Proposal (MC–FR): one lightweight 5-field ISO bridge connects CCSS and French funds while keeping both legal systems 100% intact."}, {"neighbor_code": "IT", "neighbor_name_nl": "Italië", "neighbor_name_en": "Italy", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "CCSS int werkgevers- en werknemerspremies binnen Monaco.", "country_b_collection_and_coverage_nl": "Italië verwerkt pensioenopbouw via INPS en zorgdekking via het regionale Ligurische SSN.", "friction_point_nl": "Italiaanse forensen uit Ventimiglia en Sanremo ervaren lange wachttijden wanneer Monegaskische CCSS-rechten en Italiaanse INPS/SSN-registraties handmatig worden vergeleken.", "friction_point_en": "Italian commuters from Liguria face lengthy manual verification between Monaco's CCSS and Italy's INPS/SSN registers.", "eu_nomad_solution_center_nl": "Parallel EU-Nomade Voorstel (MC–IT): taalonafhankelijke WHO-ICF en 5 ISO-velden voorkomt dubbele medische keuringen tussen Ligurië en Monaco.", "eu_nomad_solution_center_en": "Parallel EU-Nomad Proposal (MC–IT): language-neutral WHO-ICF and 5 ISO fields remove duplicate exams between Liguria and Monaco."}], "local_corroboration": [], "roles": ["Politicus", "Jurist", "Journalist", "Academicus"], "povs": ["Nationale overheden", "Europa"], "regions_nl": "Vorstendom Monaco aan de Côte d'Azur (Monaco-Ville, Monte-Carlo, La Condamine, Fontvieille)", "regions_en": "Principality of Monaco on the Riviera (Monaco-Ville, Monte-Carlo, La Condamine, Fontvieille)", "history_origin_en": "An independent coastal principality along the Mediterranean since the late Middle Ages, Monaco brings together historic quarters: Monaco-Ville, Monte-Carlo, La Condamine and Fontvieille: shaped by intensive daily cross-border work with France and Italy.", "local_rules_example_en": "Monaco runs its own autonomous social funds (CCSS and CAMTI) for residents and tens of thousands of daily French and Italian commuters, regulated by specific bilateral conventions rather than EU membership.", "regional_flags": [{"name": "Monaco-Ville", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#dc2626\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}, {"name": "Monte-Carlo", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#dc2626\"/></svg>"}]}, {"code": "SM", "country_nl": "San Marino", "country_en": "San Marino", "is_microstate": true, "financing_family": "Eigen kleinstaat-stelsel (ISS)", "pressure_group_nl": "Italiaanse frontalieri rond Rimini", "pressure_group_en": "Italian frontalieri around Emilia-Romagna / Marche", "gain_cluster_nl": "Behoud eigen wetten & sociaal instituut ISS", "gain_cluster_en": "Preserves San Marino law and ISS institute", "collection_flow_nl": "Het publieke Istituto per la Sicurezza Sociale (ISS) int alle sociale bijdragen voor zorg en pensioen binnen de oudste republiek onder San Marinese wetgeving.", "collection_flow_en": "The domestic Istituto per la Sicurezza Sociale (ISS) collects all health and pension contributions strictly under San Marino statutory law.", "payout_and_coverage_nl": "Duizenden Italiaanse grensarbeiders (frontalieri) werken dagelijks in San Marino onder een bilateraal sociaal zekerheidsverdrag met Italië naast het opkomende EU-associatiekader.", "payout_and_coverage_en": "Thousands of Italian frontier workers (frontalieri) commute daily into San Marino under a bilateral social security convention with Italy.", "country_pain_and_fix_nl": "Pijnpunt: asynchrone uitwisseling tussen San Marinese ISS-registers en Italiaanse INPS leidt tot vertraging bij samenloop van ziekte- en pensioendossiers. Voorstel: lichte ISO-aansluiting op ISS.", "country_pain_and_fix_en": "Friction: asynchronous exchange between San Marino's ISS and Italy's INPS slows mixed pension and disability determinations. Proposal: open 5-field ISO adapter.", "main_objection_en": "Safeguarding San Marino's institutional independence alongside deepening EU neighborhood alignment.", "concrete_safeguard_en": "Pure data translation adapter; San Marino keeps domestic ISS rates, thresholds, and taxes.", "eu_support_not_order_nl": "Vrijwillige technische koppeling met Italië en het EU-kader, met 100% behoud van San Marinese wetten, Italiaanse taal en eeuwenoude republikeinse tradities.", "eu_support_not_order_en": "Voluntary technical bridge with Italy retaining 100% of San Marino's laws, language, and constitutional traditions.", "state_benefit_nl": "ISS krijgt snelle digitale verificatie terug uit Italië zonder interne hervormingen door te voeren.", "business_benefit_nl": "Bedrijven in industrie en toerisme behouden stabiele personeelsinstroom vanuit Emilia-Romagna en Marche.", "unemployment_impact_nl": "Eenduidige afstemming voorkomt dat Italiaanse frontalieri bij uitval tussen ISS en INPS klem raken.", "disability_protection_nl": "Uniforme WHO-ICF scores maken herkeuringen over de korte grens rond Rimini overbodig.", "neighbours": ["IT"], "neighbor_bridges": [{"neighbor_code": "IT", "neighbor_name_nl": "Italië", "neighbor_name_en": "Italy", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "ISS beheert loongebonden premies, zorgverlening en pensioenopbouw in San Marino onder eigen wet.", "country_b_collection_and_coverage_nl": "Italië organiseert inkomenstoetsen via INPS en publieke zorg via regionale ASL/SSN-diensten.", "friction_point_nl": "Italiaanse frontalieri rond Rimini en Pesaro kampen bij langdurige ziekte of pensioenopbouw vaak met trage papieren afstemming tussen ISS en INPS.", "friction_point_en": "Italian frontalieri commuting into San Marino encounter slow manual file clearing between ISS and Italy's INPS.", "eu_nomad_solution_center_nl": "Parallel EU-Nomade Voorstel (SM–IT): beide staten behouden volledig eigen wetten en kassen; de 5-velden ISO-module verbindt ISS en INPS realtime.", "eu_nomad_solution_center_en": "Parallel EU-Nomad Proposal (SM–IT): both republics retain domestic laws and funds while a 5-field ISO module connects ISS and INPS in real time."}], "local_corroboration": [], "roles": ["Politicus", "Jurist", "Journalist", "Academicus"], "povs": ["Nationale overheden", "Europa"], "regions_nl": "9 gemeenten (castelli), waaronder Città di San Marino, Borgo Maggiore en Serravalle nabij de Adriatische kust", "regions_en": "9 municipalities (castelli), including City of San Marino, Borgo Maggiore and Serravalle near the Adriatic coast", "history_origin_en": "Europe's oldest surviving constitutional republic, rooted in medieval hillside communes on Mount Titano near the Adriatic coast since 301 AD, San Marino preserves nine historic castelli (municipalities).", "local_rules_example_en": "Local castelli administer community care alongside San Marino's own ISS social fund, while cross-border commuters from surrounding Emilia-Romagna and Marche rely on bilateral conventions with Italy.", "regional_flags": [{"name": "City of San Marino", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#ffffff\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#0284c7\"/></svg>"}, {"name": "Borgo Maggiore", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"6\" y=\"0\" fill=\"#0284c7\"/><rect width=\"18\" height=\"6\" y=\"6\" fill=\"#ffffff\"/></svg>"}]}, {"code": "VA", "country_nl": "Vaticaanstad", "country_en": "Vatican City", "is_microstate": true, "financing_family": "Eigen kleinstaat-stelsel (ULSA / FAS)", "pressure_group_nl": "Personeel woonachtig in Italië (Rome)", "pressure_group_en": "Workforce residing across Rome / Italy", "gain_cluster_nl": "Eigen arbeidsrecht en FAS-zorgfonds onaangeroerd", "gain_cluster_en": "Canonical/domestic labour law & FAS fund untouched", "collection_flow_nl": "Het Fondo Assistenza Sanitaria (FAS) en het pensioenfonds onder toezicht van ULSA beheren dekking en bijdragen voor werknemers op Vaticaans grondgebied.", "collection_flow_en": "The Fondo Assistenza Sanitaria (FAS) and Vatican pension administration under ULSA govern coverage for employees inside Vatican City.", "payout_and_coverage_nl": "Vrijwel alle duizenden burgerlijke werknemers wonen direct buiten de muren in Italië (Rome en Lazio), waardoor dagelijkse woon-zorg-coördinatie met Italië noodzakelijk is.", "payout_and_coverage_en": "Nearly all lay employees live immediately across the border in Rome and Lazio (Italy), creating constant administrative interfaces between FAS/ULSA and Italian institutions.", "country_pain_and_fix_nl": "Pijnpunt: samentelling van verzekeringsjaren tussen Vaticaanse en Italiaanse dienstbetrekkingen vraagt om nauwe gegevensafstemming. Voorstel: strikt vrijwillige 5-velden gegevensvertaling richting INPS.", "country_pain_and_fix_en": "Friction: aggregating split Vatican and Italian employment periods requires clear digital verification. Proposal: optional 5-field data bridge with Italy's INPS.", "main_objection_en": "Preserving complete constitutional and institutional autonomy of the Holy See / Vatican City State.", "concrete_safeguard_en": "Zero EU jurisdiction; purely technical voluntary protocol compatible with existing Italy–Holy See agreements.", "eu_support_not_order_nl": "Vrijwillige technische gegevensbrug met Italië met 100% eerbiediging van eigen Vaticaanse rechtsorde, eigen fondsen (FAS/ULSA) en tradities.", "eu_support_not_order_en": "Purely voluntary technical bridge alongside Italy fully respecting Vatican City State's domestic funds (FAS/ULSA) and legal traditions.", "state_benefit_nl": "Vermindert handmatige pensioen- en tijdvakverificaties met Italiaanse uitvoeringsloketten in Rome.", "business_benefit_nl": "Zorgt voor heldere rechtszekerheid voor burgerlijk personeel en instellingen met gemengde Italiaans-Vaticaanse loopbanen.", "unemployment_impact_nl": "Voorkomt gaten bij wisseling tussen Italiaanse en Vaticaanse arbeidsverhoudingen.", "disability_protection_nl": "Objectieve WHO-ICF codering vertaalt medische arbeidsgeschiktheid zonder interne personeelsdossiers over te dragen.", "neighbours": ["IT"], "neighbor_bridges": [{"neighbor_code": "IT", "neighbor_name_nl": "Italië", "neighbor_name_en": "Italy", "neighbor_financing_family": "Hybrid", "country_a_collection_and_coverage_nl": "FAS en het Vaticaanse pensioenstelsel dekken werkzaamheden binnen Vaticaanstad volgens eigen statuten.", "country_b_collection_and_coverage_nl": "Italië verwerkt woonzorg (SSN) en binnenlands opgebouwde pensioenjaren (INPS) in Rome en Lazio.", "friction_point_nl": "Burgerpersoneel dat afwisselend in Italië en Vaticaanstad werkt, heeft heldere tijdvakoverdracht tussen Vaticaanse kassen en Italiaanse INPS nodig.", "friction_point_en": "Lay staff with mixed employment histories between Rome and Vatican City need clear synchronization between Vatican funds and INPS.", "eu_nomad_solution_center_nl": "Parallel EU-Nomade Voorstel (VA–IT): zonder één enkele wettelijke of juridische bevoegdheid te raken vertaalt een lichte ISO-module tijdvakken tussen beide zijden.", "eu_nomad_solution_center_en": "Parallel EU-Nomad Proposal (VA–IT): leaves Vatican and Italian legal autonomy 100% untouched while linking contribution records safely."}], "local_corroboration": [], "roles": ["Politicus", "Jurist", "Journalist", "Academicus"], "povs": ["Nationale overheden", "Europa"], "regions_nl": "Soevereine stadstaat binnen Rome op het Italiaanse vasteland", "regions_en": "Sovereign city-state inside Rome on the Italian mainland", "history_origin_en": "Sovereign since the Lateran Pacts of 1929 as a historic enclave within Rome on the Italian mainland, Vatican City preserves millennia of ecclesiastical administration alongside the Italian Republic.", "local_rules_example_en": "Lay and clerical staff rely on internal Vatican healthcare and pension offices (FAS and ULSA), operating alongside Italian INPS and ASL rules through specific bilateral administrative protocols.", "regional_flags": [{"name": "Vatican City State", "svg": "<svg class=\"reg-flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\"><rect width=\"18\" height=\"12\" fill=\"#facc15\"/><circle cx=\"9\" cy=\"6\" r=\"2.6\" fill=\"#ffffff\"/></svg>"}]}]};

  const PROFILES = {
    all: {
      nl: "Volledig overzicht",
      en: "Full overview",
      desc_nl: "Alle onderdelen zichtbaar",
      desc_en: "All sections visible"
    },
    burger: {
      nl: "Burger & Praktijk",
      en: "Citizens & Practice",
      desc_nl: "Gevolgen, wachttijden en praktische bescherming",
      desc_en: "Practical impact, delays and citizen protection"
    },
    jurist: {
      nl: "Juridisch & Rechten",
      en: "Legal & Rights",
      desc_nl: "Verdragen, rechtspraak en rechtszekerheid",
      desc_en: "Treaties, case law and legal safeguards"
    },
    beleid: {
      nl: "Beleid & Parlement",
      en: "Policy & Parliament",
      desc_nl: "Eigen zeggenschap, begroting en uitvoering",
      desc_en: "National autonomy, budgets and governance"
    },
    pers: {
      nl: "Pers & Feiten",
      en: "Press & Facts",
      desc_nl: "Kerncijfers en verifieerbare bronbevestigingen",
      desc_en: "Core facts and verifiable source confirmations"
    },
    onderzoek: {
      nl: "Onderzoek & Data",
      en: "Research & Data",
      desc_nl: "Datastandaarden, schaalcodes en brondossiers",
      desc_en: "Data standards, coding scales and source files"
    }
  };

  const KEYS = {
    theme: "ga_theme_v1",
    scale: "ga_scale_v1",
    spacing: "ga_spacing_v1",
    quiet: "ga_quiet_v1",
    lang: "ga_lang_v1",
    profile: "ga_profile_v1",
    countryA: "ga_eu_country_a_v1",
    countryB: "ga_eu_country_b_v1"
  };

  function getStored(key, fallback) {
    try {
      const v = window.localStorage.getItem(key);
      return v !== null ? v : fallback;
    } catch (_e) {
      return fallback;
    }
  }

  function setStored(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_e) {
      /* opslag optioneel in strikte privévensters */
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const state = {
    theme: getStored(KEYS.theme, "dark"),
    scale: getStored(KEYS.scale, "100"),
    spacing: getStored(KEYS.spacing, "normal"),
    quiet: getStored(KEYS.quiet, "false"),
    lang: (document.documentElement.getAttribute("lang") || "nl").toLowerCase().indexOf("en") === 0 ? "en" : "nl",
    profile: "all",
    countryA: getStored(KEYS.countryA, "NL"),
    countryB: getStored(KEYS.countryB, "BE")
  };

  if (!PROFILES[state.profile]) {
    state.profile = "all";
  }

  function applyThemeAndPrefs() {
    const root = document.documentElement;
    root.setAttribute("data-theme", state.theme);
    root.style.setProperty("--au-font-scale", String(Number(state.scale) / 100));
    root.setAttribute("data-font-scale", String(state.scale || "100"));
    root.setAttribute("data-spacing", state.spacing === "wide" ? "wide" : "normal");
    root.setAttribute("data-quiet", state.quiet === "true" ? "true" : "false");
    /* Taal strikt per spoor: index/eu=en, nl=nl */

    const useLight = state.theme === "light";
    document.querySelectorAll("img[data-dark-src][data-light-src]").forEach(function (img) {
      const targetSrc = useLight ? img.getAttribute("data-light-src") : img.getAttribute("data-dark-src");
      if (targetSrc && img.getAttribute("src") !== targetSrc) {
        img.setAttribute("src", targetSrc);
      }
    });
  }

  function applyLanguageNodes() {
    const isEn = state.lang === "en";
    document.querySelectorAll("[data-nl][data-en]").forEach(function (el) {
      const txt = isEn ? el.getAttribute("data-en") : el.getAttribute("data-nl");
      if (txt !== null) {
        el.textContent = txt;
      }
    });
    document.querySelectorAll(".lang-btn[data-lang]").forEach(function (btn) {
      const active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function applyProfileFilter() {
    state.profile = "all";
    const profileSections = Array.prototype.slice.call(document.querySelectorAll("main [data-profiles]"));
    profileSections.forEach(function (sec) {
      sec.classList.remove("is-profile-hidden");
      sec.setAttribute("aria-hidden", "false");
    });
    const oldBanner = document.getElementById("activeFilterBanner");
    if (oldBanner) oldBanner.hidden = true;
    const oldRec = document.getElementById("profilePdfRecBox");
    if (oldRec) oldRec.hidden = true;
  }

function syncSettingsButtons() {
    document.querySelectorAll("[data-set-theme]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-set-theme") === state.theme);
    });
    document.querySelectorAll("[data-set-scale]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-set-scale") === state.scale);
    });
    document.querySelectorAll("[data-set-spacing]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-set-spacing") === state.spacing);
    });
    document.querySelectorAll("[data-toggle-quiet]").forEach(function (b) {
      const on = state.quiet === "true";
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  /* Schone spraakweergave zonder dubbele tekst op het scherm */
  let activeAudioBtn = null;

  let audioSessionCounter = 0;

  function splitSpeechChunks(text, maxLen) {
    const limit = maxLen || 180;
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return [];
    const sentences = clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [clean];
    const chunks = [];
    sentences.forEach(function (sent) {
      let s = sent.trim();
      while (s.length > limit) {
        let cut = s.lastIndexOf(", ", limit);
        if (cut < 40) cut = s.lastIndexOf("; ", limit);
        if (cut < 40) cut = s.lastIndexOf(" ", limit);
        if (cut < 20) cut = limit;
        chunks.push(s.slice(0, cut + 1).trim());
        s = s.slice(cut + 1).trim();
      }
      if (s) chunks.push(s);
    });
    return chunks;
  }

  function stopAudio() {
    audioSessionCounter += 1;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (activeAudioBtn) {
      activeAudioBtn.classList.remove("is-playing");
      const labelEl = activeAudioBtn.querySelector(".audio-label");
      if (labelEl) {
        labelEl.textContent = state.lang === "en" ? "Listen to summary" : "Luister naar toelichting";
      }
      activeAudioBtn.setAttribute("aria-pressed", "false");
      activeAudioBtn = null;
    }
  }

  function playDiagramAudio(btn) {
    const key = btn.getAttribute("data-audio-key");
    if (!key) return;

    if (activeAudioBtn === btn) {
      stopAudio();
      return;
    }
    stopAudio();

    if (!("speechSynthesis" in window)) {
      const labelEl = btn.querySelector(".audio-label");
      if (labelEl) {
        labelEl.textContent = state.lang === "en" ? "Speech unavailable" : "Spraak niet ondersteund";
      }
      return;
    }

    const bank = state.lang === "en" ? AUDIT_DATA.audio_scripts_en : AUDIT_DATA.audio_scripts_nl;
    const item = bank && bank[key];
    const text = typeof item === "string" ? item : (item && item.script) || "";
    const chunks = splitSpeechChunks(text, 180);
    if (!chunks.length) return;

    const mySession = audioSessionCounter + 1;
    audioSessionCounter = mySession;
    activeAudioBtn = btn;
    btn.classList.add("is-playing");
    btn.setAttribute("aria-pressed", "true");
    const labelEl = btn.querySelector(".audio-label");
    if (labelEl) {
      labelEl.textContent = state.lang === "en" ? "Stop audio" : "Stop toelichting";
    }

    function speakIndex(idx) {
      if (audioSessionCounter !== mySession) return;
      if (idx >= chunks.length) {
        stopAudio();
        return;
      }
      const utter = new SpeechSynthesisUtterance(chunks[idx]);
      utter.lang = state.lang === "en" ? "en-GB" : "nl-NL";
      utter.rate = 0.98;
      utter.onend = function () {
        if (audioSessionCounter === mySession) {
          speakIndex(idx + 1);
        }
      };
      utter.onerror = function () {
        if (audioSessionCounter === mySession) {
          stopAudio();
        }
      };
      window.speechSynthesis.speak(utter);
    }

    speakIndex(0);
  }

  /* EU-27 Kaart, Buurlandvergelijker & Bronbevestigingen */
  const COUNTRY_MAP = {};
  AUDIT_DATA.eu27_countries.forEach(function (c) {
    COUNTRY_MAP[c.code] = c;
  });
  (AUDIT_DATA.micro_states || []).forEach(function (ms) {
    COUNTRY_MAP[ms.code] = ms;
  });

  function pickCountryName(c) {
    if (!c) return "";
    return state.lang === "en" ? c.country_en : c.country_nl;
  }

  function renderEuMapPage() {
    const mapRoot = document.getElementById("euMapSection");
    if (!mapRoot) return;

    const selectEl = document.getElementById("countrySelect");
    const resetBtn = document.getElementById("resetMapBtn");
    const statusLive = document.getElementById("mapStatusLive");
    const detailWrap = document.getElementById("countryDetailBox");
    const triadWrap = document.getElementById("neighborTriadBox");
    const corrScopeSel = document.getElementById("corrScopeSelect");
    const corrSearch = document.getElementById("corrSearchInput");
    const corrListEl = document.getElementById("corroborationList");
    const corrCountEl = document.getElementById("corrCountLabel");
    const nonEuGrid = document.getElementById("nonEuRegionGrid");

    // Vul landenkeuzelijst alfabetisch met 2 groepen (27 EU + 5 Europese kleinstaten)
    if (selectEl && selectEl.options.length <= 1) {
      const ogEu = document.createElement("optgroup");
      ogEu.label = state.lang === "en" ? "EU-27 Member States" : "EU-27 Lidstaten";
      const sorted = AUDIT_DATA.eu27_countries.slice().sort(function (a, b) {
        return pickCountryName(a).localeCompare(pickCountryName(b));
      });
      sorted.forEach(function (c) {
        const opt = document.createElement("option");
        opt.value = c.code;
        opt.textContent = pickCountryName(c) + " (" + c.code + ") · " + c.financing_family;
        ogEu.appendChild(opt);
      });
      selectEl.appendChild(ogEu);

      const microList = (AUDIT_DATA.micro_states || []).slice().sort(function (a, b) {
        return pickCountryName(a).localeCompare(pickCountryName(b));
      });
      if (microList.length > 0) {
        const ogMicro = document.createElement("optgroup");
        ogMicro.label = state.lang === "en" ? "European Microstates (non-EU / EEA)" : "Europese kleinstaten (niet-EU / EER)";
        microList.forEach(function (ms) {
          const opt = document.createElement("option");
          opt.value = ms.code;
          opt.textContent = pickCountryName(ms) + " (" + ms.code + ") · " + ms.financing_family;
          ogMicro.appendChild(opt);
        });
        selectEl.appendChild(ogMicro);
      }
    }

    // Vul niet-EU regio's eenmalig
    if (nonEuGrid) {
      const isEn = state.lang === "en";
      nonEuGrid.innerHTML = AUDIT_DATA.non_eu_regions.map(function (reg) {
        const title = isEn ? reg.name_en : reg.name_nl;
        const domStr = isEn ? (reg.domestic_structure_en || reg.domestic_structure) : reg.domestic_structure;
        const painStr = isEn ? (reg.cross_border_pain_en || reg.cross_border_pain) : reg.cross_border_pain;
        const fitStr = isEn ? (reg.protocol_fit_en || reg.protocol_fit) : reg.protocol_fit;
        const safStr = isEn ? (reg.key_safeguard_en || reg.key_safeguard) : reg.key_safeguard;
        const corrs = reg.inline_corroborations || [];
        const corrHtml = corrs.map(function (item) {
          const note = isEn ? (item.note_en || item.note_nl || "") : (item.note_nl || "");
          return (
            '<div class="corr-inline-quote">' +
            '<strong>' + escapeHtml(item.publication || "") + ' (' + escapeHtml(item.date || "") + ')</strong>: ' +
            escapeHtml(item.title || "") +
            (note ? '<br><span class="muted">' + escapeHtml(note) + '</span>' : '') +
            '</div>'
          );
        }).join("");
        return (
          '<article class="corr-card" data-noneu-code="' + escapeHtml(reg.code) + '">' +
          '<h3>' + escapeHtml(title) + (/^[A-Z]{2}$/.test(String(reg.code || "")) ? ' <span class="muted">(' + escapeHtml(reg.code) + ')</span>' : '') + '</h3>' +
          '<p><strong>' + (isEn ? "Domestic structure:" : "Nationale structuur:") + '</strong> ' + escapeHtml(domStr) + '</p>' +
          '<p><strong>' + (isEn ? "Cross-border bottleneck:" : "Grensoverschrijdend knelpunt:") + '</strong> ' + escapeHtml(painStr) + '</p>' +
          '<p><strong>' + (isEn ? "Open protocol fit:" : "Koppeling:") + '</strong> ' + escapeHtml(fitStr) + '</p>' +
          '<p class="muted" style="margin-bottom:0;"><strong>' + (isEn ? "Safeguard:" : "Waarborg:") + '</strong> ' + escapeHtml(safStr) + '</p>' +
          corrHtml +
          '</article>'
        );
      }).join("");
    }


    function selectCountry(code, preferredNeighbor) {
      const c = COUNTRY_MAP[code] || COUNTRY_MAP["NL"];
      if (!c) return;
      state.countryA = c.code;
      setStored(KEYS.countryA, c.code);

      const neighbours = c.neighbours || [];
      let nbCode = preferredNeighbor && neighbours.indexOf(preferredNeighbor) !== -1
        ? preferredNeighbor
        : (neighbours.indexOf(state.countryB) !== -1 ? state.countryB : (neighbours[0] || ""));
      state.countryB = nbCode;
      setStored(KEYS.countryB, nbCode);

      if (selectEl) {
        selectEl.value = c.code;
      }

      // Update SVG klassen, regio-arceringsfocus en ARIA status
      document.querySelectorAll(".eurostat-eu-country").forEach(function (g) {
        const gc = g.getAttribute("data-code");
        g.classList.remove("is-country-1", "is-country-2", "is-available-neighbour");
        if (gc === c.code) {
          g.classList.add("is-country-1");
        } else if (gc === nbCode) {
          g.classList.add("is-country-2");
        } else if (neighbours.indexOf(gc) !== -1) {
          g.classList.add("is-available-neighbour");
        }
      });
      document.querySelectorAll(".eurostat-region-path").forEach(function (rp) {
        rp.classList.toggle("is-selected-parent", rp.getAttribute("data-parent-country") === c.code);
      });

      const nbObj = COUNTRY_MAP[nbCode];
      if (statusLive) {
        statusLive.textContent = (state.lang === "en"
          ? "Selected: " + c.country_en + (nbObj ? " compared with neighbour " + nbObj.country_en : "")
          : "Geselecteerd: " + c.country_nl + (nbObj ? " vergeleken met buurland " + nbObj.country_nl : ""));
      }

      renderCountryDetail(c, nbCode);
      renderNeighborTriad(c, nbCode);
    }

    function renderCountryDetail(c, nbCode) {
      if (!detailWrap) return;
      const isEn = state.lang === "en";
      const localCorrs = c.local_corroboration || [];

      const regFlags = c.regional_flags || [];
      const regFlagsHtml = regFlags.length
        ? '<div class="detail-regional-flags-row" aria-label="' + (isEn ? "Historical and regional flags" : "Historische en regionale vlaggen") + '">' +
          regFlags.map(function (rf) {
            return '<span class="reg-flag-chip">' + (rf.svg || "") + '<span>' + escapeHtml(rf.name || "") + '</span></span>';
          }).join("") +
          '</div>'
        : "";

      const histEn = c.history_origin_en || "";
      const locRuleEn = c.local_rules_example_en || "";
      const regTxt = isEn ? (c.regions_en || "") : (c.regions_nl || "");

      let editorialHtml = "";
      if (histEn || locRuleEn) {
        editorialHtml =
          '<div class="detail-editorial-story editorial-prose">' +
          (histEn ? '<p><strong>' + (isEn ? "Before the modern nation-state:" : "Vóór de moderne natiestaat:") + '</strong> ' + escapeHtml(histEn) + '</p>' : '') +
          (locRuleEn ? '<p><strong>' + (isEn ? "How rules still differ locally today:" : "Regionale en gemeentelijke verschillen vandaag:") + '</strong> ' + escapeHtml(locRuleEn) + '</p>' : '') +
          (regTxt ? '<p class="muted" style="font-size:0.9rem;"><strong>' + (isEn ? "Recognised regions:" : "Gewesten &amp; regio's:") + '</strong> ' + escapeHtml(regTxt) + '</p>' : '') +
          '</div>';
      }

      let corrHtml = "";
      if (localCorrs.length > 0) {
        corrHtml =
          '<div style="margin-top:0.9rem;">' +
          '<strong>' + (isEn ? "Verified local public-record confirmations:" : "Geverifieerde lokale bronbevestigingen (zonder externe links):") + '</strong>' +
          localCorrs.map(function (item) {
            const note = isEn ? (item.factual_note_en || item.factual_note_nl) : item.factual_note_nl;
            return (
              '<blockquote class="detail-source-quote">' +
              '<strong>' + escapeHtml(item.publication || "") + ' (' + escapeHtml(item.date || "") + ')</strong>: ' + escapeHtml(item.title || "") +
              (note ? '<p class="muted">' + escapeHtml(note) + '</p>' : '') +
              '</blockquote>'
            );
          }).join("") +
          '</div>';
      } else if (c.is_microstate) {
        corrHtml =
          '<p class="muted" style="margin-top:0.75rem;">' +
          (isEn
            ? "Non-EU / EEA European microstate: joins voluntarily via bilateral open 5-field translation with neighbouring EU states without EU membership."
            : "Europese kleinstaat (niet-EU / EER): sluit desgewenst vrijwillig aan via één open 5-velden vertaalmodule richting EU-buurlanden.") +
          '</p>';
      }

      detailWrap.innerHTML =
        '<div class="detail-flags-row">' +
        '<div class="detail-country-head">' +
        '<svg class="detail-country-flag" viewBox="0 0 14 10" width="28" height="20" aria-hidden="true"><use href="#mflag-' + escapeHtml(c.code) + '"></use></svg>' +
        '<h3>' + escapeHtml(pickCountryName(c)) + ' <span class="muted">(' + escapeHtml(c.code) + ')</span></h3>' +
        '</div>' +
        '<span class="meta-chip">' + (isEn ? "System:" : "Stelsel:") + ' <strong>' + escapeHtml(c.financing_family) + '</strong></span>' +
        '<span class="meta-chip">' + escapeHtml(isEn ? c.pressure_group_en : c.pressure_group_nl) + '</span>' +
        '</div>' +
        regFlagsHtml +
        editorialHtml +
        '<p><strong>' + (isEn ? "Domestic financing &amp; coverage:" : "Nationale wetten, talen en tradities:") + '</strong> ' +
        escapeHtml((isEn ? c.collection_flow_en : c.collection_flow_nl) + " " + (isEn ? c.payout_and_coverage_en : c.payout_and_coverage_nl)) + '</p>' +
        '<p><strong>' + (isEn ? "Cross-border friction &amp; parallel link:" : "Grensknelpunt &amp; parallelle aansluiting:") + '</strong> ' +
        escapeHtml(isEn ? c.country_pain_and_fix_en : c.country_pain_and_fix_nl) + '</p>' +
        corrHtml;
    }



    function renderNeighborTriad(c, nbCode) {
      if (!triadWrap) return;
      const isEn = state.lang === "en";
      const bridges = c.neighbor_bridges || [];

      if (bridges.length === 0) {
        triadWrap.innerHTML =
          '<h3>' + (isEn ? "Neighbour comparison" : "Buurlandvergelijker") + '</h3>' +
          '<p class="muted">' +
          (isEn
            ? "This island member state shares no land border, yet uses the exact same open EU/ISO and WHO-ICF bridge with every other EU-27 member state."
            : "Deze eilandlidstaat heeft geen landsgrens met een ander EU-land, maar gebruikt exact dezelfde open EU/ISO- en WHO-ICF-koppeling richting alle 26 overige EU-lidstaten.") +
          '</p>';
        return;
      }

      const btnHtml = bridges.map(function (b) {
        const active = b.neighbor_code === nbCode;
        const bName = isEn ? b.neighbor_name_en : b.neighbor_name_nl;
        return (
          '<button type="button" class="pill-btn ' + (active ? "is-active" : "") + '" data-pick-neighbour="' + escapeHtml(b.neighbor_code) + '">' +
          escapeHtml(bName) + ' (' + escapeHtml(b.neighbor_code) + ' · ' + escapeHtml(b.neighbor_financing_family) + ')' +
          '</button>'
        );
      }).join("");

      const activeBridge = bridges.find(function (b) { return b.neighbor_code === nbCode; }) || bridges[0];
      const nbLabel = isEn ? activeBridge.neighbor_name_en : activeBridge.neighbor_name_nl;
      const nbCountry = COUNTRY_MAP[activeBridge.neighbor_code];
      const leftText = isEn
        ? (("Selected framework (" + c.financing_family + "): " + (c.concrete_safeguard_en || c.eu_support_not_order_en || c.payout_and_coverage_en || "")).trim())
        : (activeBridge.country_a_collection_and_coverage_nl || "");
      const rightText = isEn
        ? (nbCountry ? (((nbCountry.collection_flow_en || "") + " " + (nbCountry.payout_and_coverage_en || "")).trim()) : "Switzerland (CH): 26 cantonal social funds under federal-bilateral coordination preserving domestic laws, languages and traditions.")
        : (activeBridge.country_b_collection_and_coverage_nl || "");
      const centerTitle = isEn ? "Parallel EU-Nomad Proposal" : "Parallel EU-Nomade Voorstel";
      const centerMain = isEn
        ? (activeBridge.eu_nomad_solution_center_en || "")
        : (activeBridge.eu_nomad_solution_center_nl || "");
      const frictionText = isEn
        ? (activeBridge.friction_point_en || "")
        : (activeBridge.friction_point_nl || "");
      const frictionLabel = isEn ? "Border friction:" : "Knelpunt op deze grens:";

      triadWrap.innerHTML =
        '<h3>' + (isEn ? "Step 2 · Compare bordering neighbour" : "Stap 2 · Vergelijk aangrenzend buurland") + '</h3>' +
        '<p class="muted">' +
        (isEn
          ? "Select a neighbouring state below (or directly on the dashed map border) to see how both national systems remain intact alongside the open bridge."
          : "Kies een buurland hieronder (of op de kaart) om te zien hoe beide nationale stelsels onaangetast naast de open koppeling blijven werken.") +
        '</p>' +
        '<div class="neighbour-btn-row">' + btnHtml + '</div>' +
        '<div class="triad-grid">' +
        '<div class="triad-col">' +
        '<h4>' + escapeHtml(pickCountryName(c)) + ' (' + escapeHtml(c.financing_family) + ')</h4>' +
        '<p>' + escapeHtml(leftText) + '</p>' +
        '</div>' +
        '<div class="triad-col triad-bridge">' +
        '<h4>' + escapeHtml(centerTitle) + '</h4>' +
        '<p>' + escapeHtml(centerMain) + '</p>' +
        '<p class="muted"><strong>' + escapeHtml(frictionLabel) + '</strong> ' + escapeHtml(frictionText) + '</p>' +
        '</div>' +
        '<div class="triad-col">' +
        '<h4>' + escapeHtml(nbLabel) + ' (' + escapeHtml(activeBridge.neighbor_financing_family) + ')</h4>' +
        '<p>' + escapeHtml(rightText) + '</p>' +
        '</div>' +
        '</div>';

      triadWrap.querySelectorAll("[data-pick-neighbour]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          selectCountry(c.code, btn.getAttribute("data-pick-neighbour"));
        });
      });
    }

    // Kaart-klik en toetsenbordactivatie (altijd aangeklikt land gc als hoofdland Country A)
    document.querySelectorAll(".eurostat-eu-country").forEach(function (g) {
      g.addEventListener("click", function () {
        const gc = g.getAttribute("data-code");
        if (gc) {
          const prevA = state.countryA;
          const nextCountry = COUNTRY_MAP[gc];
          const prevIsNeighbor = Boolean(
            nextCountry &&
            (nextCountry.neighbours || []).indexOf(prevA) !== -1 &&
            prevA !== gc
          );
          selectCountry(gc, prevIsNeighbor ? prevA : null);
        }
      });
      g.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          g.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        }
      });
    });

    if (selectEl) {
      selectEl.addEventListener("change", function () {
        if (selectEl.value) selectCountry(selectEl.value, null);
      });
    }

    /* MAP_TOGGLES_WIRING_START */
    const regBtn = document.getElementById("toggleRegionsBtn");
    const flgBtn = document.getElementById("toggleFlagsBtn");
    const hsBtn = document.getElementById("toggleHotspotsBtn");
    const svgCanvas = document.querySelector(".eurostat-svg-canvas");

    function updateMapToggleLabels() {
      const isEn = state.lang === "en";
      if (regBtn && svgCanvas) {
        const on = !svgCanvas.classList.contains("regions-hidden");
        regBtn.setAttribute("aria-pressed", on ? "true" : "false");
        regBtn.classList.toggle("is-active", on);
        regBtn.textContent = isEn
          ? (on ? "Regions & sub-states: ON" : "Regions & sub-states: OFF")
          : (on ? "Gewesten & regio's: Aan" : "Gewesten & regio's: Uit");
      }
      if (flgBtn && svgCanvas) {
        const on = !svgCanvas.classList.contains("flags-hidden");
        flgBtn.setAttribute("aria-pressed", on ? "true" : "false");
        flgBtn.classList.toggle("is-active", on);
        flgBtn.textContent = isEn
          ? (on ? "Country flags: ON" : "Country flags: OFF")
          : (on ? "Vlaggen op kaart: Aan" : "Vlaggen op kaart: Uit");
      }
      if (hsBtn && svgCanvas) {
        const on = !svgCanvas.classList.contains("hotspots-hidden");
        hsBtn.setAttribute("aria-pressed", on ? "true" : "false");
        hsBtn.classList.toggle("is-active", on);
        hsBtn.textContent = on ? "Border hotspots (A–J): ON" : "Border hotspots (A–J): OFF";
      }
    }

    if (regBtn && svgCanvas) {
      regBtn.addEventListener("click", function () {
        svgCanvas.classList.toggle("regions-hidden");
        updateMapToggleLabels();
      });
    }
    if (flgBtn && svgCanvas) {
      flgBtn.addEventListener("click", function () {
        svgCanvas.classList.toggle("flags-hidden");
        updateMapToggleLabels();
      });
    }
    if (hsBtn && svgCanvas) {
      hsBtn.addEventListener("click", function () {
        svgCanvas.classList.toggle("hotspots-hidden");
        updateMapToggleLabels();
      });
    }
    document.querySelectorAll(".lang-btn[data-lang]").forEach(function (lb) {
      lb.addEventListener("click", function () {
        setTimeout(updateMapToggleLabels, 0);
      });
    });
    updateMapToggleLabels();
    /* MAP_TOGGLES_WIRING_END */
if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        selectCountry("NL", "BE");
      });
    }

    // 50+ Onafhankelijke bronbevestigingen filteren zonder links
    function renderCorroborations() {
      if (!corrListEl) return;
      const scopeFilter = corrScopeSel ? corrScopeSel.value : "ALL";
      const q = (corrSearch ? corrSearch.value : "").trim().toLowerCase();
      const filtered = AUDIT_DATA.corroborations.filter(function (item) {
        if (scopeFilter !== "ALL" && item.scope !== scopeFilter && !(scopeFilter === "EU" && item.scope.indexOf("EU") !== -1)) {
          return false;
        }
        if (q) {
          const hay = (item.scope + " " + item.category + " " + item.publication + " " + item.title + " " + item.note_nl + " " + item.note_en).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });
      if (corrCountEl) {
        corrCountEl.textContent = String(filtered.length) + " / " + String(AUDIT_DATA.corroborations.length);
      }
      const isEn = state.lang === "en";
      corrListEl.innerHTML = filtered.map(function (item) {
        const note = isEn ? item.note_en : item.note_nl;
        return (
          '<article class="corr-card">' +
          '<div class="corr-meta">' + escapeHtml(item.scope) + ' · ' + escapeHtml(item.category) + ' · ' + escapeHtml(item.date) + '</div>' +
          '<h3>' + escapeHtml(item.publication) + '</h3>' +
          '<p><strong>' + escapeHtml(item.title) + '</strong></p>' +
          '<p class="muted">' + escapeHtml(note) + '</p>' +
          '</article>'
        );
      }).join("");
    }

    if (corrScopeSel && corrScopeSel.options.length <= 1) {
      const scopes = Array.from(new Set(AUDIT_DATA.corroborations.map(function (i) { return i.scope; }))).sort();
      scopes.forEach(function (sc) {
        const opt = document.createElement("option");
        opt.value = sc;
        opt.textContent = sc;
        corrScopeSel.appendChild(opt);
      });
      corrScopeSel.addEventListener("change", renderCorroborations);
    }
    if (corrSearch) {
      corrSearch.addEventListener("input", renderCorroborations);
    }

    selectCountry(state.countryA, state.countryB);
    renderCorroborations();
    /* V5_HOTSPOTS_AND_NONEU_START */
    const BORDER_HOTSPOTS = [{"id": "A", "short": "NL–BE", "title": "Zeeuws-Vlaanderen / Flanders", "corridor": "Netherlands (NL) – Belgium (BE)", "countryA": "NL", "countryB": "BE", "facts": "Daily two-way cross-border commuting through the Western Scheldt tunnel and regional corridors linking Zeeland Flanders with East and West Flanders. Anchors the primary empirical case file across 75+ institutions and 1,200+ chronological records.", "clash": "Automatic fiscal data flows across the border, yet EESSI social security routing stopped with error code 5124 for eighteen months while S072 healthcare registration, WIA/RIZIV illness cutoffs and local mobility passes stalled between two systems.", "bridge": "An open 5-field EU/ISO coordination channel exchanges certified status, medical-functional codes and waiting-period credits between Dutch and Belgian funds through domestic SOLVIT desks, without altering Dutch or Belgian benefit rules.", "case_link": "../nl/overzicht.html", "case_label": "Open full NL–BE empirical case file (Nederlands) →"}, {"id": "B", "short": "DK–SE", "title": "Øresund Region", "corridor": "Denmark (DK) – Sweden (SE)", "countryA": "DK", "countryB": "SE", "facts": "Over 15,000–20,000 daily rail and road commuters crossing the Øresund Bridge between Greater Copenhagen (Zealand) and Skåne (Malmö–Lund), linking two Nordic Beveridge/residence-hybrid welfare models.", "clash": "The bilateral Øresund tax treaty applies strict 50% day-count thresholds in the work state, whereas EU telework social-security thresholds follow different percentages; remote work days frequently trigger uncoordinated contribution shifts between Skatteverket/Försäkringskassan and Skattestyrelsen/Udbetaling Danmark.", "bridge": "Continuous cross-border residency-and-work synchronization records cumulative day ratios in one neutral digital attestation so neither pension accrual nor parental/sickness entitlement drops mid-year.", "case_link": null, "case_label": null}, {"id": "C", "short": "NL–BE–DE", "title": "Meuse–Rhine Euroregion", "corridor": "Netherlands (NL) – Belgium (BE) – Germany (DE)", "countryA": "BE", "countryB": "DE", "facts": "Historic three-country triangle connecting South Limburg (Maastricht/Heerlen), Belgian Limburg/Liège and the Aachen urban region across Dutch, French and German language communities.", "clash": "Trilateral workers hit diverging disability criteria (Dutch WIA vs. Belgian RIZIV vs. German DRV/Äquivalenzprinzip), non-aligned telework caps and hospital referral barriers across three distinct statutory insurance models.", "bridge": "Neutral functional classification fields translate domestic medical-capacity findings across all three legal systems while each national fund calculates its own pro-rata share.", "case_link": null, "case_label": null}, {"id": "D", "short": "LU–FR–DE–BE", "title": "Greater Region / SaarLorLux", "corridor": "Luxembourg (LU) – France (FR) – Germany (DE) – Belgium (BE)", "countryA": "LU", "countryB": "FR", "facts": "Europe's highest commuter concentration with 220,000+ daily border workers entering Luxembourg from Lorraine (FR), Wallonia (BE), Saarland and Rhineland-Palatinate (DE).", "clash": "Bilateral 34-day fiscal telework limits collide directly with EU 25% / 49.9% social security attribution rules, alongside long-running inter-state reimbursement disputes over cross-border unemployment and family benefits.", "bridge": "Unified threshold alerts and real-time EESSI clearance prevent surprise re-affiliation into residence funds while leaving Luxembourgish, French, Belgian and German tax treaties untouched.", "case_link": null, "case_label": null}, {"id": "E", "short": "FR–DE–CH", "title": "Upper Rhine / Oberrhein", "corridor": "France (FR) – Germany (DE) – Switzerland (CH)", "countryA": "FR", "countryB": "DE", "facts": "Tri-national Rhine corridor spanning Alsace–Moselle (with its distinct regional Régime Local social code), Baden-Württemberg, Rhineland-Palatinate and Swiss cantons around Basel.", "clash": "Moving across the Rhine switches between the local Alsace complementary health fund, German statutory Krankenkassen/Rentenversicherung and Swiss cantonal KVG/AHV, plus a third-country CH/EFTA legal perimeter.", "bridge": "Regional sub-code markers preserve Alsace–Moselle local rights, German Länder structures and Swiss cantonal coordination without requiring centralised harmonisation.", "case_link": null, "case_label": null}, {"id": "F", "short": "PL–DE", "title": "Polish–German Border", "corridor": "Poland (PL) – Germany (DE)", "countryA": "PL", "countryB": "DE", "facts": "High-volume industrial, logistics, care and posting corridor along the Oder–Neisse border linking Western Poland (Szczecin, Lubuskie, Lower Silesia) with Berlin–Brandenburg and Saxony.", "clash": "Frequent A1 posting verification delays, mismatches between ZUS contribution records and German DRV pension accounts, and statutory minimum-wage/sickness reporting friction leave workers temporarily uncovered.", "bridge": "Standardised A1/S1 verification tokens linked to existing ZUS and DRV registries prevent contribution double-billing and retroactive suspension of family/sickness benefits.", "case_link": null, "case_label": null}, {"id": "G", "short": "AT–SK–CZ–HU", "title": "Centrope Region", "corridor": "Austria (AT) – Slovakia (SK) – Czechia (CZ) – Hungary (HU)", "countryA": "AT", "countryB": "SK", "facts": "Dense Central European four-country commuting belt linking Vienna and Lower Austria with Bratislava, South Moravia and Western Hungary (especially healthcare, care and service staff).", "clash": "Austria's complex Dachverband/ÖGK architecture interfaces unevenly with neighbouring electronic registries, generating manual paper backlogs, family-allowance indexation disputes and delays in cross-border pension aggregation.", "bridge": "Automated EESSI-compatible baseline records reconcile multi-state insurance quarters prior to retirement or care incapacity claims, keeping every national formula independent.", "case_link": null, "case_label": null}, {"id": "H", "short": "IE–UK", "title": "Ireland / Northern Ireland", "corridor": "Ireland (IE) – United Kingdom (UK)", "countryA": "IE", "countryB": "UK", "facts": "Unique external land frontier inside the Common Travel Area between EU Member State Ireland and non-EU Northern Ireland (UK), with tens of thousands of daily healthcare, agrifood and service workers.", "clash": "Post-Brexit divergence separates EU Regulation 883/2004 from the UK–Ireland bilateral convention and Protocol rules, causing PRSI vs. National Insurance contribution splits for remote and cross-border workers.", "bridge": "Interoperable coordination modules mirror bilateral CTA conventions alongside EU Member State links (compare Ireland alongside EU maritime neighbour France or click the UK non-EU card below).", "case_link": null, "case_label": null}, {"id": "I", "short": "FR–IT–MC", "title": "Ventimiglia / Riviera", "corridor": "France (FR) – Italy (IT) – Monaco (MC)", "countryA": "FR", "countryB": "IT", "facts": "Mediterranean coastal commuter triangle connecting French Alpes-Maritimes, Liguria (Ventimiglia/Sanremo) and microstate Monaco's high-density labour market.", "clash": "Workers crossing between French CPAM/URSSAF, Italian INPS/ASL regional health authorities and Monegasque CCSS/CAMTI experience three incompatible filing regimes and bilateral-versus-EU coordination breaks.", "bridge": "Parallel clearance recognizes Italian ASL regional autonomy, French departmental funds and Monegasque microstate bilateral protocols under a single cross-border record.", "case_link": null, "case_label": null}, {"id": "J", "short": "ES–FR–AD", "title": "Basque / Pyrenees Border", "corridor": "Spain (ES) – France (FR) – Andorra (AD)", "countryA": "ES", "countryB": "FR", "facts": "Atlantic-to-Pyrenees border corridor spanning the Spanish Basque Country (autonomous Concierto Económico fiscal regime), Navarre, French Nouvelle-Aquitaine/Occitania and microstate Andorra.", "clash": "Workers moving between Spanish autonomous tax/social jurisdictions, French statutory funds and non-EU Andorra (CASS) lose contribution continuity due to differing fiscal-territorial rules.", "bridge": "Jurisdiction-aware origin coding links Basque/Spanish autonomy, French regional funds and Andorran bilateral CASS records without touching domestic taxation or regional charters.", "case_link": null, "case_label": null}];
    const HOTSPOT_MAP = Object.fromEntries(BORDER_HOTSPOTS.map(function (h) { return [h.id, h]; }));
    const hotspotBox = document.getElementById("hotspotDetailBox");

    function selectHotspot(hid) {
      const h = HOTSPOT_MAP[hid];
      if (!h || !hotspotBox) return;
      document.querySelectorAll(".eurostat-hotspot-marker, .hotspot-chip").forEach(function (el) {
        const match = el.getAttribute("data-hotspot-id") === hid;
        el.classList.toggle("is-active", match);
        if (el.hasAttribute("aria-pressed")) el.setAttribute("aria-pressed", match ? "true" : "false");
      });
      const caseLinkHtml = h.case_link
        ? ' <a class="secondary-cta" href="' + escapeHtml(h.case_link) + '">' + escapeHtml(h.case_label) + '</a>'
        : "";
      hotspotBox.innerHTML =
        '<div class="hotspot-detail-head">' +
          '<div><span class="eyebrow">Border Hotspot ' + escapeHtml(h.id) + ' · ' + escapeHtml(h.corridor) + '</span>' +
          '<h3 style="margin:0.15rem 0 0 0;">' + escapeHtml(h.title) + '</h3></div>' +
          '<button type="button" class="pill-btn" id="closeHotspotBoxBtn">Close panel</button>' +
        '</div>' +
        '<p><strong>Cross-border movement facts:</strong> ' + escapeHtml(h.facts) + '</p>' +
        '<p><strong>Specific clash mechanism:</strong> ' + escapeHtml(h.clash) + '</p>' +
        '<p><strong>Parallel EU Nomad bridge:</strong> ' + escapeHtml(h.bridge) + '</p>' +
        '<div class="btn-group" style="margin-top:0.85rem;">' +
          '<button type="button" class="primary-cta" style="margin-top:0;" id="loadHotspotCorridorBtn">Load this corridor in the comparator below →</button>' +
          caseLinkHtml +
        '</div>';
      hotspotBox.hidden = false;
      if (statusLive) {
        statusLive.textContent = "Selected hotspot " + h.id + ": " + h.title + " (" + h.corridor + ")";
      }
      const loadBtn = document.getElementById("loadHotspotCorridorBtn");
      if (loadBtn) {
        loadBtn.addEventListener("click", function () {
          selectCountry(h.countryA, h.countryB);
          if (detailWrap && typeof detailWrap.scrollIntoView === "function") {
            detailWrap.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      }
      const closeBtn = document.getElementById("closeHotspotBoxBtn");
      if (closeBtn) {
        closeBtn.addEventListener("click", function () {
          hotspotBox.hidden = true;
          document.querySelectorAll(".eurostat-hotspot-marker, .hotspot-chip").forEach(function (el) {
            el.classList.remove("is-active");
            if (el.hasAttribute("aria-pressed")) el.setAttribute("aria-pressed", "false");
          });
        });
      }
    }

    document.querySelectorAll(".eurostat-hotspot-marker, .hotspot-chip").forEach(function (el) {
      el.addEventListener("click", function () {
        const hid = el.getAttribute("data-hotspot-id");
        if (hid) selectHotspot(hid);
      });
      el.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          const hid = el.getAttribute("data-hotspot-id");
          if (hid) selectHotspot(hid);
        }
      });
    });

    document.querySelectorAll(".eurostat-noneu-clickable[data-noneu-code]").forEach(function (el) {
      function jumpToNonEu() {
        const code = el.getAttribute("data-noneu-code");
        if (!code || !nonEuGrid) return;
        nonEuGrid.querySelectorAll(".corr-card").forEach(function (c) {
          c.classList.toggle("is-highlighted-noneu", c.getAttribute("data-noneu-code") === code);
        });
        const target = nonEuGrid.querySelector('.corr-card[data-noneu-code="' + code + '"]');
        if (target && typeof target.scrollIntoView === "function") {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        if (statusLive) {
          statusLive.textContent = "Highlighted non-EU reference card: " + code;
        }
      }
      el.addEventListener("click", jumpToNonEu);
      el.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          jumpToNonEu();
        }
      });
    });
    /* V5_HOTSPOTS_AND_NONEU_END */
  }

/* === MOBILE HEADER MENU V10 === */

  /* === V20 IN PRACTICE DROPDOWN MENU === */
  function setupNavDropdowns() {
    var wraps = document.querySelectorAll("[data-nav-dropdown]");
    if (!wraps.length) return;
    wraps.forEach(function (wrap) {
      if (wrap.dataset.ddBound === "1") return;
      wrap.dataset.ddBound = "1";
      var btn = wrap.querySelector(".nav-dropdown-btn");
      var menu = wrap.querySelector(".nav-dropdown-menu");
      if (!btn || !menu) return;

      function setOpen(open, focusBtn) {
        menu.hidden = !open;
        wrap.classList.toggle("is-open", open);
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        if (!open && focusBtn && typeof btn.focus === "function") btn.focus();
      }

      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        setOpen(menu.hidden, false);
      });

      btn.addEventListener("keydown", function (ev) {
        if (ev.key === "ArrowDown") {
          ev.preventDefault();
          setOpen(true, false);
          var first = menu.querySelector("a");
          if (first) first.focus();
        } else if (ev.key === "Escape") {
          setOpen(false, true);
        }
      });

      menu.addEventListener("keydown", function (ev) {
        var items = Array.prototype.slice.call(menu.querySelectorAll("a[role='menuitem'], a"));
        var idx = items.indexOf(document.activeElement);
        if (ev.key === "Escape") {
          ev.preventDefault();
          setOpen(false, true);
        } else if (ev.key === "ArrowDown" && items.length) {
          ev.preventDefault();
          items[(idx + 1) % items.length].focus();
        } else if (ev.key === "ArrowUp" && items.length) {
          ev.preventDefault();
          items[(idx - 1 + items.length) % items.length].focus();
        } else if (ev.key === "Home" && items.length) {
          ev.preventDefault();
          items[0].focus();
        } else if (ev.key === "End" && items.length) {
          ev.preventDefault();
          items[items.length - 1].focus();
        }
      });

      wrap.addEventListener("focusout", function (ev) {
        if (menu.hidden) return;
        var next = ev.relatedTarget;
        if (!next || !wrap.contains(next)) {
          setOpen(false, false);
        }
      });

      document.addEventListener("click", function (ev) {
        if (!menu.hidden && !wrap.contains(ev.target)) {
          setOpen(false, false);
        }
      });
    });
  }

  function setupMobileMenu() {
    const menuBtn = document.getElementById("mobileMenuBtn");
    const primaryNav = document.getElementById("primaryNav");
    const settingsBtn = document.getElementById("settingsToggleBtn");
    const settingsDrawer = document.getElementById("settingsDrawer");
    const topbar = document.querySelector(".site-topbar");
    if (!menuBtn || !primaryNav || menuBtn.dataset.mobileBound === "1") return;
    menuBtn.dataset.mobileBound = "1";

    function closeMenu(returnFocus) {
      if (!primaryNav.classList.contains("is-open")) return;
      primaryNav.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
      if (returnFocus && typeof menuBtn.focus === "function") {
        menuBtn.focus();
      }
    }

    function closeSettings() {
      if (settingsDrawer && !settingsDrawer.hidden) {
        settingsDrawer.hidden = true;
      }
      if (settingsBtn) {
        settingsBtn.setAttribute("aria-expanded", "false");
      }
    }

    menuBtn.addEventListener("click", function () {
      const willOpen = !primaryNav.classList.contains("is-open");
      if (willOpen) {
        closeSettings();
        primaryNav.classList.add("is-open");
        menuBtn.setAttribute("aria-expanded", "true");
      } else {
        closeMenu(false);
      }
    });

    if (settingsBtn) {
      settingsBtn.addEventListener("click", function () {
        closeMenu(false);
      });
    }

    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        closeMenu(false);
      });
    });

    document.addEventListener("click", function (ev) {
      if (!primaryNav.classList.contains("is-open")) return;
      if (topbar && !topbar.contains(ev.target)) {
        closeMenu(false);
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && primaryNav.classList.contains("is-open")) {
        const insideNav = primaryNav.contains(document.activeElement);
        closeMenu(insideNav);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) {
        closeMenu(false);
      }
    });
  }
  /* === END MOBILE HEADER MENU V10 === */

/* === BACK TO TOP V21 (DOCKABLE TO RIGHT EDGE) === */
  function setupBackToTop() {
    if (document.getElementById("backToTopDock")) return;
    const isEn = (document.documentElement.lang || "").toLowerCase() === "en" ||
      (window.location && window.location.pathname && window.location.pathname.indexOf("/eu/") !== -1);

    const dock = document.createElement("div");
    dock.id = "backToTopDock";
    dock.className = "btt-dock";
    dock.hidden = true;

    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "btt-dock-tab";
    tab.setAttribute("aria-label", isEn ? "Hide or show back-to-top button" : "Omhoog-knop inklappen of tonen");
    tab.setAttribute("title", isEn ? "Dock / undock button" : "Knop wegklappen / terugzetten");

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "backToTopBtn";
    btn.className = "back-to-top-btn";
    btn.setAttribute("aria-label", isEn ? "Back to top" : "Terug naar boven");
    btn.setAttribute("title", isEn ? "Back to top" : "Terug naar boven");
    btn.textContent = "↑";

    dock.appendChild(tab);
    dock.appendChild(btn);
    document.body.appendChild(dock);

    let docked = false;
    try { docked = window.localStorage.getItem("au_btt_docked") === "1"; } catch (e) {}

    function applyDock() {
      dock.classList.toggle("is-docked", docked);
      tab.textContent = docked ? "‹" : "›";
      tab.setAttribute("aria-expanded", docked ? "false" : "true");
    }
    applyDock();

    function syncVisibility() {
      dock.hidden = (window.scrollY || window.pageYOffset || 0) <= 220;
    }
    window.addEventListener("scroll", syncVisibility, { passive: true });
    syncVisibility();

    tab.addEventListener("click", function () {
      docked = !docked;
      try { window.localStorage.setItem("au_btt_docked", docked ? "1" : "0"); } catch (e) {}
      applyDock();
    });

    btn.addEventListener("click", function () {
      const quiet = document.documentElement.getAttribute("data-quiet") === "true";
      window.scrollTo({ top: 0, behavior: quiet ? "auto" : "smooth" });
    });
  }

  /* === V22 RESTORED SETTINGS DRAWER & AUDIO BUTTON LISTENERS === */
  function setupSettingsAndAudio() {
    const settingsBtn = document.getElementById("settingsToggleBtn");
    const settingsDrawer = document.getElementById("settingsDrawer");
    const topbar = document.querySelector(".site-topbar");

    if (settingsBtn && settingsDrawer && settingsBtn.dataset.settingsBound !== "1") {
      settingsBtn.dataset.settingsBound = "1";
      function closeDrawer(focusBtn) {
        if (settingsDrawer.hidden) return;
        settingsDrawer.hidden = true;
        settingsBtn.setAttribute("aria-expanded", "false");
        if (focusBtn && typeof settingsBtn.focus === "function") settingsBtn.focus();
      }
      settingsBtn.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        const willOpen = settingsDrawer.hidden;
        settingsDrawer.hidden = !willOpen;
        settingsBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      });
      document.addEventListener("click", function (ev) {
        if (!settingsDrawer.hidden && topbar && !topbar.contains(ev.target)) {
          closeDrawer(false);
        }
      });
      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && !settingsDrawer.hidden) {
          closeDrawer(true);
        }
      });
    }

    document.querySelectorAll("[data-set-theme]").forEach(function (b) {
      if (b.dataset.prefBound === "1") return;
      b.dataset.prefBound = "1";
      b.addEventListener("click", function () {
        state.theme = b.getAttribute("data-set-theme") || "dark";
        setStored(KEYS.theme, state.theme);
        applyThemeAndPrefs();
        syncSettingsButtons();
      });
    });

    document.querySelectorAll("[data-set-scale]").forEach(function (b) {
      if (b.dataset.prefBound === "1") return;
      b.dataset.prefBound = "1";
      b.addEventListener("click", function () {
        state.scale = b.getAttribute("data-set-scale") || "100";
        setStored(KEYS.scale, state.scale);
        applyThemeAndPrefs();
        syncSettingsButtons();
      });
    });

    document.querySelectorAll("[data-set-spacing]").forEach(function (b) {
      if (b.dataset.prefBound === "1") return;
      b.dataset.prefBound = "1";
      b.addEventListener("click", function () {
        state.spacing = b.getAttribute("data-set-spacing") || "normal";
        setStored(KEYS.spacing, state.spacing);
        applyThemeAndPrefs();
        syncSettingsButtons();
      });
    });

    document.querySelectorAll("[data-toggle-quiet]").forEach(function (b) {
      if (b.dataset.prefBound === "1") return;
      b.dataset.prefBound = "1";
      b.addEventListener("click", function () {
        state.quiet = state.quiet === "true" ? "false" : "true";
        setStored(KEYS.quiet, state.quiet);
        applyThemeAndPrefs();
        syncSettingsButtons();
      });
    });

    document.querySelectorAll("[data-reset-prefs]").forEach(function (b) {
      if (b.dataset.prefBound === "1") return;
      b.dataset.prefBound = "1";
      b.addEventListener("click", function () {
        state.theme = "dark";
        state.scale = "100";
        state.spacing = "normal";
        state.quiet = "false";
        setStored(KEYS.theme, state.theme);
        setStored(KEYS.scale, state.scale);
        setStored(KEYS.spacing, state.spacing);
        setStored(KEYS.quiet, state.quiet);
        applyThemeAndPrefs();
        syncSettingsButtons();
      });
    });

    if (!document.body.dataset.audioDelegated) {
      document.body.dataset.audioDelegated = "1";
      document.addEventListener("click", function (ev) {
        const audioBtn = ev.target && ev.target.closest ? ev.target.closest(".audio-btn[data-audio-key]") : null;
        if (!audioBtn) return;
        ev.preventDefault();
        ev.stopPropagation();
        window.dispatchEvent(new CustomEvent("site:stopGlobalAudio"));
        playDiagramAudio(audioBtn);
      });
    }
  }


  /* === V23 AUTOMATIC BROWSER-LANGUAGE GOOGLE TRANSLATE SWITCHER === */
  var GT_EU24 = "bg,cs,da,de,el,en,es,et,fi,fr,ga,hr,hu,it,lt,lv,mt,nl,pl,pt,ro,sk,sl,sv";
  var GT_EU24_SET = {};
  GT_EU24.split(",").forEach(function (c) { GT_EU24_SET[c] = true; });
  var GT_PREF_KEY = "ga_gt_pref_v1";

  function getPageLang() {
    var raw = (document.documentElement.lang || "en").toLowerCase().split("-")[0];
    return raw === "nl" ? "nl" : "en";
  }

  function getBrowserLang() {
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "";
    return String(nav).toLowerCase().split("-")[0].trim();
  }

  function readGtPref() {
    try { return localStorage.getItem(GT_PREF_KEY) || ""; } catch (e) { return ""; }
  }

  function writeGtPref(val) {
    try {
      if (val) localStorage.setItem(GT_PREF_KEY, val);
      else localStorage.removeItem(GT_PREF_KEY);
    } catch (e) {}
  }

  function setGoogTransCookie(targetLang, sourceLang) {
    var host = window.location.hostname || "";
    var val = targetLang ? "/" + (sourceLang || "en") + "/" + targetLang : "";
    var exp = targetLang ? "" : "; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    document.cookie = "googtrans=" + val + exp + "; path=/; SameSite=Lax";
    if (host && host.indexOf(".") !== -1) {
      document.cookie = "googtrans=" + val + exp + "; path=/; domain=." + host.replace(/^www\./, "") + "; SameSite=Lax";
    }
    if (host === "grensarbeid.org" || host.slice(-16) === ".grensarbeid.org") {
      document.cookie = "googtrans=" + val + exp + "; path=/; domain=.grensarbeid.org; SameSite=Lax";
    }
  }

  function loadGoogleTranslateScript(pageLang) {
    if (window.__gtScriptLoaded) return;
    window.__gtScriptLoaded = true;
    var hostDiv = document.getElementById("google_translate_element");
    if (!hostDiv) {
      hostDiv = document.createElement("div");
      hostDiv.id = "google_translate_element";
      hostDiv.className = "sr-only";
      hostDiv.setAttribute("aria-hidden", "true");
      document.body.appendChild(hostDiv);
    }
    window.googleTranslateElementInit = function () {
      if (!window.google || !window.google.translate) return;
      new window.google.translate.TranslateElement({
        pageLanguage: pageLang,
        includedLanguages: GT_EU24,
        autoDisplay: false
      }, "google_translate_element");
    };
    var sc = document.createElement("script");
    sc.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    sc.async = true;
    document.head.appendChild(sc);
  }

  function setupGoogleTranslate() {
    var pageLang = getPageLang();
    var browserLang = getBrowserLang();
    var pref = readGtPref();
    var activeTarget = "";

    if (pref === "orig") {
      setGoogTransCookie("", pageLang);
      activeTarget = "";
    } else if (pref && GT_EU24_SET[pref]) {
      if (pref === pageLang) {
        setGoogTransCookie("", pageLang);
        activeTarget = "";
      } else {
        setGoogTransCookie(pref, pageLang);
        activeTarget = pref;
        loadGoogleTranslateScript(pageLang);
      }
    } else {
      if (browserLang && GT_EU24_SET[browserLang] && browserLang !== pageLang) {
        setGoogTransCookie(browserLang, pageLang);
        activeTarget = browserLang;
        loadGoogleTranslateScript(pageLang);
      } else {
        setGoogTransCookie("", pageLang);
        activeTarget = "";
      }
    }

    var sel = document.getElementById("siteLangSelect");
    if (sel) {
      sel.value = activeTarget;
      sel.addEventListener("change", function () {
        var chosen = sel.value || "";
        if (!chosen) {
          writeGtPref("orig");
          setGoogTransCookie("", pageLang);
        } else {
          writeGtPref(chosen);
          if (chosen === pageLang) {
            setGoogTransCookie("", pageLang);
          } else {
            setGoogTransCookie(chosen, pageLang);
          }
        }
        window.location.reload();
      });
    }
  }
  /* === END V23 GOOGLE TRANSLATE SWITCHER === */


  /* === V23 WEB SPEECH AUDIO READER (STORY MODE + CLICK-TO-READ + LANG-LOCK) === */
  function setupSiteAudioReader() {
    var btn = document.getElementById("siteAudioBtn");
    if (!btn) return;
    if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") {
      btn.addEventListener("click", function () {
        var isNl = (document.documentElement.lang || "").toLowerCase().indexOf("nl") === 0;
        window.alert(isNl ? "Voorlezen wordt door deze mobiele browser niet ondersteund." : "Text-to-speech is not supported by this mobile browser.");
      });
      return;
    }

    var synth = window.speechSynthesis;
    var RATE_KEY = "ga_tts_rate_v1";
    var rates = [0.9, 1.0, 1.15];
    var currentRate = 1.0;
    try {
      var savedRate = parseFloat(localStorage.getItem(RATE_KEY) || "1.0");
      if (rates.indexOf(savedRate) !== -1) currentRate = savedRate;
    } catch (e) {}

    var ACRONYM_ALLOW = {
      EU: 1, UN: 1, US: 1, UK: 1, NL: 1, BE: 1, UWV: 1, SVB: 1, CM: 1,
      BKR: 1, ING: 1, AVG: 1, WIA: 1, WMO: 1, GGD: 1, ACM: 1, AP: 1,
      VAT: 1, GDP: 1, ISO: 1, PDF: 1, CC: 1, BY: 1, PETI: 1, EC: 1,
      EESSI: 1, DAC: 1, CRS: 1, RIZIV: 1, RSZ: 1, ICD: 1, ICF: 1,
      GIP: 1, EURES: 1, KIFID: 1, AFM: 1, CPLT: 1, BSN: 1, GDPR: 1,
      KSZ: 1, FOD: 1, CAK: 1, CZ: 1, RVA: 1, GBA: 1, BZ: 1, UZ: 1,
      VN: 1, WHO: 1, SOLVIT: 1, ELA: 1, ESSPASS: 1, EHDS: 1, EHIC: 1,
      EFTA: 1, EEA: 1, OECD: 1, OHCHR: 1, TEU: 1, TFEU: 1, VWEU: 1,
      TSI: 1, CBS: 1, EUR: 1, FR: 1, FSO: 1, HIVA: 1, ITEM: 1, KU: 1,
      NUTS: 1, EEG: 1, DG: 1, HAN: 1, RBVZ: 1, ZVW: 1, ASEAN: 1, BRIO: 1
    };

    var LOCALE_MAP = {
      nl: "nl-NL", en: "en-US", de: "de-DE", fr: "fr-FR",
      es: "es-ES", it: "it-IT", pt: "pt-PT", pl: "pl-PL"
    };

    var STOPWORDS = {
      nl: { de:1, het:1, een:1, van:1, voor:1, met:1, dat:1, die:1, niet:1, zijn:1, wordt:1, maar:1, ook:1, naar:1, bij:1, door:1, tussen:1, over:1, geen:1, onder:1, tegen:1, uit:1, waar:1, deze:1, dit:1, hoe:1, wanneer:1 },
      en: { the:1, and:1, of:1, to:1, is:1, that:1, for:1, with:1, are:1, from:1, this:1, not:1, by:1, which:1, across:1, between:1, when:1, where:1, both:1, either:1, how:1, your:1, their:1, into:1 },
      de: { der:1, die:1, das:1, und:1, von:1, zu:1, den:1, mit:1, ist:1, auf:1, für:1, nicht:1, sich:1, ein:1, eine:1, dem:1, auch:1, bei:1, über:1, nach:1, durch:1, oder:1, wie:1, zwischen:1 },
      fr: { le:1, la:1, les:1, des:1, du:1, et:1, un:1, une:1, pour:1, dans:1, que:1, qui:1, pas:1, est:1, sur:1, avec:1, par:1, aux:1, plus:1, mais:1, entre:1, cette:1, sont:1 },
      es: { el:1, la:1, los:1, las:1, del:1, que:1, por:1, para:1, con:1, una:1, uno:1, como:1, pero:1, más:1, entre:1, sobre:1, sin:1, este:1, esta:1, son:1 },
      it: { il:1, lo:1, gli:1, le:1, di:1, del:1, della:1, che:1, per:1, con:1, non:1, una:1, sono:1, tra:1, anche:1, come:1, nel:1, nella:1, sul:1, questo:1 }
    };

    var SKIP_SELECTOR = [
      "script", "style", "nav", "header.site-topbar", "footer", "svg",
      "button", "form", "select", "option", "input", "textarea", "label",
      "noscript", "sup", ".sr-only", "[hidden]", "[data-tts-skip]",
      ".filter-bar", ".btn-group", ".kbd-hint", ".meta-chip", ".eyebrow",
      ".badge", ".babel-zoom-bar", ".babel-flag-wall", ".babel-t8-flag-strip",
      ".babel-footnotes", "details.tech-refs-accordion", ".section-footnotes-strip", "#siteFootnotePopover", ".fn-trigger", ".sandbox-support-box", "details:not([open])", "table"
    ].join(",");

    var INLINE_SKIP_SELECTOR = "script,style,svg,button,sup,.fn-trigger,.section-footnotes-strip,.sr-only,[hidden],[data-tts-skip],.badge,.eyebrow,.meta-chip,.kbd-hint";
    var EXAMPLE_CARD_SELECTOR = ".babel-ex-card,.babel-example,.example-card";
    var GENERIC_CARD_SELECTOR = ".card,.grid-card,.pillar-card,.summary-card";
    var INTERACTIVE_IGNORE_SELECTOR = "a, button, input, select, textarea, summary, label, [role='button']";

    var queue = [];
    var idx = 0;
    var isActive = false;
    var isPaused = false;
    var clickToRead = true;
    var speakToken = 0;
    var pauseTimer = null;
    var activeHighlightEl = null;
    var lockedPageLang = null;
    var lockedLangSig = "";
    var popupSpeakToken = 0;
    var activePopupBtn = null;

    var bar = null;
    var prevBtn = null;
    var playBtn = null;
    var nextBtn = null;
    var clickReadBtn = null;
    var rateBtn = null;
    var progEl = null;

    function makeLangInfo(base, fullHint) {
      var b = (base || "en").toLowerCase().split("-")[0] || "en";
      var bcp = (fullHint && fullHint.indexOf(b + "-") === 0) ? fullHint : (LOCALE_MAP[b] || b);
      return { base: b, full: bcp.toLowerCase(), bcp47: bcp };
    }

    function detectSpeechLang() {
      var raw = "";
      var m = document.cookie.match(/(?:^|;\s*)googtrans=([^;]+)/);
      if (m) {
        var parts = decodeURIComponent(m[1] || "").split("/");
        if (parts.length >= 3 && parts[2]) {
          raw = parts[2].trim().toLowerCase();
        }
      }
      var docLang = (document.documentElement.lang || "").trim().toLowerCase();
      if (!raw || raw === "auto") {
        raw = docLang || "en";
      } else if (docLang && docLang.indexOf(raw) === 0 && docLang.length > raw.length) {
        raw = docLang;
      }
      var base = raw.split("-")[0] || "en";
      return makeLangInfo(base, raw);
    }

    function getLangSignal() {
      var docLang = (document.documentElement.lang || "").trim().toLowerCase();
      var m = document.cookie.match(/(?:^|;\s*)googtrans=([^;]+)/);
      var gt = m ? decodeURIComponent(m[1] || "") : "";
      var tr = document.documentElement.classList.contains("translated-ltr") || document.documentElement.classList.contains("translated-rtl") ? "1" : "0";
      return docLang + "|" + gt + "|" + tr;
    }

    function scoreLangFromText(text) {
      if (!text) return "";
      var words = String(text).toLowerCase().match(/[a-z\u00e0-\u00ff]+/g);
      if (!words || words.length < 4) return "";
      var langs = ["nl", "en", "de", "fr", "es", "it"];
      var bestLang = "", bestScore = 0, secondScore = 0;
      for (var i = 0; i < langs.length; i++) {
        var l = langs[i], dict = STOPWORDS[l], sc = 0;
        for (var j = 0; j < words.length; j++) { if (dict[words[j]]) sc += 1; }
        if (sc > bestScore) { secondScore = bestScore; bestScore = sc; bestLang = l; }
        else if (sc > secondScore) { secondScore = sc; }
      }
      return (bestLang && bestScore >= 3 && bestScore > secondScore) ? bestLang : "";
    }

    function isPageTranslated(lockedLang) {
      var htmlEl = document.documentElement;
      if (htmlEl.classList.contains("translated-ltr") || htmlEl.classList.contains("translated-rtl")) {
        return true;
      }
      var m = document.cookie.match(/(?:^|;\s*)googtrans=([^;]+)/);
      if (m) {
        var parts = decodeURIComponent(m[1] || "").split("/");
        if (parts.length >= 3 && parts[2] && parts[2] !== parts[1]) {
          return true;
        }
      }
      var srcLang = (htmlEl.getAttribute("lang") || "en").toLowerCase().split("-")[0] || "en";
      if (lockedLang && lockedLang.base && lockedLang.base !== srcLang) {
        return true;
      }
      return false;
    }

    function detectPageSpokenLang(forceRefresh) {
      var sig = getLangSignal();
      if (!forceRefresh && lockedPageLang && sig === lockedLangSig) {
        return lockedPageLang;
      }
      var prevLocked = lockedPageLang;
      var mainEl = document.querySelector("main") || document.body;
      var sample = (mainEl.innerText || mainEl.textContent || "").replace(/\s+/g, " ").trim().slice(0, 1800);
      var fallback = detectSpeechLang();
      var byText = scoreLangFromText(sample);
      var candidate = byText ? makeLangInfo(byText, "") : fallback;
      // Val nooit terug op Engels zolang een niet-Engelse taal via vertaling vaststaat
      if (prevLocked && prevLocked.base && prevLocked.base !== "en" && isPageTranslated(prevLocked) && candidate.base === "en") {
        lockedPageLang = prevLocked;
      } else {
        lockedPageLang = candidate;
      }
      lockedLangSig = sig;
      return lockedPageLang;
    }

    var settleTimer = null;
    var settleMaxTimer = null;
    var settleObserver = null;
    var settleToken = 0;

    function cancelTranslationSettle() {
      settleToken += 1;
      if (settleTimer !== null) { window.clearTimeout(settleTimer); settleTimer = null; }
      if (settleMaxTimer !== null) { window.clearTimeout(settleMaxTimer); settleMaxTimer = null; }
      if (settleObserver) {
        try { settleObserver.disconnect(); } catch (e) {}
        settleObserver = null;
      }
    }

    function waitForTranslationSettle(containerEl, lockedLang, doneCb) {
      cancelTranslationSettle();
      var mySettle = settleToken;
      if (!isPageTranslated(lockedLang)) {
        settleTimer = window.setTimeout(function () {
          if (mySettle !== settleToken) return;
          settleTimer = null;
          if (typeof doneCb === "function") doneCb();
        }, 150);
        return;
      }

      var finished = false;
      var minDone = false;
      var debounceTimer = null;
      var target = containerEl || document.querySelector("main") || document.body;

      function finish() {
        if (finished || mySettle !== settleToken) return;
        finished = true;
        if (debounceTimer !== null) { window.clearTimeout(debounceTimer); debounceTimer = null; }
        if (settleTimer !== null) { window.clearTimeout(settleTimer); settleTimer = null; }
        if (settleMaxTimer !== null) { window.clearTimeout(settleMaxTimer); settleMaxTimer = null; }
        if (settleObserver) {
          try { settleObserver.disconnect(); } catch (e) {}
          settleObserver = null;
        }
        if (lockedLang && lockedLang.base && lockedLang.base !== "en") {
          lockedPageLang = lockedLang;
        }
        if (typeof doneCb === "function") doneCb();
      }

      function bumpDebounce() {
        if (debounceTimer !== null) window.clearTimeout(debounceTimer);
        debounceTimer = window.setTimeout(function () {
          debounceTimer = null;
          if (minDone) finish();
        }, 450);
      }

      if (typeof window.MutationObserver === "function" && target) {
        settleObserver = new window.MutationObserver(function () {
          bumpDebounce();
        });
        try {
          settleObserver.observe(target, { childList: true, subtree: true, characterData: true });
        } catch (e) {}
      }

      settleTimer = window.setTimeout(function () {
        minDone = true;
        if (debounceTimer === null) finish();
      }, 1400);

      settleMaxTimer = window.setTimeout(function () {
        finish();
      }, 2800);
    }

    function detectSpokenLang() {
      return detectPageSpokenLang(false);
    }

    function pickVoice(langInfo) {
      // Op Android / Chrome Mobile: forceer geen lokale/robotachtige stem via utt.voice,
      // zodat Chrome automatisch de natuurlijke systeem-/Google-stem voor utt.lang gebruikt.
      var ua = (typeof navigator !== "undefined" && navigator.userAgent) ? navigator.userAgent : "";
      if (/Android/i.test(ua)) return null;
      var voices = synth.getVoices ? synth.getVoices() : [];
      if (!voices || !voices.length) return null;
      var base = langInfo.base;
      var full = langInfo.full;
      var qualityRe = /Natural|Neural|Online|Google/i;
      var best = null;
      var bestScore = -1;

      for (var i = 0; i < voices.length; i++) {
        var v = voices[i];
        var vl = (v.lang || "").toLowerCase().replace("_", "-");
        if (!vl) continue;
        var vBase = vl.split("-")[0];
        if (vBase !== base) continue;

        var isExact = (vl === full) ||
          (base === "nl" && vl === "nl-nl") ||
          (base === "en" && (vl === "en-gb" || vl === "en-us"));
        var isHighQuality = qualityRe.test(v.name || "");

        var score = 0;
        if (isExact && isHighQuality) score = 40;
        else if (isExact) score = 30;
        else if (isHighQuality) score = 20;
        else score = 10;

        if (isHighQuality && /Natural|Neural/i.test(v.name || "")) score += 2;
        if (v.default) score += 1;

        if (score > bestScore) {
          bestScore = score;
          best = v;
        }
      }
      return best;
    }

    function normalizeForSpeech(text, langBase) {
      if (!text) return "";
      var s = String(text);

      s = s.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, " ");
      s = s.replace(/[\u2600-\u27BF\uFE0E\uFE0F]/g, " ");
      s = s.replace(/\[\d+\]/g, " ");
      s = s.replace(/\((?:click|klik)\s*\+\s*(?:for|voor)\s+[^)]+\)/gi, " ");

      s = s.replace(/\bOF\s*\/\s*OF\b/g, "of, of");
      s = s.replace(/\bEN\s*\/\s*EN\b/g, "en, en");
      s = s.replace(/\bEITHER\s*\/\s*OR\b/g, "either or");
      s = s.replace(/\bBOTH\s*\/\s*AND\b/g, "both and");

      var nlBePhrase = langBase === "nl"
        ? "Nederland en Belgi\u00eb"
        : (langBase === "de" ? "die Niederlande und Belgien" : "the Netherlands and Belgium");
      s = s.replace(/\bNL\s*[\u2013\u2014\-/]\s*BE\b/g, nlBePhrase);
      s = s.replace(/\bEU[\-\u2013\s]?27\b/g, "EU 27");

      var dotWord = langBase === "nl" ? "punt" : (langBase === "de" ? "Punkt" : "dot");
      s = s.replace(/grensarbeid\.org/gi, "grensarbeid " + dotWord + " org");

      var andWord = langBase === "nl" ? "en" : (langBase === "de" ? "und" : "and");
      var ofWord = langBase === "nl" ? "van" : (langBase === "de" ? "aus" : "of");
      var toWord = langBase === "nl" ? "tot" : (langBase === "de" ? "bis" : "to");
      s = s.replace(/\bDAC\s*\/\s*CRS\b/g, "DAC " + andWord + " CRS");
      s = s.replace(/\bPETI\s+(\d+)\/(\d{4})\b/g, "PETI $1 " + ofWord + " $2");
      s = s.replace(/\bCPLT\((\d{4})\)(\d+)\b/g, "CPLT $1 $2");
      s = s.replace(/_/g, " ");
      s = s.replace(/[\u2190-\u21FF\u25A0-\u25FF\u2900-\u297F\u2022\u00B7|│▪▫◆◇★☆✓✔✕✖]/g, " ");
      s = s.replace(/\s*[\u2014]\s*/g, ", ");
      s = s.replace(/\s+[\u2013\-]\s+/g, ", ");
      s = s.replace(/(\d)\u2013(\d)/g, "$1 " + toWord + " $2");
      s = s.replace(/\u2013/g, ", ");

      s = s.replace(/\b([A-Z\u00C0-\u00D6\u00D8-\u00DE]{2,})\b/g, function (word) {
        if (ACRONYM_ALLOW[word]) return word;
        return word.toLowerCase();
      });

      s = s.replace(/\s+/g, " ").trim();
      s = s.replace(/\s+([,.;:!?])/g, "$1");
      s = s.replace(/\.{2,}/g, ".");
      s = s.replace(/,\s*,+/g, ",");
      s = s.replace(/:\s*\./g, ":");
      s = s.replace(/\.\s*,/g, ".");
      s = s.replace(/^[,\s;:\-]+/, "").trim();

      if (!s || /^[\s.,;:!?'"()\-\/]+$/.test(s)) return "";
      return s;
    }

    function splitTextToStrings(text) {
      var MAX_LEN = 220;
      if (!text) return [];
      if (text.length <= MAX_LEN) return [text];

      var rawSentences = [];
      var reSent = /[.!?]+(?:\s+|$)/g;
      var lastSentIdx = 0;
      var mSent;
      while ((mSent = reSent.exec(text)) !== null) {
        var endSentIdx = mSent.index + mSent[0].length;
        var pieceSent = text.slice(lastSentIdx, endSentIdx).trim();
        if (pieceSent) rawSentences.push(pieceSent);
        lastSentIdx = endSentIdx;
      }
      if (lastSentIdx < text.length) {
        var tailSent = text.slice(lastSentIdx).trim();
        if (tailSent) rawSentences.push(tailSent);
      }
      if (!rawSentences.length) rawSentences = [text];

      var pieces = [];
      for (var i = 0; i < rawSentences.length; i++) {
        var sent = rawSentences[i].trim();
        if (!sent) continue;
        if (sent.length <= MAX_LEN) {
          pieces.push(sent);
        } else {
          var rawParts = sent.split(/([,;:])\s+/);
          var clauses = [];
          for (var c = 0; c < rawParts.length; c += 2) {
            var part = (rawParts[c] || "") + (rawParts[c + 1] || "");
            if (part.trim()) clauses.push(part.trim());
          }
          if (!clauses.length) clauses = [sent];
          var cBuf = "";
          for (var j = 0; j < clauses.length; j++) {
            var cl = clauses[j].trim();
            if (!cl) continue;
            if (cBuf && (cBuf.length + 1 + cl.length) > MAX_LEN) {
              pieces.push(cBuf);
              cBuf = cl;
            } else {
              cBuf = cBuf ? (cBuf + " " + cl) : cl;
            }
          }
          if (cBuf) pieces.push(cBuf);
        }
      }

      var packed = [];
      var buf = "";
      for (var k = 0; k < pieces.length; k++) {
        var p = pieces[k];
        if (buf && (buf.length + 1 + p.length) > MAX_LEN) {
          packed.push(buf);
          buf = p;
        } else {
          buf = buf ? (buf + " " + p) : p;
        }
      }
      if (buf) packed.push(buf);
      return packed;
    }

    function splitIntoChunks(text, pauseMs, el, kind) {
      var packed = splitTextToStrings(text);
      var out = [];
      for (var m = 0; m < packed.length; m++) {
        out.push({
          text: packed[m],
          pauseMs: (m === packed.length - 1) ? pauseMs : 120,
          el: el,
          kind: kind || "text",
          partIdx: m,
          partCount: packed.length
        });
      }
      return out;
    }

    function matchesSel(el, sel) {
      if (!el || el.nodeType !== 1) return false;
      var fn = el.matches || el.msMatchesSelector || el.webkitMatchesSelector;
      if (!fn) return false;
      try { return fn.call(el, sel); } catch (e) { return false; }
    }

    function isNodeVisible(el) {
      if (!el || el.nodeType !== 1) return false;
      if (el.hidden || el.getAttribute("hidden") !== null) return false;
      if (el.classList && (el.classList.contains("tts-only") || el.classList.contains("tts-story-summary"))) {
        if (el.closest && el.closest("[hidden], details:not([open])")) return false;
        return true;
      }
      if (el.getAttribute("aria-hidden") === "true") return false;
      if (window.getComputedStyle) {
        var cs = window.getComputedStyle(el);
        if (cs && (cs.display === "none" || cs.visibility === "hidden")) return false;
      }
      return true;
    }

    function extractCleanElementText(el) {
      var clone = el.cloneNode(true);
      var rm = clone.querySelectorAll(INLINE_SKIP_SELECTOR);
      for (var i = 0; i < rm.length; i++) {
        if (rm[i].parentNode) rm[i].parentNode.removeChild(rm[i]);
      }
      var parts = [];
      (function collectText(n) {
        if (!n) return;
        if (n.nodeType === 3) {
          var v = (n.nodeValue || "").replace(/\s+/g, " ");
          if (v.trim()) parts.push(v.trim());
          return;
        }
        if (n.nodeType === 1) {
          for (var c = 0; c < n.childNodes.length; c++) collectText(n.childNodes[c]);
        }
      })(clone);
      return parts.join(" ").replace(/\s+([,.;:!?\)])/g, "$1").replace(/\(\s+/g, "(").replace(/\s+/g, " ").trim();
    }

    function extractExampleCardText(card) {
      var titleEl = card.querySelector(".babel-ex-title, h3, h4, strong");
      var descEl = card.querySelector(".babel-ex-short, p");
      var detailEl = card.querySelector(".babel-ex-detail p");
      var t = titleEl ? extractCleanElementText(titleEl) : "";
      var d = descEl ? extractCleanElementText(descEl) : "";
      var det = detailEl ? extractCleanElementText(detailEl) : "";
      var combined = "";
      if (t && d) {
        combined = t.replace(/[:.\s]+$/, "") + ": " + d;
      } else {
        combined = t || d || extractCleanElementText(card);
      }
      if (det) {
        combined = combined.replace(/[.\s]+$/, "") + ". " + det;
      }
      return combined;
    }

    function extractGenericCardText(card) {
      var titleEl = card.querySelector("h2, h3, h4, strong");
      var ps = card.querySelectorAll("p");
      if (!titleEl || ps.length !== 1) return "";
      var t = extractCleanElementText(titleEl);
      var d = extractCleanElementText(ps[0]);
      if (!t || !d) return "";
      return t.replace(/[:.\s]+$/, "") + ": " + d;
    }

    function extractLiveRawForSegment(seg) {
      if (!seg) return "";
      var src = seg.sourceEl || seg.el;
      if (!src || !document.body.contains(src)) return seg.text || "";
      if (seg.kind === "tts-only") {
        return (src.textContent || "").replace(/\s+/g, " ").trim();
      }
      if (seg.kind === "example-card") {
        return extractExampleCardText(src);
      }
      if (seg.kind === "generic-card") {
        return extractGenericCardText(src) || extractCleanElementText(src);
      }
      return extractCleanElementText(src);
    }

    function clearClickableMarkers() {
      var prev = document.querySelectorAll(".tts-clickable[data-tts-idx]");
      for (var i = 0; i < prev.length; i++) {
        prev[i].classList.remove("tts-clickable");
        prev[i].removeAttribute("data-tts-idx");
      }
    }

    function applyClickableMarkers() {
      clearClickableMarkers();
      for (var i = 0; i < queue.length; i++) {
        var el = queue[i].el;
        if (el && el.nodeType === 1 && !el.hasAttribute("data-tts-idx")) {
          if (el.closest && el.closest("a[href]")) continue;
          el.classList.add("tts-clickable");
          el.setAttribute("data-tts-idx", String(i));
        }
      }
    }

    function buildStoryQueue() {
      var mainEl = document.querySelector("main") || document.body;
      var segments = [];
      var visited = [];
      detectPageSpokenLang(true);

      // Pre-detect page language from main visible text so short headings stay locked to live translated language
      var sampleText = (mainEl.innerText || mainEl.textContent || "").slice(0, 1400);
      var pageLangInfo = detectSpokenLang(sampleText);
      var langBase = pageLangInfo.base;

      function pushText(raw, pauseMs, el, kind, sourceEl) {
        var norm = normalizeForSpeech(raw, langBase);
        if (!norm) return;
        var split = splitIntoChunks(norm, pauseMs, el, kind);
        for (var i = 0; i < split.length; i++) {
          split[i].sourceEl = sourceEl || el;
          segments.push(split[i]);
        }
      }

      function markVisited(el) { visited.push(el); }
      function isVisited(el) { return visited.indexOf(el) !== -1; }

      function handleExampleCard(card) {
        pushText(extractExampleCardText(card), 360, card, "example-card", card);
        markVisited(card);
      }

      function handleGenericCard(card) {
        if (card.querySelector("table, form, details, section, article")) return false;
        var combined = extractGenericCardText(card);
        if (!combined) return false;
        pushText(combined, 360, card, "generic-card", card);
        markVisited(card);
        return true;
      }

      function walk(node) {
        if (!node || node.nodeType !== 1) return;
        if (isVisited(node)) return;

        var isTtsOnly = node.classList && (node.classList.contains("tts-only") || node.classList.contains("tts-story-summary"));
        if (isTtsOnly) {
          if (!isNodeVisible(node)) return;
          var ttsText = (node.textContent || "").replace(/\s+/g, " ").trim();
          var pause = (node.classList.contains("tts-story-summary") || ttsText.length > 70) ? 360 : 140;
          pushText(ttsText, pause, null, "tts-only", node);
          markVisited(node);
          return;
        }

        if (!isNodeVisible(node)) return;

        if (node.tagName && node.tagName.toLowerCase() === "aside" && node.classList && node.classList.contains("method-note")) {
          pushText(extractCleanElementText(node), 360, node, "text", node);
          markVisited(node);
          return;
        }

        if (node.classList && node.classList.contains("babel-t8-action-item")) {
          var tEl = node.querySelector(".babel-t8-action-title");
          var sEl = node.querySelector(".babel-t8-action-short");
          var dEl = node.open ? node.querySelector(".babel-t8-action-detail p") : null;
          var tTxt = tEl ? extractCleanElementText(tEl) : "";
          var sTxt = sEl ? extractCleanElementText(sEl) : "";
          var dTxt = dEl ? extractCleanElementText(dEl) : "";
          if (tTxt) {
            pushText(tTxt, 260, node, "text", tEl || node);
          }
          var expTxt = sTxt;
          if (dTxt) expTxt = expTxt ? (expTxt.replace(/[.\s]+$/, "") + ". " + dTxt) : dTxt;
          if (expTxt) {
            pushText(expTxt, 700, node, "text", sEl || dEl || node);
          } else if (tTxt && segments.length) {
            segments[segments.length - 1].pauseMs = 700;
          }
          markVisited(node);
          return;
        }

        if (matchesSel(node, EXAMPLE_CARD_SELECTOR)) {
          handleExampleCard(node);
          return;
        }

        if (matchesSel(node, SKIP_SELECTOR)) {
          var tagSkip = (node.tagName || "").toLowerCase();
          if (tagSkip !== "script" && tagSkip !== "style" && tagSkip !== "noscript" && tagSkip !== "svg" && !matchesSel(node, "[hidden], details:not([open])")) {
            var summaries = node.querySelectorAll(".tts-story-summary");
            for (var s = 0; s < summaries.length; s++) {
              if (!isVisited(summaries[s]) && isNodeVisible(summaries[s])) {
                pushText((summaries[s].textContent || "").replace(/\s+/g, " ").trim(), 220, null, "tts-only", summaries[s]);
                markVisited(summaries[s]);
              }
            }
          }
          return;
        }

        if (matchesSel(node, GENERIC_CARD_SELECTOR)) {
          if (handleGenericCard(node)) return;
        }

        if (node.classList && node.classList.contains("babel-paradox-toll")) {
          pushText(extractCleanElementText(node), 360, node, "text", node);
          markVisited(node);
          return;
        }

        var tag = (node.tagName || "").toLowerCase();
        if (tag === "h1" || tag === "h2" || tag === "h3" || tag === "h4" || tag === "h5") {
          pushText(extractCleanElementText(node), 520, node, "text", node);
          markVisited(node);
          return;
        }
        if (tag === "p" || tag === "blockquote" || tag === "figcaption") {
          var txt = extractCleanElementText(node);
          pushText(txt, 360, node, "text", node);
          markVisited(node);
          return;
        }
        if (tag === "li") {
          if (node.querySelector("p, ul, ol, h3, h4")) {
            var liKids = node.children;
            for (var k = 0; k < liKids.length; k++) walk(liKids[k]);
          } else {
            var liTxt = extractCleanElementText(node);
            pushText(liTxt, 360, node, "text", node);
            markVisited(node);
          }
          return;
        }

        var children = node.children;
        for (var i = 0; i < children.length; i++) {
          walk(children[i]);
        }
      }

      var startRoot = mainEl;
      var babelPanel = document.getElementById("babel-tabpanel");
      var tab0 = document.getElementById("babel-tab-0");
      if (babelPanel && tab0 && tab0.getAttribute("aria-selected") !== "true") {
        startRoot = babelPanel;
      }
      walk(startRoot);
      return segments;
    }

    function clearHighlight() {
      if (activeHighlightEl && activeHighlightEl.classList) {
        activeHighlightEl.classList.remove("tts-active-segment");
      }
      activeHighlightEl = null;
    }

    function applyHighlight(el) {
      clearHighlight();
      if (!el || !el.classList || !document.body.contains(el)) return;
      el.classList.add("tts-active-segment");
      activeHighlightEl = el;

      var isQuiet = document.documentElement.getAttribute("data-quiet") === "true";
      var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!isQuiet && !reducedMotion && typeof el.scrollIntoView === "function") {
        try {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        } catch (e) {
          el.scrollIntoView(false);
        }
      }
    }

    function clearPauseTimer() {
      if (pauseTimer !== null) {
        window.clearTimeout(pauseTimer);
        pauseTimer = null;
      }
    }

    function syncClickModeClass() {
      document.documentElement.classList.toggle("tts-click-mode", !!(isActive && clickToRead));
    }

    function ensureBar() {
      if (bar) return;
      bar = document.createElement("div");
      bar.id = "siteAudioBar";
      bar.className = "site-audio-bar notranslate";
      bar.setAttribute("translate", "no");
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", "Audio reader controls");
      bar.hidden = true;

      prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "site-audio-ctrl";
      prevBtn.textContent = "\u23EE";
      prevBtn.setAttribute("aria-label", "Previous segment");
      prevBtn.addEventListener("click", function () { jumpSegment(-1); });

      playBtn = document.createElement("button");
      playBtn.type = "button";
      playBtn.className = "site-audio-ctrl";
      playBtn.textContent = "\u23F8";
      playBtn.setAttribute("aria-label", "Pause");
      playBtn.addEventListener("click", togglePause);

      nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "site-audio-ctrl";
      nextBtn.textContent = "\u23ED";
      nextBtn.setAttribute("aria-label", "Next segment");
      nextBtn.addEventListener("click", function () { jumpSegment(1); });

      var stopBtn = document.createElement("button");
      stopBtn.type = "button";
      stopBtn.className = "site-audio-ctrl";
      stopBtn.textContent = "\u23F9";
      stopBtn.setAttribute("aria-label", "Stop reading");
      stopBtn.addEventListener("click", stopReading);

      clickReadBtn = document.createElement("button");
      clickReadBtn.type = "button";
      clickReadBtn.className = "site-audio-ctrl site-audio-clickmode is-on";
      clickReadBtn.textContent = "\uD83D\uDC46";
      clickReadBtn.setAttribute("aria-pressed", "true");
      clickReadBtn.setAttribute("title", "Click-to-Read: click any paragraph to read from there");
      clickReadBtn.setAttribute("aria-label", "Toggle Click-to-Read");
      clickReadBtn.addEventListener("click", function () {
        clickToRead = !clickToRead;
        syncClickModeClass();
        updateUi();
      });

      rateBtn = document.createElement("button");
      rateBtn.type = "button";
      rateBtn.className = "site-audio-ctrl site-audio-rate";
      rateBtn.textContent = currentRate + "x";
      rateBtn.setAttribute("aria-label", "Reading speed");
      rateBtn.addEventListener("click", cycleRate);

      progEl = document.createElement("span");
      progEl.className = "site-audio-progress";
      progEl.textContent = "0 / 0";

      var closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "site-audio-ctrl";
      closeBtn.textContent = "\u2715";
      closeBtn.setAttribute("aria-label", "Close audio bar");
      closeBtn.addEventListener("click", stopReading);

      bar.appendChild(prevBtn);
      bar.appendChild(playBtn);
      bar.appendChild(nextBtn);
      bar.appendChild(stopBtn);
      bar.appendChild(clickReadBtn);
      bar.appendChild(rateBtn);
      bar.appendChild(progEl);
      bar.appendChild(closeBtn);
      document.body.appendChild(bar);
    }

    function updateUi() {
      var isNlUi = detectPageSpokenLang(false).base === "nl";
      // Never overwrite visible text inside #siteAudioBtn so Chrome Translate stays intact
      btn.setAttribute("aria-pressed", (isActive && !isPaused) ? "true" : "false");
      btn.classList.toggle("is-active", !!isActive);
      btn.classList.toggle("is-paused", !!(isActive && isPaused));
      if (bar) bar.hidden = !isActive;
      document.documentElement.classList.toggle("audio-bar-open", !!isActive);
      syncClickModeClass();
      if (progEl && queue.length) {
        progEl.textContent = Math.min(idx + 1, queue.length) + " / " + queue.length;
      }
      if (prevBtn) prevBtn.disabled = idx <= 0;
      if (nextBtn) nextBtn.disabled = idx >= queue.length - 1;
      if (playBtn) {
        playBtn.textContent = isPaused ? "\u25B6" : "\u23F8";
        playBtn.setAttribute("aria-label", isPaused ? (isNlUi ? "Hervatten" : "Resume") : (isNlUi ? "Pauzeren" : "Pause"));
      }
      if (clickReadBtn) {
        clickReadBtn.setAttribute("aria-pressed", clickToRead ? "true" : "false");
        clickReadBtn.classList.toggle("is-on", !!clickToRead);
      }
      if (rateBtn) rateBtn.textContent = currentRate + "x";
    }

    function resolveLiveSpokenSegment(seg) {
      var liveRaw = extractLiveRawForSegment(seg);
      var langInfo = detectSpokenLang(liveRaw);
      var norm = normalizeForSpeech(liveRaw, langInfo.base);
      if (!norm) {
        return { text: seg.text || "", langInfo: langInfo };
      }
      if (seg.partCount && seg.partCount > 1) {
        var chunks = splitTextToStrings(norm);
        if (chunks.length) {
          var chosen = chunks[Math.min(seg.partIdx || 0, chunks.length - 1)];
          return { text: chosen, langInfo: langInfo };
        }
      }
      return { text: norm, langInfo: langInfo };
    }

    function speakCurrent() {
      clearPauseTimer();
      if (!isActive || idx >= queue.length) {
        stopReading();
        return;
      }
      var seg = queue[idx];
      var myToken = ++speakToken;
      var resolved = resolveLiveSpokenSegment(seg);
      updateUi();
      applyHighlight(seg.el);

      if (!resolved.text) {
        idx += 1;
        speakCurrent();
        return;
      }

      var utt = new window.SpeechSynthesisUtterance(resolved.text);
      utt.lang = resolved.langInfo.bcp47;
      utt.rate = currentRate;
      var v = pickVoice(resolved.langInfo);
      if (v) utt.voice = v;

      utt.onend = function () {
        if (myToken !== speakToken || !isActive || isPaused) return;
        var waitMs = Math.max(80, Math.round((seg.pauseMs || 180) / currentRate));
        pauseTimer = window.setTimeout(function () {
          if (myToken !== speakToken || !isActive || isPaused) return;
          idx += 1;
          speakCurrent();
        }, waitMs);
      };

      utt.onerror = function () {
        if (myToken !== speakToken || !isActive || isPaused) return;
        idx += 1;
        speakCurrent();
      };

      synth.speak(utt);
    }

    function startReading(startIdx) {
      window.dispatchEvent(new CustomEvent("site:stopLocalAudio"));
      speakToken += 1;
      clearPauseTimer();
      clearHighlight();
      synth.cancel();
      queue = buildStoryQueue();
      if (!queue.length) return;
      idx = (typeof startIdx === "number" && startIdx >= 0 && startIdx < queue.length) ? startIdx : 0;
      isActive = true;
      isPaused = false;
      applyClickableMarkers();
      ensureBar();
      updateUi();
      speakCurrent();
    }

    function jumpToSegment(targetIdx) {
      if (!isActive || !queue.length) return;
      var target = Math.max(0, Math.min(queue.length - 1, targetIdx));
      speakToken += 1;
      clearPauseTimer();
      synth.cancel();
      idx = target;
      isPaused = false;
      speakCurrent();
    }

    function jumpSegment(delta) {
      if (!isActive || !queue.length) return;
      var target = Math.max(0, Math.min(queue.length - 1, idx + delta));
      speakToken += 1;
      clearPauseTimer();
      synth.cancel();
      idx = target;
      if (isPaused) {
        applyHighlight(queue[idx].el);
        updateUi();
      } else {
        speakCurrent();
      }
    }

    // Reliable segment-based pause/resume (never calls broken speechSynthesis.pause()/resume())
    function togglePause() {
      if (!isActive) return;
      if (isPaused) {
        isPaused = false;
        updateUi();
        speakCurrent();
      } else {
        isPaused = true;
        speakToken += 1;
        clearPauseTimer();
        synth.cancel();
        updateUi();
      }
    }

    function cycleRate() {
      var pos = rates.indexOf(currentRate);
      currentRate = rates[(pos + 1) % rates.length];
      try { localStorage.setItem(RATE_KEY, String(currentRate)); } catch (e) {}
      if (isActive && !isPaused) {
        speakToken += 1;
        clearPauseTimer();
        synth.cancel();
        speakCurrent();
      } else {
        updateUi();
      }
    }

    function stopReading() {
      speakToken += 1;
      clearPauseTimer();
      clearHighlight();
      clearClickableMarkers();
      isActive = false;
      isPaused = false;
      synth.cancel();
      updateUi();
    }

    if (synth.onvoiceschanged !== undefined) {
      synth.onvoiceschanged = function () {};
    }

    btn.addEventListener("click", function () {
      if (!isActive) startReading(0);
      else togglePause();
    });

    var UNIFORM_CTR_SELECTOR = "p, li, h1, h2, h3, h4, h5, blockquote, aside.method-note, .babel-pillar-col, .babel-t5-pillar-card, .babel-ex-card, .babel-t8-action-item, .prop-card, .prop-road-card, .choice-card";

    function buildContainerQueue(containerEl) {
      var segs = [];
      if (!containerEl) return segs;
      var langBase = detectPageSpokenLang(false).base;
      var blocks = containerEl.querySelectorAll("h1, h2, h3, h4, h5, p, li, blockquote, aside.method-note");
      for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i];
        if (!isNodeVisible(b)) continue;
        if (b.closest("summary, .details-close-wrap, .babel-modal-head, .site-fn-pop-head, button, [data-tts-skip='true']")) continue;
        var bTag = (b.tagName || "").toLowerCase();
        if (bTag === "li" && b.querySelector("p, h3, h4, h5")) continue;
        var raw = extractCleanElementText(b);
        var norm = normalizeForSpeech(raw, langBase);
        if (!norm) continue;
        var pMs = (bTag === "h1" || bTag === "h2" || bTag === "h3" || bTag === "h4" || bTag === "h5") ? 520 : 360;
        var chunks = splitIntoChunks(norm, pMs, b, "text");
        for (var c = 0; c < chunks.length; c++) {
          chunks[c].sourceEl = b;
          segs.push(chunks[c]);
        }
      }
      return segs;
    }

    function playContainerFromElement(containerEl, clickedEl) {
      var cQueue = buildContainerQueue(containerEl);
      if (!cQueue.length) return false;
      var startPos = 0;
      for (var i = 0; i < cQueue.length; i++) {
        var segEl = cQueue[i].el;
        if (segEl === clickedEl || (clickedEl && clickedEl.contains && clickedEl.contains(segEl)) || (segEl && segEl.contains && segEl.contains(clickedEl))) {
          startPos = i;
          break;
        }
      }
      cancelTranslationSettle();
      window.siteStopPopupAudio();
      speakToken += 1;
      clearPauseTimer();
      synth.cancel();
      queue = cQueue;
      idx = startPos;
      isActive = true;
      isPaused = false;
      applyClickableMarkers();
      ensureBar();
      updateUi();
      speakCurrent();
      return true;
    }

    // Centrale uniforme Click-to-Read handler (main, kolommen, kaarten, open <details> & popups)
    document.addEventListener("click", function (ev) {
      if (!isActive || !clickToRead) return;
      var t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest("#siteAudioBar, header.site-topbar, .details-close-wrap, .babel-modal-head, .site-fn-pop-head")) return;
      if (t.closest("button, summary, input, select, textarea")) return;
      // Negeer echte hyperlinks tenzij een niet-link leesblok wordt gekozen
      var linkAncestor = t.closest("a[href]");
      if (linkAncestor) return;

      var openPopup = t.closest("#babelPopupModal:not([hidden]), #siteFootnotePopover:not([hidden]), #siteMediaModal:not([hidden])");
      if (openPopup) {
        var popBlock = t.closest("p, li, h1, h2, h3, h4, h5, blockquote");
        if (popBlock && playContainerFromElement(openPopup, popBlock)) {
          ev.preventDefault();
          ev.stopPropagation();
        }
        return;
      }

      var mainEl = document.querySelector("main") || document.body;
      if (!mainEl.contains(t)) return;

      var openDetails = t.closest("details[open]");
      if (openDetails) {
        var detBlock = t.closest(UNIFORM_CTR_SELECTOR);
        if (detBlock && !detBlock.closest("summary") && playContainerFromElement(openDetails, detBlock)) {
          ev.preventDefault();
          ev.stopPropagation();
        }
        return;
      }

      var clickable = t.closest(".tts-clickable[data-tts-idx]");
      if (clickable) {
        var targetIdx = parseInt(clickable.getAttribute("data-tts-idx"), 10);
        if (!isNaN(targetIdx)) {
          ev.preventDefault();
          jumpToSegment(targetIdx);
          return;
        }
      }

      var anyBlock = t.closest(UNIFORM_CTR_SELECTOR);
      if (anyBlock && mainEl.contains(anyBlock)) {
        queue = buildStoryQueue();
        applyClickableMarkers();
        for (var q = 0; q < queue.length; q++) {
          var qEl = queue[q].el;
          if (qEl === anyBlock || (qEl && anyBlock.contains(qEl)) || (qEl && qEl.contains(anyBlock))) {
            ev.preventDefault();
            jumpToSegment(q);
            return;
          }
        }
      }
    });

    window.addEventListener("site:stopGlobalAudio", function () {
      cancelTranslationSettle();
      if (isActive) stopReading();
    });

    window.addEventListener("site:storyChanged", function () {
      if (!isActive) return;
      var wasPlaying = !isPaused;
      var prevLocked = lockedPageLang;
      cancelTranslationSettle();
      speakToken += 1;
      clearPauseTimer();
      clearHighlight();
      synth.cancel();
      if (!wasPlaying) {
        stopReading();
        return;
      }
      var container = document.getElementById("babel-tabpanel") || document.querySelector("main") || document.body;
      waitForTranslationSettle(container, prevLocked, function () {
        if (prevLocked && prevLocked.base && prevLocked.base !== "en" && isPageTranslated(prevLocked)) {
          lockedPageLang = prevLocked;
        }
        startReading(0);
      });
    });

    window.sitePauseGlobalAudio = function () {
      if (isActive && !isPaused) {
        togglePause();
      }
    };

    window.siteStopPopupAudio = function () {
      popupSpeakToken += 1;
      if (activePopupBtn) {
        activePopupBtn.classList.remove("is-playing");
        activePopupBtn.setAttribute("aria-pressed", "false");
        activePopupBtn = null;
      }
      if (!isActive || isPaused) synth.cancel();
    };

    window.siteSpeakPopup = function (rawText, triggerBtn) {
      if (activePopupBtn && activePopupBtn === triggerBtn && triggerBtn.classList.contains("is-playing")) {
        window.siteStopPopupAudio();
        return;
      }
      if (isActive && !isPaused) {
        togglePause();
      }
      window.siteStopPopupAudio();
      var langInfo = detectPageSpokenLang(false);
      var norm = normalizeForSpeech(rawText, langInfo.base);
      if (!norm) return;
      var parts = splitTextToStrings(norm);
      if (!parts.length) return;
      var myPopToken = ++popupSpeakToken;
      activePopupBtn = triggerBtn || null;
      if (activePopupBtn) {
        activePopupBtn.classList.add("is-playing");
        activePopupBtn.setAttribute("aria-pressed", "true");
      }
      synth.cancel();
      var pi = 0;
      function nextPop() {
        if (myPopToken !== popupSpeakToken || pi >= parts.length) {
          if (myPopToken === popupSpeakToken) window.siteStopPopupAudio();
          return;
        }
        var u = new window.SpeechSynthesisUtterance(parts[pi]);
        u.lang = langInfo.bcp47;
        u.rate = currentRate;
        var pv = pickVoice(langInfo);
        if (pv) u.voice = pv;
        u.onend = function () { if (myPopToken !== popupSpeakToken) return; pi += 1; nextPop(); };
        u.onerror = function () { if (myPopToken !== popupSpeakToken) return; pi += 1; nextPop(); };
        synth.speak(u);
      }
      nextPop();
    };

    window.addEventListener("beforeunload", function () {
      speakToken += 1;
      clearPauseTimer();
      synth.cancel();
    });
  }
  /* === END V23 WEB SPEECH AUDIO READER === */

  /* === V23 SITEWIDE FOOTNOTE POPOVER ENGINE === */
  function setupSiteFootnotePopups() {
    var popover = null;
    var popNumEl = null;
    var popTitleEl = null;
    var popBodyEl = null;
    var popCloseBtn = null;
    var activeTrigger = null;
    var footnoteMap = {};

    function indexFootnotes() {
      footnoteMap = {};
      var items = document.querySelectorAll(".babel-footnotes li");
      for (var i = 0; i < items.length; i++) {
        var li = items[i];
        var numEl = li.querySelector(".babel-fn-num");
        if (!numEl) continue;
        var m = (numEl.textContent || "").match(/\d+/);
        if (!m) continue;
        var ref = m[0];
        var clone = li.cloneNode(true);
        var rm = clone.querySelector(".babel-fn-num");
        if (rm && rm.parentNode) rm.parentNode.removeChild(rm);
        footnoteMap[ref] = {
          ref: ref,
          html: clone.innerHTML.trim(),
          text: (clone.textContent || "").replace(/\s+/g, " ").trim()
        };
      }
    }

    function ensurePopover() {
      if (popover) return;
      popover = document.createElement("div");
      popover.id = "siteFootnotePopover";
      popover.className = "site-fn-popover";
      popover.setAttribute("role", "dialog");
      popover.setAttribute("aria-modal", "false");
      popover.setAttribute("data-tts-skip", "true");
      popover.hidden = true;

      var head = document.createElement("div");
      head.className = "site-fn-pop-head";

      var titleWrap = document.createElement("div");
      titleWrap.className = "site-fn-pop-titlewrap";

      popNumEl = document.createElement("span");
      popNumEl.className = "site-fn-pop-num";

      popTitleEl = document.createElement("span");
      popTitleEl.className = "site-fn-pop-label";

      titleWrap.appendChild(popNumEl);
      titleWrap.appendChild(popTitleEl);

      popCloseBtn = document.createElement("button");
      popCloseBtn.type = "button";
      popCloseBtn.className = "site-fn-pop-close";
      popCloseBtn.textContent = "\u00D7";
      popCloseBtn.setAttribute("aria-label", "Close footnote");
      popCloseBtn.addEventListener("click", function () { closePopover(true); });

      var popActions = document.createElement("div");
      popActions.className = "site-fn-pop-actions";
      var popListenBtn = document.createElement("button");
      popListenBtn.type = "button";
      popListenBtn.className = "popup-listen-btn";
      popListenBtn.setAttribute("aria-pressed", "false");
      var isNlInit = (document.documentElement.lang || "").toLowerCase().indexOf("nl") === 0;
      popListenBtn.innerHTML = '<span aria-hidden="true">\uD83D\uDD0A</span> <span class="audio-btn-label">' + (isNlInit ? "Luister" : "Listen") + '</span>';
      popListenBtn.addEventListener("click", function () {
        if (typeof window.siteSpeakPopup === "function" && popBodyEl) {
          window.siteSpeakPopup((popBodyEl.innerText || popBodyEl.textContent || "").trim(), popListenBtn);
        }
      });
      popActions.appendChild(popListenBtn);
      popActions.appendChild(popCloseBtn);
      head.appendChild(titleWrap);
      head.appendChild(popActions);

      popBodyEl = document.createElement("div");
      popBodyEl.className = "site-fn-pop-body";

      popover.appendChild(head);
      popover.appendChild(popBodyEl);
      document.body.appendChild(popover);
    }

    function positionPopover(trigger) {
      if (!popover || !trigger) return;
      if (window.innerWidth <= 640) {
        popover.style.left = "";
        popover.style.top = "";
        return;
      }
      var tr = trigger.getBoundingClientRect();
      var pw = Math.min(420, window.innerWidth - 24);
      popover.style.width = pw + "px";
      var ph = popover.offsetHeight || 160;
      var left = Math.max(12, Math.min(tr.left - 16, window.innerWidth - pw - 12));
      var top = tr.bottom + 8;
      if (top + ph > window.innerHeight - 16) {
        top = Math.max(12, tr.top - ph - 8);
      }
      popover.style.left = Math.round(left) + "px";
      popover.style.top = Math.round(top) + "px";
    }

    function closePopover(restoreFocus) {
      if (typeof window.siteStopPopupAudio === "function") window.siteStopPopupAudio();
      if (popover) popover.hidden = true;
      if (activeTrigger) {
        activeTrigger.setAttribute("aria-expanded", "false");
        var prev = activeTrigger;
        activeTrigger = null;
        if (restoreFocus && typeof prev.focus === "function") {
          try { prev.focus(); } catch (e) {}
        }
      }
    }

    function openPopover(trigger, ref) {
      if (typeof window.sitePauseGlobalAudio === "function") window.sitePauseGlobalAudio();
      indexFootnotes();
      var entry = footnoteMap[String(ref)];
      if (!entry) return;
      ensurePopover();
      if (activeTrigger === trigger && !popover.hidden) {
        closePopover(false);
        return;
      }
      if (activeTrigger && activeTrigger !== trigger) {
        activeTrigger.setAttribute("aria-expanded", "false");
      }
      var isNl = (document.documentElement.lang || "").toLowerCase().indexOf("nl") === 0;
      popNumEl.textContent = "[" + entry.ref + "]";
      popTitleEl.textContent = isNl ? "Bronverwijzing" : "Reference";
      popBodyEl.innerHTML = entry.html;
      popover.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      activeTrigger = trigger;
      positionPopover(trigger);
    }

    document.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      var trig = t.closest(".fn-trigger[data-fn-ref]");
      if (trig) {
        ev.preventDefault();
        ev.stopPropagation();
        openPopover(trig, trig.getAttribute("data-fn-ref"));
        return;
      }
      if (popover && !popover.hidden && !t.closest("#siteFootnotePopover")) {
        closePopover(false);
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && popover && !popover.hidden) {
        ev.preventDefault();
        closePopover(true);
      }
    });

    window.addEventListener("resize", function () {
      if (popover && !popover.hidden && activeTrigger) {
        positionPopover(activeTrigger);
      }
    });

    window.addEventListener("site:storyChanged", function () {
      closePopover(false);
      indexFootnotes();
    });

    window.addEventListener("site:footnotesUpdated", function () {
      closePopover(false);
      indexFootnotes();
    });

    indexFootnotes();
  }
  /* === END V23 SITEWIDE FOOTNOTE POPOVER ENGINE === */

  /* === V23 ACCORDION BOTTOM CLOSE (UNIFORM CLICK-TO-READ HANDLED CENTRALLY) === */
  function setupDetailsAccordionAudio() {
    function enhanceOpenedDetails(det) {
      if (!det || det.tagName !== "DETAILS" || !det.open) return;
      var mainEl = document.querySelector("main");
      if (!mainEl || !mainEl.contains(det)) return;
      var summary = det.querySelector(":scope > summary");
      if (!summary) return;
      var isNl = (document.documentElement.lang || "").toLowerCase().indexOf("nl") === 0;

      // Add calm 'Close section −' button at the bottom of longer opened <details>
      var bodyLen = (det.innerText || "").length;
      if (bodyLen > 240 && !det.querySelector(":scope > .details-close-wrap")) {
        var cWrap = document.createElement("div");
        cWrap.className = "details-close-wrap";
        cWrap.setAttribute("data-tts-skip", "true");
        var cBtn = document.createElement("button");
        cBtn.type = "button";
        cBtn.className = "details-close-bottom-btn";
        cBtn.textContent = isNl ? "Sluit sectie \u2212" : "Close section \u2212";
        cBtn.addEventListener("click", function (ev) {
          ev.preventDefault();
          if (typeof window.siteStopPopupAudio === "function") window.siteStopPopupAudio();
          det.open = false;
          if (summary && typeof summary.scrollIntoView === "function") {
            summary.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        });
        cWrap.appendChild(cBtn);
        det.appendChild(cWrap);
      }
    }

    document.addEventListener("toggle", function (ev) {
      var det = ev.target;
      if (!det || det.tagName !== "DETAILS") return;
      if (det.open) {
        enhanceOpenedDetails(det);
      }
    }, true);
  }
  /* === END V23 ACCORDION BOTTOM CLOSE === */




  /* === V23 UNIVERSAL IMAGE ZOOM LIGHTBOX === */
  function setupSiteImgLightbox() {
    var mainEl = document.querySelector("main") || document.body;
    if (!mainEl) return;

    function isZoomableImg(img) {
      if (!img || img.tagName !== "IMG") return false;
      if (img.classList.contains("no-zoom") || img.classList.contains("babel-flag-img") || img.classList.contains("footer-eu-flag")) return false;
      if (img.closest(".babel-flag-wall, .babel-t8-flag-strip, .d0-vlag-tile, .d0-vlag-grid, .vlag-grid, a")) return false;
      var w = img.naturalWidth || img.getBoundingClientRect().width || parseInt(img.getAttribute("width") || "0", 10);
      var h = img.naturalHeight || img.getBoundingClientRect().height || parseInt(img.getAttribute("height") || "0", 10);
      if (w > 0 && w <= 48 && h > 0 && h <= 48) return false;
      return true;
    }

    function markZoomableImages() {
      var imgs = mainEl.querySelectorAll("img");
      for (var i = 0; i < imgs.length; i++) {
        var img = imgs[i];
        if (isZoomableImg(img)) {
          img.classList.add("site-zoomable-img");
          if (!img.hasAttribute("tabindex")) img.setAttribute("tabindex", "0");
          if (!img.hasAttribute("role")) img.setAttribute("role", "button");
        }
      }
    }

    var lb = null;
    var lbImg = null;
    var lbCap = null;
    var prevOverflow = "";
    var lastFocus = null;

    function closeLightbox() {
      if (!lb || lb.hidden) return;
      lb.hidden = true;
      if (lbImg) lbImg.src = "";
      document.body.style.overflow = prevOverflow;
      if (lastFocus && document.contains(lastFocus) && typeof lastFocus.focus === "function") {
        try { lastFocus.focus({ preventScroll: true }); } catch (e) { lastFocus.focus(); }
      }
      lastFocus = null;
    }

    function ensureLightbox() {
      if (lb) return lb;
      lb = document.createElement("div");
      lb.id = "siteImgLightbox";
      lb.className = "site-img-lightbox";
      lb.setAttribute("role", "dialog");
      lb.setAttribute("aria-modal", "true");
      lb.setAttribute("aria-label", "Enlarged image preview");
      lb.hidden = true;

      var closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "site-img-lightbox-close notranslate";
      closeBtn.setAttribute("translate", "no");
      closeBtn.setAttribute("aria-label", "Close image preview");
      closeBtn.textContent = "✕";
      closeBtn.addEventListener("click", closeLightbox);

      var stage = document.createElement("div");
      stage.className = "site-img-lightbox-stage";

      lbImg = document.createElement("img");
      lbImg.className = "site-img-lightbox-img";
      lbImg.alt = "";

      lbCap = document.createElement("p");
      lbCap.className = "site-img-lightbox-caption";

      stage.appendChild(lbImg);
      stage.appendChild(lbCap);
      lb.appendChild(closeBtn);
      lb.appendChild(stage);

      lb.addEventListener("click", function (ev) {
        if (ev.target === lb || ev.target === stage) closeLightbox();
      });
      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && lb && !lb.hidden) closeLightbox();
      });
      document.body.appendChild(lb);
      return lb;
    }

    function openLightbox(img) {
      if (typeof window.sitePauseGlobalAudio === "function") window.sitePauseGlobalAudio();
      ensureLightbox();
      lastFocus = img;
      prevOverflow = document.body.style.overflow || "";
      document.body.style.overflow = "hidden";
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || "";
      var fig = img.closest("figure");
      var figcap = fig ? fig.querySelector("figcaption") : null;
      var capText = (figcap && figcap.textContent ? figcap.textContent.trim() : "") || (img.alt || "").trim();
      lbCap.textContent = capText;
      lbCap.hidden = !capText;
      lb.hidden = false;
      var closeBtn = lb.querySelector(".site-img-lightbox-close");
      if (closeBtn) closeBtn.focus();
    }

    mainEl.addEventListener("click", function (ev) {
      var img = ev.target && ev.target.closest ? ev.target.closest("img") : null;
      if (img && isZoomableImg(img)) {
        ev.preventDefault();
        openLightbox(img);
      }
    });

    mainEl.addEventListener("keydown", function (ev) {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      var img = ev.target && ev.target.closest ? ev.target.closest("img") : null;
      if (img && isZoomableImg(img)) {
        ev.preventDefault();
        openLightbox(img);
      }
    });

    markZoomableImages();
    if (typeof window.MutationObserver === "function") {
      var obs = new window.MutationObserver(function () { markZoomableImages(); });
      obs.observe(mainEl, { childList: true, subtree: true });
    }
  }
  /* === END V23 UNIVERSAL IMAGE ZOOM LIGHTBOX === */

  
  /* === CITIZEN FIRST AID: 1-CLICK COPY TEMPLATE BUTTONS === */
  function setupCopyTemplateButtons() {
    document.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest(".copy-template-btn") : null;
      if (!btn) return;
      var targetId = btn.getAttribute("data-copy-target");
      var src = targetId ? document.getElementById(targetId) : null;
      if (!src) return;
      var text = (src.innerText || src.textContent || "").trim();
      if (!text) return;
      var origLabel = btn.dataset.origLabel || btn.textContent.trim();
      btn.dataset.origLabel = origLabel;
      var doneLabel = btn.getAttribute("data-copied-label") || "Copied";

      function showDone() {
        btn.classList.add("is-copied");
        btn.textContent = doneLabel;
        window.setTimeout(function () {
          btn.classList.remove("is-copied");
          btn.textContent = origLabel;
        }, 2000);
      }

      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(text).then(showDone).catch(function () {
          fallbackCopy(text, showDone);
        });
      } else {
        fallbackCopy(text, showDone);
      }
    });

    function fallbackCopy(text, cb) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      if (cb) cb();
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupSiteImgLightbox();
    setupSiteAudioReader();
    setupSiteFootnotePopups();
    setupDetailsAccordionAudio();
    setupGoogleTranslate();
    applyThemeAndPrefs();
    setupSettingsAndAudio();
    setupMobileMenu();
    setupNavDropdowns();
    setupCopyTemplateButtons();
    setupBackToTop();
    applyLanguageNodes();
    applyProfileFilter();
    syncSettingsButtons();
    renderEuMapPage();
  });

  function getRelPrefix() {
    return document.body.getAttribute("data-rel-prefix") || "";
  }

  function openSearchModal(initialQuery) {
    if (typeof window.sitePauseGlobalAudio === "function") window.sitePauseGlobalAudio();
    const modal = document.getElementById("globalSearchModal");
    const input = document.getElementById("globalSearchInput");
    if (!modal || !input) return;
    modal.hidden = false;
    if (typeof initialQuery === "string" && initialQuery) {
      input.value = initialQuery;
    }
    renderGlobalSearch(input.value);
    setTimeout(function () { input.focus(); }, 30);
  }

  function closeSearchModal() {
    const modal = document.getElementById("globalSearchModal");
    if (modal) modal.hidden = true;
  }

  function renderGlobalSearch(queryText) {
    const box = document.getElementById("globalSearchResults");
    if (!box) return;
    const q = (queryText || "").trim().toLowerCase();
    const prefix = getRelPrefix();
    const pool = (AUDIT_DATA.search_index || []);
    const hits = q
      ? pool.filter(function (item) {
          return (item.title + " " + item.cat + " " + item.desc).toLowerCase().indexOf(q) !== -1;
        }).slice(0, 30)
      : pool.slice(0, 12);

    const isEnDoc = (document.documentElement.lang || "").toLowerCase() === "en" || state.lang === "en";
    if (hits.length === 0) {
      box.innerHTML = isEnDoc
        ? '<p class="muted">No direct overview hits. <a href="' + prefix + 'nl/feitenregister.html?q=' + encodeURIComponent(q) + '&mode=all">Search all 1,200+ Dutch source records →</a></p>'
        : '<p class="muted">Geen directe treffers in het dossieroverzicht. <a href="' + prefix + 'nl/feitenregister.html?q=' + encodeURIComponent(q) + '&mode=all">Zoek door alle 1.200+ chronologische stukken →</a></p>';
      return;
    }
    box.innerHTML = hits.map(function (h) {
      return (
        '<a class="search-hit" href="' + prefix + escapeHtml(h.path) + '">' +
        '<div class="corr-meta">' + escapeHtml(h.cat) + '</div>' +
        '<strong>' + escapeHtml(h.title) + '</strong>' +
        '<div class="muted" style="font-size:0.85rem;">' + escapeHtml(h.desc) + '</div>' +
        '</a>'
      );
    }).join("") + (q ? '<a class="search-hit" href="' + prefix + 'nl/feitenregister.html?q=' + encodeURIComponent(q) + '&mode=all"><strong>' + (state.lang === "en" ? 'Search all 1,200+ records in the Field Register for "' + escapeHtml(q) + '" →' : 'Doorzoek alle 1.200+ stukken op "' + escapeHtml(q) + '" →') + '</strong></a>' : '');
  }

  function setupGlobalSearch() {
    const btn = document.getElementById("globalSearchBtn");
    const modal = document.getElementById("globalSearchModal");
    const closeBtn = document.getElementById("globalSearchClose");
    const input = document.getElementById("globalSearchInput");

    if (btn) btn.addEventListener("click", function () { openSearchModal(""); });
    if (closeBtn) closeBtn.addEventListener("click", closeSearchModal);
    if (modal) {
      modal.addEventListener("click", function (ev) {
        if (ev.target === modal) closeSearchModal();
      });
    }
    if (input) {
      input.addEventListener("input", function () { renderGlobalSearch(input.value); });
    }
    document.addEventListener("keydown", function (ev) {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
        ev.preventDefault();
        openSearchModal("");
      } else if (ev.key === "Escape" && modal && !modal.hidden) {
        closeSearchModal();
      }
    });
  }

  function renderNlOrganisatiesPage() {
    const root = document.getElementById("nlOrgsRoot");
    if (!root || !window.NL_AUDIT_DATA) return;

    const searchInput = document.getElementById("orgSearchInput");
    const jurSel = document.getElementById("orgJurSelect");
    const chSel = document.getElementById("orgChapterSelect");
    const countEl = document.getElementById("orgCountLabel");

    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get("q") || "";
    if (initialQ && searchInput) searchInput.value = initialQ;

    function draw() {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const jur = jurSel ? jurSel.value : "ALL";
      const ch = chSel ? chSel.value : "ALL";
      const p = state.profile || "all";

      let shownOrgs = 0;
      let totalOrgs = 0;
      const htmlParts = [];
      const seenPageAsym = [];

      window.NL_AUDIT_DATA.chapters.forEach(function (chap) {
        if (ch !== "ALL" && chap.num !== ch) return;
        const profList = (chap.profiles || "").split(/\s*,\s*/);
        const chapVisible = p === "all" || profList.indexOf(p) !== -1;

        const subParts = [];
        chap.subchapters.forEach(function (sub) {
          const orgHtmls = [];
          const sectorAsymNotes = [];
          sub.orgs.forEach(function (org) {
            totalOrgs += 1;
            if (!chapVisible) return;
            if (jur !== "ALL" && org.jurisdiction !== jur) return;
            const hay = (org.name + " " + org.subtitle + " " + org.role_strip + " " + org.paragraphs.join(" ")).toLowerCase();
            if (q && hay.indexOf(q) === -1 && org.id.toLowerCase().indexOf(q) === -1) return;

            shownOrgs += 1;
            const bodyBlocks = org.paragraphs.map(function (para) {
              if (para.indexOf("Wettelijke termijnasymmetrie (burger vs. instelling):") === 0) {
                if (seenPageAsym.indexOf(para) === -1) { seenPageAsym.push(para); sectorAsymNotes.push(para); }
                return "";
              }
              if (para.indexOf("__H4__:") === 0) {
                return "<h4>" + escapeHtml(para.slice(7)) + "</h4>";
              }
              return "<p>" + escapeHtml(para) + "</p>";
            }).join("");

            const openAttr = q ? " open" : "";
            orgHtmls.push(
              '<details class="org-details" id="org-' + escapeHtml(org.id) + '"' + openAttr + '>' +
              '<summary class="org-summary">' +
              '<span>' + escapeHtml(org.name) + ' <span class="muted">,  ' + escapeHtml(org.subtitle) + '</span></span>' +
              '<span class="meta-chip">' + escapeHtml(org.jurisdiction) + '</span>' +
              '</summary>' +
              '<div class="org-body">' +
              (org.role_strip ? '<div class="role-strip-box">' + escapeHtml(org.role_strip) + '</div>' : '') +
              bodyBlocks +
              '<p style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:0.8rem;">' +
              '<a class="secondary-cta" aria-label="Bekijk feiten voor ' + escapeHtml(org.name) + '" href="feitenregister.html?org=' + encodeURIComponent(org.filter_key) + '&mode=all">Bekijk feiten: ' + escapeHtml(org.name) + ' →</a>' +
              '<a class="example-crosslink" style="margin-top:0;" href="' + escapeHtml(org.solution_href) + '">' + escapeHtml(org.solution_label) + '</a>' +
              '</p>' +
              '</div>' +
              '</details>'
            );
          });
          if (orgHtmls.length > 0) {
            const asymHtml = sectorAsymNotes.length ? ('<div class="sector-asymmetry-box">' + sectorAsymNotes.map(function (n) { return '<p style="margin:0.2rem 0;">' + escapeHtml(n) + '</p>'; }).join('') + '</div>') : '';
            subParts.push('<h3 style="margin:1rem 0 0.55rem;">' + escapeHtml(sub.title) + '</h3>' + asymHtml + orgHtmls.join(""));
          }
        });

        if (subParts.length > 0) {
          htmlParts.push(
            '<section class="audit-section">' +
            '<div class="section-head"><div>' +
            '<span class="eyebrow">Hoofdstuk ' + escapeHtml(chap.num) + '</span>' +
            '<h2>' + escapeHtml(chap.title) + '</h2>' +
            '</div>' +
            '<a class="example-crosslink" style="margin-top:0;" href="' + escapeHtml(chap.solution_href) + '">' + escapeHtml(chap.solution_label) + '</a>' +
            '</div>' +
            subParts.join("") +
            '</section>'
          );
        }
      });

      if (countEl) countEl.textContent = shownOrgs + " / " + totalOrgs + " instanties";
      root.innerHTML = htmlParts.length ? htmlParts.join("") : '<section class="audit-section"><p class="muted">Geen organisaties binnen de huidige zoekfilter of weergave. Kies "Volledig overzicht" of wis uw zoekterm.</p></section>';
    }

    function applyOrgHash() {
      var raw = (window.location.hash || "").replace(/^#/, "").replace(/^org=/i, "").trim().toLowerCase();
      if (!raw) return;
      var norm = raw.replace(/^org-/, "");
      var target = document.getElementById("org-" + norm) || document.getElementById(raw);
      if (!target && window.NL_AUDIT_DATA && window.NL_AUDIT_DATA.chapters) {
        var foundOrg = null;
        window.NL_AUDIT_DATA.chapters.forEach(function (chap) {
          chap.subchapters.forEach(function (sub) {
            sub.orgs.forEach(function (o) {
              if (!foundOrg && (String(o.id || "").toLowerCase() === norm || String(o.filter_key || "").toLowerCase() === norm)) {
                foundOrg = o;
              }
            });
          });
        });
        if (foundOrg) {
          if (chSel) chSel.value = "ALL";
          if (jurSel) jurSel.value = "ALL";
          if (searchInput) searchInput.value = "";
          draw();
          target = document.getElementById("org-" + foundOrg.id);
        }
      }
      if (target) {
        if (target.tagName && target.tagName.toLowerCase() === "details") target.open = true;
        try { target.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) { target.scrollIntoView(true); }
      }
    }

    if (searchInput) searchInput.addEventListener("input", draw);
    if (jurSel) jurSel.addEventListener("change", draw);
    if (chSel) chSel.addEventListener("change", draw);
    document.querySelectorAll("[data-set-profile], [data-reset-prefs]").forEach(function (b) {
      b.addEventListener("click", function () { setTimeout(draw, 10); });
    });
    window.addEventListener("hashchange", applyOrgHash);
    draw();
    applyOrgHash();
  }

  function renderNlFeitenregisterPage() {
    const root = document.getElementById("feitenListRoot");
    if (!root || !window.NL_AUDIT_DATA) return;

    const btnKern = document.getElementById("speedKernBtn");
    const btnAll = document.getElementById("speedAllBtn");
    const searchInput = document.getElementById("feitenSearchInput");
    const orgSel = document.getElementById("feitenOrgSelect");
    const jurSel = document.getElementById("feitenJurSelect");
    const dirSel = document.getElementById("feitenDirSelect");
    const profChk = document.getElementById("feitenUseProfileChk");
    const countEl = document.getElementById("feitenCountLabel");
    const pageInfoEl = document.getElementById("feitenPageInfo");
    const prevBtn = document.getElementById("feitenPrevBtn");
    const nextBtn = document.getElementById("feitenNextBtn");
    const showAllBtn = document.getElementById("feitenShowAllPageBtn");

    if (orgSel && orgSel.options.length <= 1) {
      window.NL_AUDIT_DATA.org_options.forEach(function (o) {
        const opt = document.createElement("option");
        opt.value = o.org;
        opt.textContent = o.name + " (" + o.jur + ")";
        orgSel.appendChild(opt);
      });
    }

    const params = new URLSearchParams(window.location.search);
    let speedMode = params.get("mode") === "all" ? "all" : "kern";
    let page = 1;
    let perPage = 50;

    if (params.get("org") && orgSel) {
      const targetOrg = params.get("org").toLowerCase();
      for (let i = 0; i < orgSel.options.length; i++) {
        if (orgSel.options[i].value.toLowerCase() === targetOrg) {
          orgSel.value = orgSel.options[i].value;
          break;
        }
      }
      speedMode = "all";
    } else if (window.location.hash && orgSel) {
      const hashOrg = window.location.hash.replace(/^#/, "").replace(/^org=/i, "").trim().toLowerCase();
      if (hashOrg) {
        for (let i = 0; i < orgSel.options.length; i++) {
          if (orgSel.options[i].value.toLowerCase() === hashOrg) {
            orgSel.value = orgSel.options[i].value;
            speedMode = "all";
            break;
          }
        }
      }
    }
    if (params.get("q") && searchInput) {
      searchInput.value = params.get("q");
      speedMode = "all";
    }

    function syncSpeedBtns() {
      if (btnKern) {
        btnKern.classList.toggle("is-active", speedMode === "kern");
        btnKern.setAttribute("aria-pressed", speedMode === "kern" ? "true" : "false");
      }
      if (btnAll) {
        btnAll.classList.toggle("is-active", speedMode === "all");
        btnAll.setAttribute("aria-pressed", speedMode === "all" ? "true" : "false");
      }
    }

    function draw() {
      syncSpeedBtns();
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const orgF = orgSel ? orgSel.value : "ALL";
      const jurF = jurSel ? jurSel.value : "ALL";
      const dirF = dirSel ? dirSel.value : "ALL";
      const useProf = profChk ? profChk.checked : true;
      const p = state.profile || "all";

      const filtered = window.NL_AUDIT_DATA.records.filter(function (r) {
        if (speedMode === "kern" && !r.core) return false;
        if (orgF !== "ALL" && r.org !== orgF) return false;
        if (jurF !== "ALL" && r.jur !== jurF) return false;
        if (dirF !== "ALL" && r.richting !== dirF) return false;
        if (useProf && p !== "all" && (r.profiles || []).indexOf(p) === -1) return false;
        if (q) {
          const hay = (r.datum + " " + r.org_name + " " + r.titel + " " + r.body + " " + r.opvolging + " " + r.theme).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
      if (page > totalPages) page = totalPages;
      const startIdx = (page - 1) * perPage;
      const slice = filtered.slice(startIdx, startIdx + perPage);

      if (countEl) {
        countEl.textContent = filtered.length + " van " + window.NL_AUDIT_DATA.records.length + " stukken";
      }
      const pagBarEl = document.querySelector(".pagination-bar");
      if (pagBarEl) {
        pagBarEl.hidden = totalPages <= 1;
      }
      if (pageInfoEl) {
        pageInfoEl.textContent = "Pagina " + page + " / " + totalPages;
      }
      if (prevBtn) prevBtn.disabled = page <= 1;
      if (nextBtn) nextBtn.disabled = page >= totalPages;

      if (slice.length === 0) {
        root.innerHTML = '<p class="muted">Geen stukken gevonden met de huidige selectie. Probeer "Alle 1.200+ stukken" of schakel profielbeperking tijdelijk uit.</p>';
        return;
      }

      root.innerHTML = slice.map(function (r) {
        const outCls = r.richting === "UIT" ? " is-out" : "";
        const badgeTxt = r.richting === "UIT" ? "↑ UIT" : "↓ IN";
        return (
          '<article class="chrono-card' + outCls + '" id="' + escapeHtml(r.id) + '">' +
          '<div class="chrono-meta">' +
          '<span class="dir-badge">' + badgeTxt + '</span>' +
          '<strong>' + escapeHtml(r.datum) + '</strong>' +
          '<span>· ' + escapeHtml(r.org_name) + '</span>' +
          '<span>· ' + escapeHtml(r.jur) + '</span>' +
          '<span>· ' + escapeHtml(r.oorsprong) + '</span>' +
          (r.core ? '<span class="meta-chip">Kernfeit</span>' : '') +
          '</div>' +
          '<h3>' + escapeHtml(r.titel) + '</h3>' +
          '<p>' + escapeHtml(r.body) + '</p>' +
          (r.opvolging ? '<p class="muted" style="margin-bottom:0;">' + escapeHtml(r.opvolging) + '</p>' : '') +
          '</article>'
        );
      }).join("");
    }

    if (btnKern) btnKern.addEventListener("click", function () { speedMode = "kern"; page = 1; draw(); });
    if (btnAll) btnAll.addEventListener("click", function () { speedMode = "all"; page = 1; draw(); });
    if (searchInput) searchInput.addEventListener("input", function () { page = 1; draw(); });
    if (orgSel) orgSel.addEventListener("change", function () { page = 1; draw(); });
    if (jurSel) jurSel.addEventListener("change", function () { page = 1; draw(); });
    if (dirSel) dirSel.addEventListener("change", function () { page = 1; draw(); });
    if (profChk) profChk.addEventListener("change", function () { page = 1; draw(); });
    if (prevBtn) prevBtn.addEventListener("click", function () { if (page > 1) { page--; draw(); window.scrollTo(0, 0); } });
    if (nextBtn) nextBtn.addEventListener("click", function () { page++; draw(); window.scrollTo(0, 0); });
    if (showAllBtn) showAllBtn.addEventListener("click", function () { perPage = perPage === 50 ? 99999 : 50; page = 1; showAllBtn.textContent = perPage >= 99999 ? "Toon per 50" : "Toon alles op 1 pagina"; draw(); });

    document.querySelectorAll("[data-set-profile], [data-reset-prefs]").forEach(function (b) {
      b.addEventListener("click", function () { setTimeout(function () { page = 1; draw(); }, 10); });
    });

    draw();
  }

  function renderNlRechtenPage() {
    // Voorkom dat klikken op een audioknop in <summary> de details-kaart open/dicht klapt
    document.querySelectorAll("summary .audio-btn").forEach(function (ab) {
      if (ab.dataset.summaryGuardBound) return;
      ab.dataset.summaryGuardBound = "1";
      ab.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
      });
    });

    // Alles open/dicht knop voor de mechanisme-schema's
    const toggleSchemasBtn = document.getElementById("toggleAllSchemasBtn");
    if (toggleSchemasBtn && !toggleSchemasBtn.dataset.bound) {
      toggleSchemasBtn.dataset.bound = "1";
      toggleSchemasBtn.addEventListener("click", function () {
        const cards = Array.from(document.querySelectorAll("details.docc-figure-card"));
        const shouldOpen = cards.some(function (d) { return !d.open; });
        cards.forEach(function (d) { d.open = shouldOpen; });
        toggleSchemasBtn.textContent = shouldOpen
          ? ("Klap alle " + cards.length + " schema's dicht")
          : ("Klap alle " + cards.length + " schema's open");
      });
    }

    const root = document.getElementById("nlRightsRoot");
    if (!root || !window.NL_AUDIT_DATA) return;

    const landSel = document.getElementById("rightsLandSelect");
    const statusSel = document.getElementById("rightsStatusSelect");
    const searchInput = document.getElementById("rightsSearchInput");
    const countEl = document.getElementById("rightsCountLabel");
    const toggleRightsBtn = document.getElementById("toggleAllRightsBtn");

    function updateRightsToggleText() {
      if (!toggleRightsBtn) return;
      const cards = Array.from(root.querySelectorAll("details.recht-card"));
      const allOpen = cards.length > 0 && cards.every(function (d) { return d.open; });
      toggleRightsBtn.textContent = allOpen ? "Klap alle regelingen dicht" : "Klap alle regelingen open";
    }

    function draw() {
      const lF = landSel ? landSel.value : "ALL";
      const sF = statusSel ? statusSel.value : "ALL";
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();

      const filtered = window.NL_AUDIT_DATA.rights.filter(function (r) {
        if (lF !== "ALL" && r.land !== lF) return false;
        if (sF !== "ALL" && r.status.toLowerCase().indexOf(sF.toLowerCase()) === -1) return false;
        if (q) {
          const hay = (r.title + " " + r.subtitle + " " + r.land + " " + r.blocks.map(function (b) { return b.heading + " " + b.text; }).join(" ")).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      if (countEl) countEl.textContent = filtered.length + " / " + window.NL_AUDIT_DATA.rights.length + " regelingen";

      root.innerHTML = filtered.map(function (r) {
        const blocksHtml = r.blocks.map(function (b) {
          return '<p><strong>' + escapeHtml(b.heading) + ':</strong> ' + escapeHtml(b.text) + '</p>';
        }).join("");
        const subLine = r.subtitle ? '<span class="muted"><strong>Uitvoerder:</strong> ' + escapeHtml(r.subtitle) + '</span>' : '';
        return (
          '<details class="recht-card" id="' + escapeHtml(r.id) + '">' +
          '<summary class="recht-header recht-summary">' +
          '<div class="recht-summary-main">' +
          '<h3>' + escapeHtml(r.title) + ' <span class="muted">(' + escapeHtml(r.land) + ')</span></h3>' +
          subLine +
          '</div>' +
          '<span class="meta-chip">' + escapeHtml(r.status) + '</span>' +
          '</summary>' +
          '<div class="recht-body">' +
          blocksHtml +
          '</div>' +
          '</details>'
        );
      }).join("");
      updateRightsToggleText();
    }

    if (toggleRightsBtn && !toggleRightsBtn.dataset.bound) {
      toggleRightsBtn.dataset.bound = "1";
      toggleRightsBtn.addEventListener("click", function () {
        const cards = Array.from(root.querySelectorAll("details.recht-card"));
        const shouldOpen = cards.some(function (d) { return !d.open; });
        cards.forEach(function (d) { d.open = shouldOpen; });
        updateRightsToggleText();
      });
    }

    if (landSel) landSel.addEventListener("change", draw);
    if (statusSel) statusSel.addEventListener("change", draw);
    if (searchInput) searchInput.addEventListener("input", draw);
    draw();
  }


/* === V6 FLAG BLOCKS COLLAPSE & LINEAR DEFAULT (START) === */
  function initV6FlagBlocksAndMobile() {
    const toggles = Array.from(document.querySelectorAll("details.d0-intermezzo-toggle"));
    const btn = document.getElementById("toggleAllFlagBlocksBtn");
    if (!toggles.length) return;

    function syncLabel() {
      if (!btn) return;
      const anyOpen = toggles.some(function (d) { return d.open; });
      btn.setAttribute("aria-expanded", anyOpen ? "true" : "false");
      btn.textContent = anyOpen
        ? "Klap alle 7 vlaggenoverzichten dicht"
        : "Klap alle 7 vlaggenoverzichten open";
    }

    if (window.innerWidth <= 640) {
      toggles.forEach(function (d) { d.open = false; });
    }
    syncLabel();

    if (btn && !btn.dataset.v6Bound) {
      btn.dataset.v6Bound = "1";
      btn.addEventListener("click", function () {
        const shouldOpen = !toggles.some(function (d) { return d.open; });
        toggles.forEach(function (d) { d.open = shouldOpen; });
        syncLabel();
      });
    }
  }
/* === V6 FLAG BLOCKS COLLAPSE & LINEAR DEFAULT (END) === */

/* === V12 STATIC DIAGRAM LIGHTBOX === */
  function setupStaticDiagramLightbox() {
    if (document.getElementById("babel-tower-root")) return; // handled by babel_ui.js on patterns.html
    const targets = [];
    document.querySelectorAll("#sec-situering figure, .svg-scroll-frame, .docc-svg-wrap").forEach(function (box) {
      const media = box.querySelector("svg, img");
      if (media && !box.dataset.lbBound) {
        targets.push({ box: box, media: media });
      }
    });
    if (!targets.length) return;

    const isEn = (document.documentElement.lang || "").toLowerCase() === "en" ||
      (window.location && window.location.pathname && window.location.pathname.indexOf("/eu/") !== -1);
    const btnText = isEn ? "Tap to enlarge ⤢" : "Vergroot schema ⤢";
    const closeText = isEn ? "Close" : "Sluit";

    let modal = document.getElementById("siteMediaModal");
    let triggerEl = null;

    function closeMediaModal() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      const body = modal.querySelector("#siteMediaBody");
      if (body) body.innerHTML = "";
      if (triggerEl && document.contains(triggerEl) && typeof triggerEl.focus === "function") {
        try { triggerEl.focus({ preventScroll: true }); } catch (e) { triggerEl.focus(); }
      }
      triggerEl = null;
    }

    function ensureMediaModal() {
      if (modal) return modal;
      modal = document.createElement("div");
      modal.id = "siteMediaModal";
      modal.className = "babel-modal-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-labelledby", "siteMediaTitle");
      modal.hidden = true;
      modal.innerHTML =
        '<div class="babel-modal-card" role="document">' +
          '<div class="babel-modal-head">' +
            '<div class="babel-modal-head-titles"><h3 class="babel-modal-title" id="siteMediaTitle"></h3></div>' +
            '<button type="button" class="babel-modal-close" id="siteMediaClose">× ' + closeText + '</button>' +
          '</div>' +
          '<div class="babel-modal-body" id="siteMediaBody"></div>' +
        '</div>';
      document.body.appendChild(modal);
      modal.querySelector("#siteMediaClose").addEventListener("click", closeMediaModal);
      modal.addEventListener("click", function (ev) {
        if (ev.target === modal) closeMediaModal();
      });
      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && modal && !modal.hidden) {
          ev.preventDefault();
          closeMediaModal();
        }
      });
      return modal;
    }

    function openMediaModal(media, titleText, caller) {
      if (typeof window.sitePauseGlobalAudio === "function") window.sitePauseGlobalAudio();
      triggerEl = caller || document.activeElement;
      const m = ensureMediaModal();
      const titleEl = m.querySelector("#siteMediaTitle");
      const bodyEl = m.querySelector("#siteMediaBody");
      if (titleEl) titleEl.textContent = titleText || (isEn ? "Enlarged diagram" : "Vergroot overzicht");
      if (bodyEl) {
        bodyEl.innerHTML = "";
        const wrap = document.createElement("div");
        wrap.className = "babel-modal-svg-scroll";
        if (media.tagName.toLowerCase() === "svg") {
          const clone = media.cloneNode(true);
          const pref = "slb_" + Date.now() + "_";
          const ids = [];
          clone.querySelectorAll("[id]").forEach(function (el) {
            const oldId = el.getAttribute("id");
            if (oldId) {
              const nid = pref + oldId;
              ids.push([oldId, nid]);
              el.setAttribute("id", nid);
            }
          });
          ids.forEach(function (pair) {
            clone.querySelectorAll("[marker-start],[marker-end],[fill],[stroke]").forEach(function (el) {
              ["marker-start", "marker-end", "fill", "stroke"].forEach(function (attr) {
                const v = el.getAttribute(attr);
                if (v && v.indexOf("url(#" + pair[0] + ")") !== -1) {
                  el.setAttribute(attr, v.replace("url(#" + pair[0] + ")", "url(#" + pair[1] + ")"));
                }
              });
            });
          });
          clone.classList.add("babel-modal-svg-el");
          wrap.appendChild(clone);
        } else {
          const img = document.createElement("img");
          img.src = media.currentSrc || media.getAttribute("src");
          img.alt = media.getAttribute("alt") || titleText || "";
          img.className = "babel-modal-img-el";
          wrap.appendChild(img);
        }
        bodyEl.appendChild(wrap);
      }
      m.hidden = false;
      const closeBtn = m.querySelector("#siteMediaClose");
      if (closeBtn) window.setTimeout(function () { closeBtn.focus(); }, 15);
    }

    targets.forEach(function (entry) {
      const box = entry.box;
      const media = entry.media;
      box.dataset.lbBound = "1";
      box.classList.add("site-zoom-host");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "babel-zoom-pill is-btn site-static-zoom-btn";
      btn.textContent = btnText;
      const labelTitle = media.getAttribute("aria-label") || media.getAttribute("alt") ||
        (media.querySelector("title") ? media.querySelector("title").textContent : "") || btnText;
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        openMediaModal(media, labelTitle, btn);
      });
      media.style.cursor = "zoom-in";
      media.addEventListener("click", function (ev) {
        ev.preventDefault();
        openMediaModal(media, labelTitle, btn);
      });
      box.insertBefore(btn, box.firstChild);
    });
  }
  /* === END V12 STATIC DIAGRAM LIGHTBOX === */

  function renderLatestUpdatesBanner() {
    const host = document.getElementById("sec-latest-updates");
    const listEl = document.getElementById("latestUpdatesList");
    const badgeEl = document.getElementById("latestUpdatesDateBadge");
    const toggleBtn = document.getElementById("latestUpdatesToggleBtn");
    const data = window.LATEST_UPDATES;
    if (!host || !listEl || !data || !Array.isArray(data.items) || data.items.length === 0) {
      if (host && (!data || !Array.isArray(data.items) || data.items.length === 0)) {
        if (toggleBtn) toggleBtn.hidden = true;
      }
      return;
    }

    const lang = (host.getAttribute("data-updates-lang") || "en").toLowerCase();
    const isNl = lang === "nl";
    if (badgeEl && data.updated_nl) {
      badgeEl.textContent = (isNl ? "Bijgewerkt " : "Updated ") + data.updated_nl;
    }

    const initialCount = 5;
    let expanded = false;

    listEl.innerHTML = data.items.map(function (item, idx) {
      const href = isNl ? (item.href_from_nl || "feitenregister.html") : (item.href_from_root || "nl/feitenregister.html");
      const isOut = item.direction === "UIT";
      const dirSym = isOut ? "↑" : "↓";
      const dirLabel = isOut ? (isNl ? "Uitgaand" : "Outgoing") : (isNl ? "Inkomend" : "Incoming");
      const hiddenAttr = idx >= initialCount ? " hidden" : "";
      return (
        '<li class="updates-item" data-update-idx="' + idx + '"' + hiddenAttr + '>' +
        '<a class="updates-link" href="' + escapeHtml(href) + '">' +
        '<span class="updates-date-pill">' + escapeHtml(item.date) + '</span>' +
        '<span class="updates-org-tag">' + escapeHtml(item.org_label) + '</span>' +
        '<span class="updates-dir' + (isOut ? ' is-out' : '') + '" aria-label="' + escapeHtml(dirLabel) + '" title="' + escapeHtml(dirLabel) + '">' + dirSym + '</span>' +
        '<span class="updates-title">' + escapeHtml(item.title) + '</span>' +
        '</a>' +
        '</li>'
      );
    }).join("");

    if (toggleBtn) {
      if (data.items.length <= initialCount) {
        toggleBtn.hidden = true;
      } else {
        const total = data.items.length;
        const syncToggle = function () {
          toggleBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
          if (expanded) {
            toggleBtn.textContent = isNl ? "Toon minder updates" : "Show fewer updates";
          } else {
            toggleBtn.textContent = isNl ? ("Toon alle " + total + " updates") : ("Show all " + total + " updates");
          }
          listEl.querySelectorAll(".updates-item").forEach(function (li, i) {
            li.hidden = !expanded && i >= initialCount;
          });
        };
        toggleBtn.addEventListener("click", function () {
          expanded = !expanded;
          syncToggle();
        });
        syncToggle();
      }
    }
  }

  function renderOrganigramPage() {
    const root = document.getElementById("orgChartRoot");
    if (!root || !window.ORGANIGRAM_DATA) return;

    const data = window.ORGANIGRAM_DATA;
    const countChip = document.getElementById("orgChartCountChip");
    const searchInput = document.getElementById("orgChartSearchInput");
    const densityBtn = document.getElementById("orgChartDensityBtn");
    const printBtn = document.getElementById("orgChartPrintBtn");
    const relTextEl = document.getElementById("orgChartRelationText");
    const scopeBtns = document.querySelectorAll("[data-orgchart-scope]");

    let currentScope = "ALL";
    let currentQuery = "";
    let isCompact = false;

    const defaultRelHint = "Beweeg over of selecteer een kaart om directe tegenhangers en toezichthouders te markeren.";

    // Bouw snelle lookup-tabellen voor namen, directe tegenhangers en toezichtslijnen
    const labelByKey = {};
    const cpMap = {};
    const cpLabelMap = {};
    const supMap = {};
    const subMap = {};

    (data.top || []).forEach(function (it) { labelByKey[it.org_key] = it.label; });
    (data.supranational_branches || []).forEach(function (b) {
      (b.items || []).forEach(function (it) { labelByKey[it.org_key] = it.label; });
    });
    (data.rows || []).forEach(function (r) {
      (r.be || []).concat(r.nl || [], r.crossborder || []).forEach(function (it) {
        labelByKey[it.org_key] = it.label;
      });
    });

    (data.counterparts || []).forEach(function (pair) {
      const a = pair.be;
      const b = pair.nl;
      if (!a || !b) return;
      (cpMap[a] = cpMap[a] || []).push(b);
      (cpMap[b] = cpMap[b] || []).push(a);
      cpLabelMap[a + "|" + b] = pair.label || "";
      cpLabelMap[b + "|" + a] = pair.label || "";
    });

    Object.keys(data.supervisors || {}).forEach(function (childKey) {
      const sups = data.supervisors[childKey] || [];
      supMap[childKey] = sups.slice();
      sups.forEach(function (supKey) {
        (subMap[supKey] = subMap[supKey] || []).push(childKey);
      });
    });

    const downArrowSvg =
      '<svg aria-hidden="true" width="14" height="24" viewBox="0 0 14 24"><line x1="7" y1="0" x2="7" y2="18" stroke="currentColor" stroke-width="2"/><polygon points="2,16 12,16 7,23" fill="currentColor"/></svg>';
    const dropArrowSvg =
      '<svg aria-hidden="true" class="tree-tsplit-arrow" width="10" height="8" viewBox="0 0 10 8"><polygon points="0,0 10,0 5,8" fill="currentColor"/></svg>';

    function fmtNum(n) {
      return Number(n || 0).toLocaleString("nl-NL");
    }

    function matchesQuery(item, q) {
      if (!q) return true;
      const hay = (item.label + " " + (item.subtitle || "") + " " + (item.role_tag || "") + " " + item.org_key).toLowerCase();
      return hay.indexOf(q) !== -1;
    }

    function filterList(items, q) {
      return (items || []).filter(function (it) { return matchesQuery(it, q); });
    }

    function renderNode(item, toneClass) {
      return (
        '<a class="tree-node ' + toneClass + '" data-org-key="' + escapeHtml(item.org_key) + '" href="' + escapeHtml(item.href || ("feitenregister.html#" + item.org_key)) + '">' +
        '<span class="tree-node-top">' +
        '<span class="tree-node-name">' + escapeHtml(item.label) + '</span>' +
        '<span class="tree-node-badge" title="' + escapeHtml(String(item.record_count) + " dossierstukken") + '">' + escapeHtml(String(item.record_count)) + '</span>' +
        '</span>' +
        (item.subtitle ? '<span class="tree-node-sub">' + escapeHtml(item.subtitle) + '</span>' : '') +
        '</a>'
      );
    }

    function clearRelations() {
      root.classList.remove("has-relation-focus");
      root.querySelectorAll(".tree-node.is-active-node, .tree-node.is-counterpart-hit, .tree-node.is-supervisor-hit").forEach(function (el) {
        el.classList.remove("is-active-node", "is-counterpart-hit", "is-supervisor-hit");
      });
      if (relTextEl) relTextEl.textContent = defaultRelHint;
    }

    function highlightRelations(orgKey) {
      clearRelations();
      if (!orgKey) return;
      const cps = cpMap[orgKey] || [];
      const sups = supMap[orgKey] || [];
      const subs = subMap[orgKey] || [];
      const hasAny = cps.length > 0 || sups.length > 0 || subs.length > 0;
      if (!hasAny) {
        if (relTextEl) {
          relTextEl.textContent = (labelByKey[orgKey] || orgKey) + ": klik om het volledige tijdspoor in het Feitenregister te openen.";
        }
        return;
      }

      root.classList.add("has-relation-focus");
      const activeEl = root.querySelector('.tree-node[data-org-key="' + orgKey + '"]');
      if (activeEl) activeEl.classList.add("is-active-node");

      cps.forEach(function (k) {
        const el = root.querySelector('.tree-node[data-org-key="' + k + '"]');
        if (el) el.classList.add("is-counterpart-hit");
      });
      sups.concat(subs).forEach(function (k) {
        const el = root.querySelector('.tree-node[data-org-key="' + k + '"]');
        if (el && !el.classList.contains("is-counterpart-hit")) el.classList.add("is-supervisor-hit");
      });

      if (relTextEl) {
        const parts = [];
        if (cps.length > 0) {
          parts.push("Tegenhanger: " + cps.map(function (k) { return labelByKey[k] || k; }).join(", "));
        }
        if (sups.length > 0) {
          parts.push("Toezicht door: " + sups.map(function (k) { return labelByKey[k] || k; }).join(", "));
        }
        if (subs.length > 0) {
          parts.push("Houdt toezicht op: " + subs.map(function (k) { return labelByKey[k] || k; }).join(", "));
        }
        relTextEl.textContent = (labelByKey[orgKey] || orgKey) + " · " + parts.join(" | ");
      }
    }

    function bindNodeInteractions() {
      root.querySelectorAll(".tree-node[data-org-key]").forEach(function (el) {
        const key = el.getAttribute("data-org-key");
        el.addEventListener("mouseenter", function () { highlightRelations(key); });
        el.addEventListener("focus", function () { highlightRelations(key); });
        el.addEventListener("mouseleave", clearRelations);
        el.addEventListener("blur", clearRelations);
      });
    }

    function render() {
      const q = currentQuery.trim().toLowerCase();
      root.classList.toggle("is-compact", isCompact);
      clearRelations();

      const showSupra = currentScope === "ALL" || currentScope === "EU";
      const showBe = currentScope === "ALL" || currentScope === "BE";
      const showNl = currentScope === "ALL" || currentScope === "NL";
      const showCb = currentScope === "ALL";

      const topFiltered = showSupra ? filterList(data.top, q) : [];
      const branchesFiltered = showSupra
        ? (data.supranational_branches || []).map(function (br) {
            return { id: br.id, title: br.title, items: filterList(br.items, q) };
          }).filter(function (br) { return !q || br.items.length > 0; })
        : [];

      const rowsFiltered = (showBe || showNl)
        ? (data.rows || []).map(function (r) {
            const beList = showBe ? filterList(r.be, q) : [];
            const nlList = showNl ? filterList(r.nl, q) : [];
            const cbList = showCb ? filterList(r.crossborder, q) : [];
            return {
              id: r.id,
              level: r.level,
              title: r.title,
              supervision_note: r.supervision_note,
              be: beList,
              nl: nlList,
              crossborder: cbList,
              total: beList.length + nlList.length + cbList.length,
            };
          }).filter(function (r) { return r.total > 0; })
        : [];

      const supraCount = topFiltered.length + branchesFiltered.reduce(function (s, b) { return s + b.items.length; }, 0);
      const beTotal = rowsFiltered.reduce(function (s, r) { return s + r.be.length; }, 0);
      const nlTotal = rowsFiltered.reduce(function (s, r) { return s + r.nl.length; }, 0);
      const cbTotal = rowsFiltered.reduce(function (s, r) { return s + r.crossborder.length; }, 0);
      const visibleTotal = supraCount + beTotal + nlTotal + cbTotal;

      if (countChip) {
        const baseText =
          fmtNum(data.total_orgs) + " instanties | " +
          fmtNum(data.total_records) + " dossierstukken | Bijgewerkt " +
          String(data.generated_nl || "");
        countChip.textContent = (currentScope !== "ALL" || q)
          ? (baseText + " | Getoond: " + fmtNum(visibleTotal))
          : baseText;
      }

      if (visibleTotal === 0) {
        root.innerHTML = '<div class="visio-empty-note">Geen instanties gevonden binnen dit filter. Wis de zoekterm of kies Volledig schema.</div>';
        return;
      }

      let html = '<div class="tree-diagram">';

      // Niveau 0: VN OHCHR topkaart
      if (topFiltered.length > 0) {
        html += '<div class="tree-top-wrap">';
        topFiltered.forEach(function (it) {
          html +=
            '<section class="tree-top-card">' +
            '<span class="tree-level-kicker">Niveau 0 · Mondiaal Verdragskader</span>' +
            (it.role_tag ? '<p class="tree-role-tag">' + escapeHtml(it.role_tag) + '</p>' : '') +
            renderNode(it, "is-un") +
            '</section>';
        });
        if (branchesFiltered.length > 0) {
          html += '<div class="tree-stem-v" aria-hidden="true">' + downArrowSvg + '</div>';
        }
        html += '</div>';
      }

      // Niveau 1: 3 EU/Benelux-takken
      if (branchesFiltered.length > 0) {
        const euCount = branchesFiltered.reduce(function (s, b) { return s + b.items.length; }, 0);
        html +=
          '<section class="tree-eu-section" aria-label="Supranationaal niveau Europa en Benelux">' +
          '<div class="tree-eu-banner"><span>Niveau 1 · Supranationaal (Europa &amp; Benelux)</span><span class="meta-chip">' + escapeHtml(String(euCount)) + '</span></div>' +
          '<div class="tree-eu-fork" aria-hidden="true"></div>' +
          '<div class="tree-eu-grid">' +
          branchesFiltered.map(function (br) {
            return (
              '<div class="tree-branch-col">' +
              '<div class="tree-branch-head"><h2>' + escapeHtml(br.title) + '</h2><span class="meta-chip">' + escapeHtml(String(br.items.length)) + '</span></div>' +
              '<div class="tree-twig-list is-eu is-branch-list">' +
              br.items.map(function (it) { return '<div class="tree-node-wrap">' + renderNode(it, "is-eu") + '</div>'; }).join("") +
              '</div></div>'
            );
          }).join("") +
          '</div>';
        if (rowsFiltered.length > 0) {
          html +=
            '<div class="tree-main-tsplit" aria-hidden="true">' +
            '<span class="tree-tsplit-drop is-left">' + dropArrowSvg + '</span>' +
            '<span class="tree-tsplit-drop is-center"></span>' +
            '<span class="tree-tsplit-drop is-right">' + dropArrowSvg + '</span>' +
            '</div>';
        }
        html += '</section>';
      }

      // Niveau 2 t/m 6: 5 horizontale tegenhangerrijen BE / Rijksgrens / NL
      if (rowsFiltered.length > 0) {
        const bilateralMode = showBe && showNl && showCb;
        html += '<div class="tree-country-header-bar' + (bilateralMode ? '' : ' is-single') + '">';
        if (showBe) {
          html += '<div class="tree-country-banner is-be"><h2>België (BE)</h2><span class="meta-chip">' + escapeHtml(String(beTotal)) + ' instanties</span></div>';
        }
        if (bilateralMode) {
          html += '<div class="tree-border-header-pill">Rijksgrens BE / NL · ' + escapeHtml(String(cbTotal)) + ' bruggen</div>';
        }
        if (showNl) {
          html += '<div class="tree-country-banner is-nl"><h2>Nederland (NL)</h2><span class="meta-chip">' + escapeHtml(String(nlTotal)) + ' instanties</span></div>';
        }
        html += '</div>';

        html += '<div class="tree-rows-wrap">';
        rowsFiltered.forEach(function (row) {
          html +=
            '<section class="tree-level-row" id="orgchart-' + escapeHtml(row.id) + '">' +
            '<div class="tree-row-head">' +
            '<div class="tree-row-title-group">' +
            '<span class="tree-row-step">' + escapeHtml(row.level) + '</span>' +
            '<h3>' + escapeHtml(row.title) + '</h3>' +
            '</div>' +
            '<span class="tree-row-supervision">' + escapeHtml(row.supervision_note) + '</span>' +
            '</div>' +
            '<div class="tree-row-grid' + (bilateralMode ? '' : ' is-single') + '">';

          if (showBe && (bilateralMode || row.be.length > 0)) {
            html +=
              '<div class="tree-side-col is-be">' +
              '<span class="tree-side-label">België (' + escapeHtml(String(row.be.length)) + ')</span>' +
              (row.be.length > 0
                ? '<div class="tree-twig-list is-be">' +
                  row.be.map(function (it) { return '<div class="tree-node-wrap">' + renderNode(it, "is-be") + '</div>'; }).join("") +
                  '</div>'
                : '<span class="muted">Geen treffers</span>') +
              '</div>';
          }

          if (bilateralMode) {
            html += '<aside aria-label="Rijksgrens en brugorganisaties" class="tree-border-axis">';
            html += '<span class="tree-counterpart-tag">↔ tegenhanger</span>';
            row.crossborder.forEach(function (it) {
              html += '<div class="tree-bridge-wrap">' + renderNode(it, "is-cb") + '</div>';
            });
            html += '</aside>';
          }

          if (showNl && (bilateralMode || row.nl.length > 0)) {
            html +=
              '<div class="tree-side-col is-nl">' +
              '<span class="tree-side-label">Nederland (' + escapeHtml(String(row.nl.length)) + ')</span>' +
              (row.nl.length > 0
                ? '<div class="tree-twig-list is-nl">' +
                  row.nl.map(function (it) { return '<div class="tree-node-wrap">' + renderNode(it, "is-nl") + '</div>'; }).join("") +
                  '</div>'
                : '<span class="muted">Geen treffers</span>') +
              '</div>';
          }

          html += '</div></section>';
        });
        html += '</div>';
      }

      html += '</div>';
      root.innerHTML = html;
      bindNodeInteractions();
    }

    scopeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentScope = btn.getAttribute("data-orgchart-scope") || "ALL";
        scopeBtns.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        render();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        currentQuery = searchInput.value || "";
        render();
      });
    }

    if (densityBtn) {
      densityBtn.addEventListener("click", function () {
        isCompact = !isCompact;
        densityBtn.textContent = isCompact ? "Weergave: Compact" : "Weergave: Detail";
        densityBtn.setAttribute("aria-pressed", isCompact ? "false" : "true");
        render();
      });
    }

    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    render();
  }
  /* === VA SVG LIGHTBOX === */
  function initVaLightbox() {
    var lang = (document.documentElement.lang || "nl").toLowerCase().slice(0, 2);
    var isNl = lang === "nl";
    var lblBtn = isNl ? "Vergroot" : "Enlarge";
    var lblHint = isNl
      ? "Tik op het schema om te vergroten of veeg opzij"
      : "Tap diagram to enlarge or swipe horizontally";
    var lblClose = isNl ? "Sluit (Esc)" : "Close (Esc)";

    var backdrop = document.getElementById("vaLightboxBackdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "vaLightboxBackdrop";
      backdrop.className = "va-lightbox-backdrop";
      backdrop.setAttribute("role", "dialog");
      backdrop.setAttribute("aria-modal", "true");
      backdrop.setAttribute("data-tts-skip", "true");
      backdrop.hidden = true;
      backdrop.innerHTML =
        '<div class="va-lightbox-dialog">' +
        '  <div class="va-lightbox-head">' +
        '    <h3 class="va-lightbox-title" id="vaLightboxTitle"></h3>' +
        '    <div class="va-lightbox-controls">' +
        '      <button type="button" class="pill-btn va-lb-out" aria-label="' + (isNl ? "Zoom uit" : "Zoom out") + '">&minus;</button>' +
        '      <button type="button" class="pill-btn va-lb-reset">100%</button>' +
        '      <button type="button" class="pill-btn va-lb-in" aria-label="Zoom in">+</button>' +
        '      <span class="va-lightbox-pct" id="vaLightboxPct">100%</span>' +
        '      <button type="button" class="pill-btn va-lb-close">' + lblClose + '</button>' +
        '    </div>' +
        '  </div>' +
        '  <div class="va-lightbox-stage" id="vaLightboxStage"></div>' +
        '</div>';
      document.body.appendChild(backdrop);
    }

    var stage = document.getElementById("vaLightboxStage");
    var titleEl = document.getElementById("vaLightboxTitle");
    var pctEl = document.getElementById("vaLightboxPct");
    var btnOut = backdrop.querySelector(".va-lb-out");
    var btnReset = backdrop.querySelector(".va-lb-reset");
    var btnIn = backdrop.querySelector(".va-lb-in");
    var btnClose = backdrop.querySelector(".va-lb-close");
    var currentZoom = 1;
    var lastTrigger = null;

    function setZoom(val) {
      currentZoom = Math.max(0.75, Math.min(3.0, Math.round(val * 100) / 100));
      stage.style.setProperty("--va-zoom", String(currentZoom));
      pctEl.textContent = Math.round(currentZoom * 100) + "%";
    }

    function cloneSvgWithUniqueIds(origSvg) {
      var clone = origSvg.cloneNode(true);
      clone.removeAttribute("data-tts-skip");
      var prefix = "lb-";
      var idMap = {};
      clone.querySelectorAll("[id]").forEach(function (node) {
        var oldId = node.getAttribute("id");
        if (oldId) {
          var newId = prefix + oldId;
          idMap[oldId] = newId;
          node.setAttribute("id", newId);
        }
      });
      clone.querySelectorAll("[marker-end], [marker-start], [marker-mid], [aria-labelledby]").forEach(function (node) {
        ["marker-end", "marker-start", "marker-mid"].forEach(function (attr) {
          var v = node.getAttribute(attr);
          if (v) {
            var m = v.match(/url\(#([^)]+)\)/);
            if (m && idMap[m[1]]) node.setAttribute(attr, "url(#" + idMap[m[1]] + ")");
          }
        });
        var alb = node.getAttribute("aria-labelledby");
        if (alb) {
          node.setAttribute("aria-labelledby", alb.split(/\s+/).map(function (tok) { return idMap[tok] || tok; }).join(" "));
        }
      });
      return clone;
    }

    function openLightbox(svg, titleTxt, triggerEl) {
      if (typeof window.sitePauseGlobalAudio === "function") window.sitePauseGlobalAudio();
      lastTrigger = triggerEl || document.activeElement;
      titleEl.textContent = titleTxt || (isNl ? "Schemaweergave" : "Diagram View");
      stage.innerHTML = "";
      stage.appendChild(cloneSvgWithUniqueIds(svg));
      setZoom(window.innerWidth < 768 ? 1.5 : 1.0);
      backdrop.hidden = false;
      document.body.style.overflow = "hidden";
      btnClose.focus();
    }

    function closeLightbox() {
      if (backdrop.hidden) return;
      backdrop.hidden = true;
      stage.innerHTML = "";
      document.body.style.overflow = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
    }

    if (!backdrop.dataset.bound) {
      backdrop.dataset.bound = "1";
      btnOut.addEventListener("click", function () { setZoom(currentZoom - 0.25); });
      btnReset.addEventListener("click", function () { setZoom(1.0); });
      btnIn.addEventListener("click", function () { setZoom(currentZoom + 0.25); });
      btnClose.addEventListener("click", closeLightbox);
      backdrop.addEventListener("click", function (ev) {
        if (ev.target === backdrop) closeLightbox();
      });
      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && !backdrop.hidden) closeLightbox();
      });
    }

    document.querySelectorAll(".va-figure").forEach(function (box) {
      var svg = box.querySelector("svg");
      if (!svg) return;
      if (!box.querySelector(".va-figure-bar")) {
        var bar = document.createElement("div");
        bar.className = "va-figure-bar";
        bar.setAttribute("data-tts-skip", "true");
        bar.innerHTML = '<span class="va-figure-hint">' + lblHint + '</span>' +
          '<button type="button" class="pill-btn va-zoom-btn">' + lblBtn + '</button>';
        var scroller = box.querySelector(".va-svg-scroll");
        box.insertBefore(bar, scroller || svg);
      }
      var btn = box.querySelector(".va-zoom-btn");
      var cap = box.querySelector(".va-caption");
      var titleNode = svg.querySelector("title");
      var titleTxt = (titleNode && titleNode.textContent) || (cap && cap.textContent) || "";
      if (btn && !btn.dataset.vaBound) {
        btn.dataset.vaBound = "1";
        btn.addEventListener("click", function (ev) {
          ev.stopPropagation();
          openLightbox(svg, titleTxt, btn);
        });
      }
      var clickTarget = box.querySelector(".va-svg-scroll") || svg;
      if (clickTarget && !clickTarget.dataset.vaBound) {
        clickTarget.dataset.vaBound = "1";
        clickTarget.addEventListener("click", function () {
          openLightbox(svg, titleTxt, btn || clickTarget);
        });
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupGlobalSearch();
    setupStaticDiagramLightbox();
    initVaLightbox();
    initV6FlagBlocksAndMobile();
    renderLatestUpdatesBanner();
    renderOrganigramPage();
    renderNlOrganisatiesPage();
    renderNlFeitenregisterPage();
    renderNlRechtenPage();
  });
})();
