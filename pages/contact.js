export default function Contact() {
  return (
    <section className="content">
      <h1>Contact / Request Invite</h1>
      <p>For invitations and event enquiries, email <strong>ayatanaservices@gmail.com</strong> or use the form below.</p>
      <form className="contact-form" action="mailto:ayatanaservices@gmail.com" method="post" encType="text/plain">
        <label>Name<input name="name" required/></label>
        <label>Email<input name="email" type="email" required/></label>
        <label>Message<textarea name="message" rows="4" required></textarea></label>
        <button type="submit" className="btn">Send</button>
      </form>
      <p className="disclaimer">Note: this demo uses a mailto form. For production, replace with a proper server/API or Vercel Functions.</p>
    </section>
  )
}
