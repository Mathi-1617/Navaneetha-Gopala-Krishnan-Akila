const whatsappLink = document.getElementById('whatsappShare');

if (whatsappLink) {
  const invitation = 'You are invited to the wedding of Navaneetha Gopala Krishnan and Akila. Reception: 19 January 2027 at 6:30 PM onwards. Wedding: 20 January 2027 from 10:30 AM to 12:00 PM. Sri Pachai Amman Thirumana Mandapam, Azhagar Salai, Old Pallavaram, Chennai – 117. Venue map: https://maps.app.goo.gl/5HNoP17m8MMCMf9G8?g_st=ac';
  whatsappLink.href = `https://wa.me/?text=${encodeURIComponent(invitation)}`;
}
