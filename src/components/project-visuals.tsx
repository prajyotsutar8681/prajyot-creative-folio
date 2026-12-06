import { BarChart3, BrainCircuit, Code2, FileSearch, MailCheck, MapPinned, Mic2, ScanSearch, Send, Sparkles } from "lucide-react";

export function InterviewVisual() {
  return (
    <div className="visual-shell visual-interview" aria-label="InterviewVerse AI interface visualization">
      <div className="visual-top"><span className="visual-brand"><Sparkles /> InterviewVerse</span><span className="live-pill">AI READY</span></div>
      <div className="interview-grid">
        <div className="interview-main">
          <span className="visual-kicker">TODAY'S SESSION</span>
          <h3>Frontend Engineer</h3>
          <div className="question-line"><Mic2 /><span>Tell me about a complex product you shipped.</span></div>
          <div className="audio-wave">{Array.from({ length: 18 }).map((_, index) => <i key={index} style={{ height: `${20 + (index % 6) * 9}%` }} />)}</div>
          <div className="visual-actions"><span>02:18</span><b>Analyze response</b></div>
        </div>
        <div className="visual-sidebar">
          <div className="score-ring"><strong>86</strong><span>AI SCORE</span></div>
          <div className="mini-feedback"><BrainCircuit /><span><b>Strong clarity</b>Structure is concise</span></div>
          <div className="mini-feedback"><Code2 /><span><b>Code review</b>2 suggestions ready</span></div>
          <div className="mini-feedback"><FileSearch /><span><b>Resume fit</b>High role alignment</span></div>
        </div>
      </div>
    </div>
  );
}

export function ReachFoundryVisual() {
  return (
    <div className="visual-shell visual-reach" aria-label="ReachFoundry AI outreach interface visualization">
      <div className="visual-top">
        <span className="visual-brand"><Send /> ReachFoundry</span>
        <span className="outreach-pill">CLIENT-SIDE ML</span>
      </div>
      <div className="reach-grid">
        <div className="reach-main">
          <span className="visual-kicker">SEMANTIC FOUNDER MATCH</span>
          <h3>40+ Startup Founders</h3>
          <div className="founder-rows">
            <span>EMBEDDINGS <b>MiniLM-L6-v2</b></span>
            <span>RESUME PARSER <b>PDF.js</b></span>
            <span>FALLBACK ENGINE <b>TF-IDF Cosine</b></span>
          </div>
          <div className="visual-actions">
            <span>SANDBOX SAFE-MODE</span>
            <b>Export JSON / CSV</b>
          </div>
        </div>
        <div className="reach-sidebar">
          <div className="mini-feedback">
            <MailCheck />
            <span><b>Fact-grounded composer</b>Multi-angle outreach drafts</span>
          </div>
          <div className="mini-feedback">
            <FileSearch />
            <span><b>DNS MX & pattern check</b>Interactive email verification</span>
          </div>
          <div className="mini-feedback">
            <BrainCircuit />
            <span><b>localStorage CRM</b>Multi-stage pipeline tracker</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MriVisual() {
  return (
    <div className="visual-shell visual-mri" aria-label="MRI analysis research interface visualization">
      <div className="visual-top"><span className="visual-brand"><ScanSearch /> MRI Analysis Lab</span><span className="research-pill">RESEARCH SYSTEM</span></div>
      <div className="mri-grid">
        <div className="mri-scan"><div className="scan-orbit" /><div className="heat-region" /><span>GRAD-CAM OVERLAY</span></div>
        <div className="mri-result">
          <span className="visual-kicker">MODEL OUTPUT</span><h3>Prediction result</h3>
          <div className="confidence"><span>Class confidence</span><strong>93%</strong><i><em /></i></div>
          <div className="model-rows"><span>CNN MODEL <b>88%</b></span><span>HYBRID MODEL <b>93%</b></span><span>API STATUS <b>200 OK</b></span></div>
          <p>Explainability view and image morphology are shown alongside model output.</p>
        </div>
      </div>
    </div>
  );
}

export function AadhaarVisual() {
  return (
    <div className="visual-shell visual-data" aria-label="Aadhaar demographic analytics dashboard visualization">
      <div className="visual-top"><span className="visual-brand"><MapPinned /> Adoption Monitor</span><span className="data-pill">UIDAI HACKATHON 2025</span></div>
      <div className="data-grid">
        <div className="data-summary"><span className="visual-kicker">ENROLLMENT OVERVIEW</span><strong>Growth & demographic signals</strong><div className="india-map">IN<div className="map-dot one"/><div className="map-dot two"/><div className="map-dot three"/></div></div>
        <div className="chart-panel"><div className="chart-heading"><span>Adoption trend</span><BarChart3 /></div><div className="bar-chart">{[42,58,48,72,64,86,77,94].map((h,i)=><i key={i} style={{height:`${h}%`}} />)}</div><div className="chart-labels"><span>JAN</span><span>APR</span><span>AUG</span><span>DEC</span></div></div>
        <div className="metric-stack"><span><small>DEMOGRAPHIC GROUPS</small><b>04</b></span><span><small>DATA PIPELINE</small><b>ETL</b></span><span><small>INSIGHT LAYER</small><b>BI</b></span></div>
      </div>
    </div>
  );
}