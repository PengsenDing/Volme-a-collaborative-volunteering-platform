import emailjs from '@emailjs/nodejs'

export const sendCodeEmail = (params) => {
    return emailjs.send("service_bf9bxh7", "send_code", params, {
      publicKey: 'gfTcHM4Yq_5FiD5nU',
      privateKey: 'C29j91rQGBbkEUa4i6K0b'});
};

export const sendEmail = (params) => {
    return emailjs.send("service_bf9bxh7", "generic_template", params, {
      publicKey: 'gfTcHM4Yq_5FiD5nU',
      privateKey: 'C29j91rQGBbkEUa4i6K0b'});
};
