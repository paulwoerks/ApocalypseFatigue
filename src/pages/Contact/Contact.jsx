import { useRef, useState } from "react";
import { useLanguage } from "@/app/LanguageContext.jsx";
import emailjs from "@emailjs/browser";
import InputField from "@/components/Form/InputField.jsx";
import Button from "@/components/Button/Button";
import ContentWrapper from "@/components/ContentWrapper/ContentWrapper";

export default function Contact() {
  const { t } = useLanguage();
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs.sendForm(
      "service_j6mukry",   // dein Service-ID
      "template_ocks1bi",  // dein Template-ID
      formRef.current,
      "4Iy3KYUCh_wqTebHT"  // dein Public Key
    )
    .then(() => {
      setLoading(false);
      setSuccess(true);
      setFormData({ name: "", email: "", message: "" }); // Form zurücksetzen
    })
    .catch(() => {
      setLoading(false);
      setSuccess(false);
    });
  };

  return (
    <ContentWrapper size="small" className="contact" as="div">
      <h1>{t("contact.contact")}</h1>
      <form ref={formRef} 
      onSubmit={handleSubmit} 
      className="contact-form" 
      data-emailjs-recaptcha="true">
        <InputField
          label={t("contact.name")}
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <InputField
          label={t("contact.email")}
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <InputField
          label={t("contact.request")}
          name="message"
          type="text"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          required
        />
        <Button type="submit" disabled={loading}>
          {loading ? `${t("contact.sending")}`  : `${t("contact.submit")} →`}
        </Button>
      </form>
      {success === true && <p className="success">{t("contact.send_success")}</p>}
      {success === false && <p className="error">{t("contact.send_error")}.</p>}
    </ContentWrapper>
  );
}