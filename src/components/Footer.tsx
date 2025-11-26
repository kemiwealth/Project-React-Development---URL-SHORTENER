function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16 px-4">
      <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-10">
        <div>
          <img src="/logo.svg" alt="Logo" className="h-8 mb-6" />
        </div>

        <div className="flex justify-between">
          <div>
            <h5 className="font-bold mb-4">Features</h5>
            <ul className="space-y-2">
              <li>Link Shortening</li>
              <li>Branded Links</li>
              <li>Analytics</li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-4">Resources</h5>
            <ul className="space-y-2">
              <li>Blog</li>
              <li>Developers</li>
              <li>Support</li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-4">Company</h5>
            <ul className="space-y-2">
              <li>About</li>
              <li>Our Team</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>

        <div className="flex space-x-4 justify-center md:justify-end">
          <img src="/icon-facebook.svg" alt="Facebook" className="h-6" />
          <img src="/icon-twitter.svg" alt="Twitter" className="h-6" />
          <img src="/icon-pinterest.svg" alt="Pinterest" className="h-6" />
          <img src="/icon-instagram.svg" alt="Instagram" className="h-6" />
        </div>
      </div>
    </footer>
  );
}
export default Footer