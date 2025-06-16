import "../css/home.css";
import data from "../static/fr.json"

function Footer() {
  return (
    <footer>
      <div className="container-fluid bg-black">
        <div className="row bg-dark pt-3 pb-3">
          <div className="flex items-center  p-2.5 justify-between md:px-28 font-semibold">
            <h6 className="text-white mb-0">{new Date().getFullYear()}{data.footer.copyright}</h6>
            <div>
              <a
                className="bg-white text-black px-3 py-2 rounded me-2"
                href={data.footer.socialMedia.email.url}
                role="button"
              >
                <i className={data.footer.socialMedia.email.iconClass}></i>
              </a>
              <a
                className="bg-white text-black px-3 py-2 rounded me-2"
                href={data.footer.socialMedia.youtube.url}
                role="button"
                target="_blank"
                rel="noreferrer"
              >
                <i className={data.footer.socialMedia.youtube.iconClass}></i>
              </a>
              <a
                className="bg-white text-black px-3 py-2 rounded me-2"
                href={data.footer.socialMedia.linkedin.url}
                role="button"
                target="_blank"
                rel="noreferrer"
              >
                <i className={data.footer.socialMedia.linkedin.iconClass}></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
