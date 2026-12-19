import { maps, phone } from '../lib/workshop'
import { Arrow } from './Elements'

const reviewUrl = 'https://g.page/r/CedBA0xgrBVcEAE/review'

const questions = [
  ['How do I book a service bay?', 'Select services in the Service Index or choose Book Bay for a general assessment. Enter your bike model and preferred date, then send the enquiry on WhatsApp. We’ll reply to confirm your slot.'],
  ['Do you service both bikes and scooters?', 'Yes. We work on daily commuters, scooters, touring bikes and performance motorcycles. Share your make, model and year so we can check parts availability.'],
  ['Can you scan my bike with OBD-II?', 'Send us your bike’s model and year so we can confirm diagnostic compatibility.'],
  ['How long will my service take?', 'Allow about 30 minutes for an oil and filter change or 2–3 hours for periodic service. Repairs can take longer depending on inspection findings, parts and bay availability.'],
  ['When is the workshop open?', 'We’re open Monday to Saturday, 9:00 AM to 7:00 PM, and closed on Sundays. Please call ahead on public holidays.'],
]

export function Visit() {
  return <>
    <section id="reviews" className="reviews gutter" aria-labelledby="reviews-title">
      <div>
        <p className="eyebrow">Your experience matters</p>
        <h2 id="reviews-title">Enjoyed your visit<span className="accent">?</span></h2>
        <p>Your feedback helps other riders find a workshop they can trust.</p>
        <a className="pill" href={reviewUrl} target="_blank" rel="noreferrer">Leave a Google Review <Arrow direction="out" /></a>
      </div>
      <div className="review-mark" aria-hidden="true"><span>G</span><span>★★★★★</span></div>
    </section>
    <section id="location" className="visit gutter" aria-labelledby="visit-title">
      <div>
        <p className="eyebrow">Thiruvampady, Kerala</p>
        <h2 id="visit-title">Find the workshop<span className="accent">.</span></h2>
        <address>Ambady Motors, Thiruvampady,<br />Alappuzha, Kerala 688001</address>
        <a href={'tel:+' + phone}>+91 92493 44804</a>
        <div><a className="pill" href={maps} target="_blank" rel="noreferrer">Get Directions <Arrow direction="out" /></a></div>
      </div>
      <iframe title="Google Maps location of Ambady Motors in Thiruvampady, Alappuzha"
        loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen
        src="https://www.google.com/maps?cid=6635399155592413671&output=embed" />
    </section>
    <section id="faq" className="visit gutter" aria-labelledby="faq-title">
      <div>
        <p className="eyebrow">FAQ</p>
        <h2 id="faq-title">Before you visit<span className="accent">.</span></h2>
      </div>
      <div>
        {questions.map(([question, answer]) => <details name="faq" key={question}>
          <summary>{question}<span className="plus" aria-hidden="true" /></summary>
          <p>{answer}</p>
        </details>)}
      </div>
    </section>
  </>
}
