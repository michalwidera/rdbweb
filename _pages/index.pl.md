---
layout: home
permalink: /pl/
lang: pl
lang_alt: /
title: "RetractorDB"
seo_title: "RetractorDB - Regularne strumienie. Determinizm u podstawy."
excerpt: "RetractorDB to otwartoźródłowy Deterministyczny Brzegowy Silnik Przetwarzania Sygnałów, którego operatory resamplingu są dowiedzione jako dokładne - oparte na wymiernych ciągach Beatty'ego i twierdzeniu o podziale Fraenkla."
og_image: "/assets/images/icon/ms-icon-310x310.png"
og_image_width: 310
og_image_height: 310
---

<main class="home">

  <section class="hero">
    <div class="hero-in">
      <span class="sec-eyebrow">Otwartoźródłowy Deterministyczny Brzegowy Silnik Przetwarzania Sygnałów</span>
      <h1>Regularne strumienie.<br>Determinizm u <em>podstawy</em>.</h1>
      <p class="lede">
        RetractorDB łączy strumienie próbkowane z różną częstotliwością (IMU
        400&nbsp;Hz i GPS 1&nbsp;Hz, dźwięk 44,1 i 48&nbsp;kHz) na jednej osi
        czasu, bez zaokrągleń i bez dryfu. Odstępy między próbkami są
        dokładnymi ułamkami, a kluczowe operatory mają dowód poprawności, więc
        odtworzenie nagrania za każdym razem daje te same bity.
      </p>
      <div class="cta-row">
        <a class="btn btn-primary" href="https://arxiv.org/abs/2607.07730">Przeczytaj artykuł</a>
        <a class="btn btn-ghost" href="/pl/install/">Zainstaluj na Linuksie</a>
        <a class="btn btn-ghost" href="https://github.com/michalwidera/retractordb">{% include icons/github.svg %}Zobacz na GitHub</a>
      </div>
      <span class="hero-note">arXiv:2607.07730 &nbsp;·&nbsp; licencja MIT</span>
    </div>
  </section>

  <section id="idea">
    <div class="home-in">
      <span class="sec-eyebrow">Idea</span>
      <h2>Scalenie, które zawsze można cofnąć</h2>
      <p class="body">
        Regularny strumień to po prostu zegar - punkt startowy i stały odstęp
        między taktami. Dwa zegary działające z różną częstotliwością można
        utkać w jeden połączony strumień, zachowując kolejność, bez straty
        danych.
      </p>
      <div class="cards-3">
        <div class="feature">
          <div class="feature-head">
            <h3>Dokładność</h3>
            <span class="feature-icon">{% include home/feature-icons.html icon="exact" %}</span>
          </div>
          <p>Kluczowe operatory są dowiedzione w arytmetyce liczb wymiernych. Bez dryfu zmiennoprzecinkowego, bez przybliżeń - dla dowolnej pary regularnych odstępów.</p>
        </div>
        <div class="feature">
          <div class="feature-head">
            <h3>Odwracalność</h3>
            <span class="feature-icon">{% include home/feature-icons.html icon="reversible" %}</span>
          </div>
          <p>Połączony strumień zawsze da się rozdzielić na dokładnie te dwa zegary, z których powstał. Scalanie i rozdzielanie są operacjami odwrotnymi; znak nożyc to narysowane rozdzielenie.</p>
        </div>
        <div class="feature">
          <div class="feature-head">
            <h3>Powtarzalność</h3>
            <span class="feature-icon">{% include home/feature-icons.html icon="replay" %}</span>
          </div>
          <p>Odtwórz to samo nagranie dwa razy, a wynik będzie identyczny co do bitu - właściwość stale sprawdzana w CI.</p>
        </div>
      </div>
      <p class="note">
        Formalny dowód, oparty na wymiernych ciągach Beatty&rsquo;ego
        i twierdzeniu o podziale Fraenkla, znajduje się w <a href="https://arxiv.org/abs/2607.07730">artykule</a>.
        Sprawdź reguły sam, używając operatorów <a href="/pl/interlace/">interlace</a>
        i <a href="/pl/sum/">sum</a>.
      </p>
    </div>
  </section>

  <section id="example" class="alt">
    <div class="home-in">
      <span class="sec-eyebrow">Zobacz, jak działa</span>
      <h2>Dwa zegary, jedno zapytanie, każda krotka na swoim miejscu</h2>
      <p class="body">
        Każdy przykład to test integracyjny z repozytorium: krotki, które
        tworzy, zapytanie, przepływ w algebrze strumieni i skompilowany plan.
      </p>
      {% include home/examples.html lang=page.lang %}
    </div>
  </section>

  <section id="applications">
    <div class="home-in">
      <span class="sec-eyebrow">Gdzie się sprawdza</span>
      <h2>Każda maszyna, która strumieniuje dane, każdy sygnał, który się liczy</h2>
      <p class="body">
        RetractorDB jest neutralny domenowo. Działa na brzegu sieci, tuż przy
        czujnikach, i zamienia surową telemetrię o różnych częstotliwościach
        próbkowania w dokładne, zredukowane, stabilne przy odtwarzaniu
        strumienie, zanim trafią do historiana, TSDB lub chmury.
      </p>
      {% include home/applications.html lang=page.lang %}
      <p class="note">
        Ten sam wzorzec powtarza się wszędzie tam, gdzie regularna telemetria
        spotyka ślad audytowy: rejestratory danych kolejowych i morskich,
        sieci sejsmiczne, monitoring stanu konstrukcji mostów i budynków,
        sieci czujników środowiskowych.
      </p>
    </div>
  </section>

  <section id="engine" class="alt">
    <div class="home-in">
      <span class="sec-eyebrow">Silnik</span>
      <h2>Trzy programy, jeden deterministyczny potok</h2>
      <p class="body">
        Zadeklaruj strumienie źródłowe i ciągłe transformacje w RQL,
        deklaratywnym języku zapytań realizującym tę algebrę. Kompilator
        sprowadza każdy strumień do wymiernego interwału i buduje graf
        zależności DAG; silnik wykonawczy planuje sloty na wymiernej osi czasu.
      </p>
      <div class="cards-3">
        <div class="bin">
          <h3><span>x</span>retractor</h3>
          <p>Parser, kompilator i silnik wykonawczy dla planów RQL. Tryby tylko-kompilacji i zrzutu planu do inspekcji.</p>
        </div>
        <div class="bin">
          <h3><span>x</span>qry</h3>
          <p>Odpytuje działające strumienie na żywo przez IPC &mdash; surowo lub sformatowane, gotowe do przekierowania do gnuplot.</p>
        </div>
        <div class="bin">
          <h3><span>x</span>trdb</h3>
          <p>Inspekcja i edycja artefaktów binarnych: schemat, metadane null/luk, deterministyczne dane testowe.</p>
        </div>
      </div>
      <p class="note">
        Instalator dodaje też <code>rql2svg</code> (od wersji 0.1.15), który zapisuje
        plan zapytania jako diagram SVG &mdash; <a href="/pl/install/">strona instalacji</a>
        opisuje wszystkie cztery programy.
      </p>

      <div class="sub-block" id="rql">
        <span class="sec-eyebrow">RQL w praktyce</span>
        <h2>Jeden przykład, ta sama algebra wszędzie</h2>
        <p class="body">
          W przykładzie z artykułu te same operatory wyznaczają cechy EKG
          z zapisu 205 bazy MIT-BIH. W potoku inspirowanym metodą Pana
          i Tompkinsa filtr dolnoprzepustowy wygładza sygnał, a filtr
          różniczkujący usuwa składową stałą. Zamień współczynniki, a ten sam
          łańcuch policzy obwiednię drgań albo cechę sygnału z magistrali. Bez
          funkcji użytkownika, bez proceduralnych furtek.
        </p>
        <ol class="steps">
          <li><span>01</span>Filtr dolnoprzepustowy FIR</li>
          <li><span>02</span>Pochodna</li>
          <li><span>03</span>Kwadrat</li>
          <li><span>04</span>Całkowanie w oknie ruchomym</li>
          <li><span>05</span>Próg adaptacyjny</li>
        </ol>
        {% include home/qrs-example.html lang=page.lang %}
      </div>
    </div>
  </section>

  <section id="lineage">
    <div class="lineage">
      <div class="lineage-head">
        <span class="sec-eyebrow">Rodowód</span>
        <h2>Stulecie matematyki, jeden silnik</h2>
      </div>
      <ol class="tl-list">
        <li>
          <span class="tl-year">1926</span><span class="tl-dot"></span>
          <p>Beatty pokazuje, że dwa ciągi &lfloor;np&rfloor;, &lfloor;nq&rfloor; dzielą &#8469; dla niewymiernych p, q.
          <span class="tl-ref">S. Beatty, Problem 3173, <i>American Mathematical Monthly</i> 33(3):159, 1926.</span></p>
        </li>
        <li>
          <span class="tl-year">1969</span><span class="tl-dot"></span>
          <p>Fraenkel uogólnia kryterium podziału na parametry <strong>wymierne</strong> &mdash; <a href="https://planetmath.org/fraenkelspartitiontheorem">przypadek obliczalny</a>.
          <span class="tl-ref">A. S. Fraenkel, The bracket function and complementary sets of integers, <i>Canadian Journal of Mathematics</i> 21:6&ndash;27, 1969, <a href="https://doi.org/10.4153/CJM-1969-002-7">doi:10.4153/CJM-1969-002-7</a>.</span></p>
        </li>
        <li>
          <span class="tl-year">2003</span><span class="tl-dot"></span>
          <p>Algebra operatorów i deklaratywny język zapytań zostają zdefiniowane w kontekście monitorowania płodu.
          <span class="tl-ref">M. Widera, J. Jezewski, R. Winiarczyk, J. Wrobel, K. Horoba, A. Gacek, Data stream processing in fetal monitoring system: I. Algebra and query language, <i>Journal of Medical Informatics &amp; Technologies</i> 5:83&ndash;90, 2003.</span></p>
        </li>
        <li>
          <span class="tl-year">2005</span><span class="tl-dot"></span>
          <p>Podejście strumieniowe zostaje zastosowane w nadzorze noworodków i w indeksowaniu strumieni biomedycznych.
          <span class="tl-ref">M. Widera, A. Matonia, J. Wrobel, J. Jezewski, K. Horoba, T. Kupka, <a href="https://www.academia.edu/2174252/Neonatal_surveillance_system_based_on_data_stream_technology">Neonatal surveillance system based on data stream technology</a>, <i>Journal of Medical Informatics &amp; Technologies</i> 9:93&ndash;106, 2005.</span>
          <span class="tl-ref">M. Widera, J. Wrobel, A. Matonia, M. Jezewski, K. Horoba, T. Kupka, <a href="https://www.academia.edu/2174250/Indexing_Biomedical_Streams_In_Data_Management_System">Indexing biomedical streams in data management system</a>, <i>Journal of Medical Informatics &amp; Technologies</i> 9:107&ndash;112, 2005.</span></p>
        </li>
        <li>
          <span class="tl-year">2006</span><span class="tl-dot"></span>
          <p>Most między systemami pokryć a wyrównywaniem strumieni zostaje ustanowiony w recenzowanej publikacji &mdash; dziś na <a href="https://arxiv.org/abs/2607.10444">arXiv:2607.10444</a>.
          <span class="tl-ref">M. Widera, Deterministic method of data sequence processing, <i>Annales UMCS Sectio AI Informatica</i> 4(1):314&ndash;331, 2006.</span></p>
        </li>
        <li>
          <span class="tl-year">2026</span><span class="tl-dot"></span>
          <p>Pełna formalna semantyka, dowody i raport z silnika: <a href="https://arxiv.org/abs/2607.07730">arXiv:2607.07730</a>.</p>
        </li>
      </ol>
    </div>
  </section>

</main>
