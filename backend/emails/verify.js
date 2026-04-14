
const nodemailer = require("nodemailer");

const verifyMail = async (email ,token) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.USER,
      pass: process.env.PASS
    }
  });

  const mainconfig = {
    from: "demo <process.env.USER>",
    to: email,
    subject: "Email Verification",
  text: `<p>verify your e-mail:</p><a href="http://localhost:5173/verify/${token}">Verify Email</a>`
  };
   transporter.sendMail(mainconfig, function (err, info){    
    if (err) {
      console.error(err);
      console.log("Email send verification successfully");
      console.log(info);

    }
 }); 

};

module.exports = verifyMail;
