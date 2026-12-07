/**
 * SV CurioTech — SAP MM Training in Hyderabad Configuration
 * ---------------------------------------------------------
 * Connects the enquiry form to the server-side Vercel + Supabase endpoint
 * (/api/enquiries) and keeps official SV CurioTech contact details.
 */
window.SV_CURIOTECH_CONFIG = {
  brandName: "SV CurioTech",
  tagline: "Innovating Education Through Technology",
  courseName: "SAP MM Training in Hyderabad",
  contact: {
    phoneDisplay: "+91 6361702540",
    phoneHref: "tel:+916361702540",
    whatsappNumber: "916361702540",
    whatsappLink: "https://wa.me/916361702540",
    whatsappPrefill:
      "Hi SV CurioTech, I would like details about SAP MM Training in Hyderabad (batch timings, syllabus and free demo).",
    email: "svcuriotech@gmail.com",
    physicalBranches: ["Kalaburagi", "Bangalore"],
    hyderabadMode: "100% Live Online"
  },

  /**
   * SERVER-SIDE ENQUIRY ENDPOINT
   * Connected to Vercel Serverless Function (/api/enquiries) -> Supabase PostgreSQL
   */
  enquiry: {
    endpoint: "/api/enquiries",
    method: "POST"
  },

  /**
   * OFFICIAL SOCIAL MEDIA CHANNELS
   */
  socialLinks: {
    instagram: "https://www.instagram.com/sv_curiotech?stkn=MW96eG5sNWpla3h3cQ==",
    youtube: "https://www.youtube.com/@SVCURIOTECH",
    linkedin: "https://www.linkedin.com/in/sv-curiotech-7764a0419?utm_source=share_via&utm_content=profile&utm_medium=member_android"
  }
};
