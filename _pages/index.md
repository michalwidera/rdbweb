---
layout: home
permalink: /
lang: en
lang_alt: /pl/
title: "RetractorDB"
seo_title: "RetractorDB - Exact streams. Deterministic by theorem."
excerpt: "RetractorDB is an open-source Deterministic Edge Signal Processing Engine whose resampling operators are proved exact - grounded in rational Beatty sequences and Fraenkel's partition theorem."
og_image: "/assets/images/icon/ms-icon-310x310.png"
og_image_width: 310
og_image_height: 310
---

<main class="home">

  <section class="hero">
    <div class="hero-in">
      <span class="sec-eyebrow">Open-source Deterministic Edge Signal Processing Engine</span>
      <h1>Exact streams.<br>Deterministic <em>by theorem</em>.</h1>
      <p class="lede">
        RetractorDB merges streams sampled at different rates (a 400&nbsp;Hz
        IMU and a 1&nbsp;Hz GPS, 44.1 and 48&nbsp;kHz audio) onto one timeline,
        with no rounding and no drift. Intervals are exact fractions and the
        core operators are proved correct, so replaying a recording gives the
        same bits every time.
      </p>
      <div class="cta-row">
        <a class="btn btn-primary" href="https://arxiv.org/abs/2607.07730">Read the paper</a>
        <a class="btn btn-ghost" href="/install/">Install on Linux</a>
        <a class="btn btn-ghost" href="https://github.com/michalwidera/retractordb">{% include icons/github.svg %}View on GitHub</a>
      </div>
      <span class="hero-note">arXiv:2607.07730 &nbsp;·&nbsp; MIT license</span>
    </div>
  </section>

  <section id="idea">
    <div class="home-in">
      <span class="sec-eyebrow">The idea</span>
      <h2>A merge you can always undo</h2>
      <p class="body">
        A regular stream is just a clock - a starting point and a fixed
        interval between ticks. Two clocks running at different rates can be
        woven into one combined stream, in order, with nothing lost.
      </p>
      <div class="cards-3">
        <div class="feature">
          <div class="feature-head">
            <h3>Exact</h3>
            <span class="feature-icon">{% include home/feature-icons.html icon="exact" %}</span>
          </div>
          <p>Core operators are proved correct over rational arithmetic. No floating-point drift, no approximation - for any pair of regular intervals.</p>
        </div>
        <div class="feature">
          <div class="feature-head">
            <h3>Reversible</h3>
            <span class="feature-icon">{% include home/feature-icons.html icon="reversible" %}</span>
          </div>
          <p>The combined stream always splits back into the exact two clocks it came from. Merge and split are exact opposites; the scissors mark is that split, drawn.</p>
        </div>
        <div class="feature">
          <div class="feature-head">
            <h3>Replay-stable</h3>
            <span class="feature-icon">{% include home/feature-icons.html icon="replay" %}</span>
          </div>
          <p>Replay the same recording twice and get the identical result down to the bit - a property exercised continuously in CI.</p>
        </div>
      </div>
      <p class="note">
        The formal proof, grounded in rational Beatty sequences and
        Fraenkel&rsquo;s partition theorem, is in <a href="https://arxiv.org/abs/2607.07730">the paper</a>.
        Try the rules yourself with the <a href="/interlace/">interlace</a>
        and <a href="/sum/">sum</a> operators.
      </p>
    </div>
  </section>

  <section id="example" class="alt">
    <div class="home-in">
      <span class="sec-eyebrow">See it run</span>
      <h2>Two clocks, one query, every tuple in its place</h2>
      <p class="body">
        Each example is an integration test from the repository: the tuples
        it produces, the query, its stream-algebra flow and the compiled plan.
      </p>
      {% include home/examples.html lang=page.lang %}
    </div>
  </section>

  <section id="applications">
    <div class="home-in">
      <span class="sec-eyebrow">Where it fits</span>
      <h2>Any machine that streams, any signal that matters</h2>
      <p class="body">
        RetractorDB is domain-neutral. It sits at the edge, next to the
        sensors, and turns raw multi-rate telemetry into exact, reduced,
        replay-stable streams before they reach a historian, a TSDB, or
        the cloud.
      </p>
      {% include home/applications.html lang=page.lang %}
      <p class="note">
        The same pattern recurs wherever regular telemetry meets an audit
        trail: rail and maritime data recorders, seismic networks,
        structural health monitoring of bridges and buildings,
        environmental sensor grids.
      </p>
    </div>
  </section>

  <section id="engine" class="alt">
    <div class="home-in">
      <span class="sec-eyebrow">The engine</span>
      <h2>Three binaries, one deterministic pipeline</h2>
      <p class="body">
        Declare source streams and continuous transformations in RQL, a
        declarative query language realizing the algebra. The compiler
        resolves every stream to a rational interval and builds a
        dependency DAG; the runtime schedules slots on a rational timeline.
      </p>
      <div class="cards-3">
        <div class="bin">
          <h3><span>x</span>retractor</h3>
          <p>Parser, compiler, and runtime for RQL plans. Compile-only and plan-dump modes for inspection.</p>
        </div>
        <div class="bin">
          <h3><span>x</span>qry</h3>
          <p>Queries running streams live over IPC - raw or formatted, ready to pipe into gnuplot.</p>
        </div>
        <div class="bin">
          <h3><span>x</span>trdb</h3>
          <p>Inspects and edits binary artifacts: schema, null/gap metadata, deterministic test data.</p>
        </div>
      </div>
      <p class="note">
        The installer also adds <code>rql2svg</code> (since 0.1.15), which saves a
        query plan as an SVG diagram &mdash; the <a href="/install/">install page</a>
        covers all four programs.
      </p>

      <div class="sub-block" id="rql">
        <span class="sec-eyebrow">RQL in practice</span>
        <h2>One worked example, the same algebra everywhere</h2>
        <p class="body">
          The paper uses these operators to extract ECG features from MIT-BIH
          record 205 in a pipeline inspired by Pan and Tompkins. A low-pass
          filter smooths the signal and a differentiator removes the DC
          component. Swap the coefficients and the same
          chain computes a vibration envelope or a bus-signal feature. No
          user-defined functions, no procedural escape hatches.
        </p>
        <ol class="steps">
          <li><span>01</span>Low-pass FIR filter</li>
          <li><span>02</span>Derivative</li>
          <li><span>03</span>Squaring</li>
          <li><span>04</span>Moving-window integration</li>
          <li><span>05</span>Adaptive threshold</li>
        </ol>
        {% include home/qrs-example.html lang=page.lang %}
      </div>
    </div>
  </section>

  <section id="lineage">
    <div class="lineage">
      <div class="lineage-head">
        <span class="sec-eyebrow">Lineage</span>
        <h2>A century of mathematics, one engine</h2>
      </div>
      <ol class="tl-list">
        <li>
          <span class="tl-year">1926</span><span class="tl-dot"></span>
          <p>Beatty shows two sequences &lfloor;np&rfloor;, &lfloor;nq&rfloor; partition &#8469; for irrational p, q.
          <span class="tl-ref">S. Beatty, Problem 3173, <i>American Mathematical Monthly</i> 33(3):159, 1926.</span></p>
        </li>
        <li>
          <span class="tl-year">1969</span><span class="tl-dot"></span>
          <p>Fraenkel generalizes the partition criterion to <strong>rational</strong> parameters - the <a href="https://planetmath.org/fraenkelspartitiontheorem">computable case</a>.
          <span class="tl-ref">A. S. Fraenkel, The bracket function and complementary sets of integers, <i>Canadian Journal of Mathematics</i> 21:6&ndash;27, 1969, <a href="https://doi.org/10.4153/CJM-1969-002-7">doi:10.4153/CJM-1969-002-7</a>.</span></p>
        </li>
        <li>
          <span class="tl-year">2003</span><span class="tl-dot"></span>
          <p>The operator algebra and declarative query language are defined in a fetal-monitoring context.
          <span class="tl-ref">M. Widera, J. Jezewski, R. Winiarczyk, J. Wrobel, K. Horoba, A. Gacek, Data stream processing in fetal monitoring system: I. Algebra and query language, <i>Journal of Medical Informatics &amp; Technologies</i> 5:83&ndash;90, 2003.</span></p>
        </li>
        <li>
          <span class="tl-year">2005</span><span class="tl-dot"></span>
          <p>The data-stream approach is applied to neonatal surveillance and to indexing biomedical streams.
          <span class="tl-ref">M. Widera, A. Matonia, J. Wrobel, J. Jezewski, K. Horoba, T. Kupka, <a href="https://www.academia.edu/2174252/Neonatal_surveillance_system_based_on_data_stream_technology">Neonatal surveillance system based on data stream technology</a>, <i>Journal of Medical Informatics &amp; Technologies</i> 9:93&ndash;106, 2005.</span>
          <span class="tl-ref">M. Widera, J. Wrobel, A. Matonia, M. Jezewski, K. Horoba, T. Kupka, <a href="https://www.academia.edu/2174250/Indexing_Biomedical_Streams_In_Data_Management_System">Indexing biomedical streams in data management system</a>, <i>Journal of Medical Informatics &amp; Technologies</i> 9:107&ndash;112, 2005.</span></p>
        </li>
        <li>
          <span class="tl-year">2006</span><span class="tl-dot"></span>
          <p>The covering-systems &harr; stream-alignment bridge is established in peer-reviewed form &mdash; now on <a href="https://arxiv.org/abs/2607.10444">arXiv:2607.10444</a>.
          <span class="tl-ref">M. Widera, Deterministic method of data sequence processing, <i>Annales UMCS Sectio AI Informatica</i> 4(1):314&ndash;331, 2006.</span></p>
        </li>
        <li>
          <span class="tl-year">2026</span><span class="tl-dot"></span>
          <p>Full formal semantics, proofs, and the engine report: <a href="https://arxiv.org/abs/2607.07730">arXiv:2607.07730</a>.</p>
        </li>
      </ol>
    </div>
  </section>

</main>
