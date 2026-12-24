// إعدادات EmailJS لإيميل تنبيه طلبات الإهداء.
// الإيميل اللي يوصله التنبيه يُكتب في قالب EmailJS نفسه (خانة To Email)، وليس هنا.
// إذا بقت القيم فاضية، الموقع ما يرسل إيميل.
export const emailjsConfig = {
  publicKey: 'fsQRtL3GVPdZlatnh',
  serviceId: 'Jana',
  templateId: 'template_za00t7g',
  // قالب رسالة التأكيد للمتبرع (To Email في القالب = {{donor_email}}). فاضي = ما ترسل.
  donorTemplateId: 'template_re5wrs6'
};
