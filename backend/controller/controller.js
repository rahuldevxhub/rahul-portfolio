import sgMail from "@sendgrid/mail";

const sendEmailController = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, msg } = req.body;

    sgMail.setApiKey(process.env.SENDGRID_API_KEY);

    const emailData = {
      to: "rahulrajakchas321@gmail.com",
      from: "rahulrajakchas321@gmail.com", // must be verified
      subject: "New Contact Message",
      text: `
        Name: ${firstName} ${lastName}
        Email: ${email}
        Phone: ${phone}
        Message: ${msg}
      `,
      html: `
        <h3>New Contact Message</h3>
        <p><b>Name:</b> ${firstName} ${lastName}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Message:</b> ${msg}</p>
      `,
    };

    await sgMail.send(emailData);

    return res.status(200).send({
      success: true,
      message: "Mail successfully sent",
    });

  } catch (error) {
    console.log(error.response?.body || error.message);

    return res.status(500).send({
      success: false,
      message: "Send email API error",
      error: error.message,
    });
  }
};

export default sendEmailController;