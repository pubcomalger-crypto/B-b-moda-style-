// Configuration des informations personnelles

const profileConfig = {
    // Informations de base


    name: "Bébé moda style",
    bio: "مرحبا بكم",
    profileImage: "https://scontent.falg7-1.fna.fbcdn.net/v/t39.30808-6/408811359_676498801271701_2918831811608623669_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeG7fSgTDU0rPAb9UEWCRnNODd0fJikB4ycN3R8mKQHjJ3N0Bjz_5DetA4Z0OBYuz1qzZqJsZ-JhOIVrzZd-OZ5_&_nc_ohc=1d6q5Cxdz60Q7kNvwFEE2hj&_nc_oc=Adn8uXlU7TfQu8ghC2ngyYC2lkP2rCX8CqcGymEuuCH3C96NECONfVCSYcj0sudcoaY&_nc_zt=23&_nc_ht=scontent.falg7-1.fna&_nc_gid=3D7tVqIURW2Uat-kgr51AA&oh=00_Afn4-H-76b-GGw_Dl8aNexa0XATR8a-gJAYztO3mr5FXLw&oe=69598B99",
    





    // Réseaux sociaux
    socialLinks: {
        facebook: "https://www.facebook.com/share/1CyfyULJxZ/",
        instagram: "https://www.instagram.com/bebe.moda.style?igsh=bGRjenk1MGZ5bnZ3",
        tiktok: "https://www.tiktok.com/@bbmodastyle?_r=1&_t=ZS-92PODVXy79u",
        whatsapp: "+213542886457",
        telegram: "+213 562 33 14 08",
        linkedin: "daisyparkhouse",
        snapchat: "https://www.snapchat.com/@sheikh_tidiane?sender_web_id=792b2a4d-05d3-4e8f-a5e0-1aeb89eba722&device_type=desktop&is_copy_url=true",
        email: "pubcom.alger@gmail.com",
        website: "https://www.youtube.com/",
        maps: "https://maps.app.goo.gl/c7EqZFGQh6T7p6oSA",
        phone: "+213562331408"
    },
    






    // Activation des icônes (mettre true pour afficher, false pour masquer)
    enabledIcons: {
        facebook: true,      // Afficher Facebook
        instagram: true,     // Afficher Instagram
        tiktok: true,        // Afficher TikTok
        whatsapp: true,      // Afficher WhatsApp
        telegram: false,      // Afficher Telegram
        linkedin: false,     // Afficher LinkedIn (mettre true pour l'activer)
        website: false,       // Afficher Site Web
        maps: true,          // Afficher Maps
        phone: true,         // Afficher Téléphone
        snapchat: false,      // Afficher Snapchat
        email: false,         // Afficher Email
    },
    
};



























// Ne pas modifier ci-dessous
if (typeof module !== 'undefined' && module.exports) {
    module.exports = profileConfig;
} else {
    window.profileConfig = profileConfig;
}

