import { Link } from "react-router-dom"
import { TkBrandIcon, TkProductLogo } from "@/components/brand-icons"
import { TkPageWrapper } from "@/components/utilities"

export default function DesignSystemPage() {
  return (
    <TkPageWrapper title="Brand system" description="One identity across applications, documentation, presentations and video.">
      <section className="flex flex-wrap gap-6 border-y border-border py-5" aria-label="Product family">
        <TkProductLogo width={180} />
        <TkProductLogo product="ai-studio" width={180} />
        <TkProductLogo product="trainer" width={180} />
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-medium">Area iconography</h2>
        <nav className="flex gap-5 text-primary text-sm"><Link to="/icons">Interface icons</Link><Link to="/arrows">Arrow studio</Link></nav>
        <div className="flex flex-wrap items-start gap-5">
          {([["tk_ai","AI"],["tk_code","Editor"],["tk_devops","DevOps"],["tk_data","Storage"],["tk_infrastructure","Infrastructure"],["tk_security","Security"],["tk_observability","Observability"],["tk_application","Applications"],["tk_docs","Documentation"]] as const).map(([icon,label]) =>
            <div key={icon} className="flex flex-col items-center gap-2 text-xs"><TkBrandIcon icon={icon} alt="" size={32} />{label}</div>)}
        </div>
      </section>
      <section className="border-y border-border py-4">
        <h2 className="text-xl font-medium mb-3">Documentation</h2>
        <Link className="text-sm text-primary" to="/documentation-preview">Open documentation layout preview</Link>
        <div className="tk-doc">
          <article className="tk-doc-article">
            <h1>From model to application</h1>
            <p className="tk-doc-lede">Train, develop, deploy and operate in a single workflow.</p>
            <h2>Define the application</h2>
            <p>Use a declaration to describe the services in your application, and version its configuration alongside the code.</p>
            <pre><code>thinkube.yaml</code></pre>
            <blockquote><p>Keep navigation quiet and let the content lead.</p></blockquote>
          </article>
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-medium">Presentation</h2>
        <div className="grid gap-3 lg:grid-cols-2">
          <div className="tk-slide" data-tone="dark"><div className="tk-slide-inner">
            <h1>Teach your chatbot to ask instead of guessing</h1>
            <p className="tk-slide-subtitle">A technical research presentation</p>
            <div className="tk-slide-grid"><p>Separate the decision from the answer.</p><div style={{ color: "var(--slide-accent)" }}><TkBrandIcon icon="tk_logo" alt="thinkube" color="var(--slide-accent)" size={72} /></div></div>
            <div className="tk-slide-footer">thinkube<span>1</span></div>
          </div></div>
          <div className="tk-slide"><div className="tk-slide-inner">
            <h2>Present the evidence</h2>
            <p className="tk-slide-subtitle">Direct comparisons, visible units and qualifications</p>
            <div className="tk-slide-grid"><div><div className="tk-slide-metric">96.3%</div><p>Documentation linking accuracy in the supplied experiment</p></div><div className="tk-slide-node"><p>Use turquoise for the result, muted series for comparison, and label the benchmark.</p></div></div>
            <hr className="tk-slide-rule"/><div className="tk-slide-footer">Experiment write-up<span>2</span></div>
          </div></div>
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-medium">Video opening</h2>
        <video controls playsInline preload="metadata" className="w-full max-w-2xl" aria-label="Silent thinkube video opening" src="/media/thinkube-video-opening.mp4" />
        <a href="/media/thinkube-video-opening.mp4" download className="block text-sm text-primary">Download the video opening</a>
      </section>
    </TkPageWrapper>
  )
}
