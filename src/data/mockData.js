// data.js - Données enrichies et référentiel détaillé pour O'liv Maroc

export const MOROCCAN_CITIES = [
    { name: "Casablanca", lat: 33.5731, lng: -7.5898, regions: ["Maârif", "Ain Diab", "Sidi Maârouf", "Gauthier", "Bourgogne", "Oulfa", "Hay Mohammadi", "Ain Sebaâ", "CIL", "Oasis"] },
    { name: "Rabat", lat: 34.0209, lng: -6.8416, regions: ["Agdal", "Hay Riad", "Hassan", "Souissi", "Océan", "Yacoub El Mansour", "Aviation", "Diyar Shems"] },
    { name: "Marrakech", lat: 31.6295, lng: -7.9811, regions: ["Guéliz", "Hivernage", "Médina", "Sidi Ghanem", "Targa", "Mhamid", "Palmeraie", "Daoudiate"] },
    { name: "Tanger", lat: 35.7595, lng: -5.8340, regions: ["Malabata", "Centre Ville", "Iberia", "Tanger Free Zone", "Beni Makada", "Boukhalef", "Marshane"] },
    { name: "Fès", lat: 34.0181, lng: -5.0078, regions: ["Ville Nouvelle", "Narjiss", "Atlas", "Médina El Bali", "Route d'Imouzzer", "Champ de Course"] },
    { name: "Agadir", lat: 30.4278, lng: -9.5981, regions: ["Centre Ville", "Talborjt", "Dakhla", "Sonaba", "Hay Mohammadi", "Anza", "Founty"] },
    { name: "Meknès", lat: 33.8938, lng: -5.5516, regions: ["Hamria", "Bassatine", "Mansour", "Marjane", "Plaine", "Toulal"] },
    { name: "Kenitra", lat: 34.2610, lng: -6.5802, regions: ["Mimosa", "Ville Haute", "Bir Rami", "Maamora", "Mehdia Plage"] },
    { name: "Mohammedia", lat: 33.6866, lng: -7.3829, regions: ["Parc", "Monica", "Kasbah", "El Alia", "Mannesmann"] },
    { name: "Oujda", lat: 34.6867, lng: -1.9114, regions: ["Centre Ville", "Lazaret", "Al Qods", "Oued Nachef", "Golf"] },
    { name: "El Jadida", lat: 33.2316, lng: -8.5007, regions: ["Plateau", "Sidi Bouzid", "Al Qods", "Najd", "Cité Portugaise"] },
    { name: "Tétouan", lat: 35.5889, lng: -5.3626, regions: ["Wilaya", "Martil Route", "Sania Rmel", "Touabel", "Ensanche"] },
    { name: "Essaouira", lat: 31.5085, lng: -9.7595, regions: ["Médina", "Borj", "Ghaoua", "Diabat"] },
    { name: "Nador", lat: 35.1681, lng: -2.9335, regions: ["Centre Ville", "Al Matar", "Ouled Brahim"] },
    { name: "Safi", lat: 32.2994, lng: -9.2372, regions: ["Plateau", "Biada", "Kouass", "Sidi Bouzid"] },
    { name: "Béni Mellal", lat: 32.3373, lng: -6.3498, regions: ["Centre Ville", "Ain Asserdoun", "Al Massira"] }
];

// Types de colis selon la taille & caractéristiques techniques
export const PACKAGE_SIZES = {
    small: {
        id: "small",
        label: "Petit (< 1 kg)",
        arabicLabel: "صغير (أقل من 1 كلغ)",
        maxDimensions: "30 x 20 x 10 cm",
        description: "Documents légaux, Clés, Smartphone, Lunettes, Bijoux",
        icon: "fa-envelope-open-text",
        badgeColor: "badge-green",
        suggestedMin: 35,
        suggestedMax: 60,
        vehicleRecommended: "Scooter / Moto"
    },
    medium: {
        id: "medium",
        label: "Moyen (1 à 5 kg)",
        arabicLabel: "متوسط (1 إلى 5 كلغ)",
        maxDimensions: "50 x 35 x 25 cm",
        description: "Boîte à chaussures, Vêtements multiples, Électronique, Cadeaux",
        icon: "fa-box",
        badgeColor: "badge-blue",
        suggestedMin: 60,
        suggestedMax: 120,
        vehicleRecommended: "Scooter ou Voiture"
    },
    large: {
        id: "large",
        label: "Grand (5 à 15 kg)",
        arabicLabel: "كبير (5 إلى 15 كلغ)",
        maxDimensions: "80 x 60 x 50 cm",
        description: "Grand carton, Électroménager léger, Valises, Sacs volumineux",
        icon: "fa-boxes-stacked",
        badgeColor: "badge-amber",
        suggestedMin: 120,
        suggestedMax: 250,
        vehicleRecommended: "Kangoo / Dacia Dokker"
    },
    xlarge: {
        id: "xlarge",
        label: "Très Grand / Volumineux (+15 kg)",
        arabicLabel: "حجم كبير جداً (+15 كلغ)",
        maxDimensions: "+150 cm / Plusieurs m³",
        description: "Meubles, TV grand format, Palette, Équipement lourd",
        icon: "fa-dolly",
        badgeColor: "badge-purple",
        suggestedMin: 250,
        suggestedMax: 650,
        vehicleRecommended: "Grand Fourgon Transit"
    }
};

// Livreurs certifiés O'liv Maroc
export const INITIAL_DRIVERS = [
    {
        id: "drv_1",
        name: "Youssef Bennani",
        phone: "+212 6 61 45 89 23",
        city: "Casablanca",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        vehicle: "Kangoo Express (Utilitaire)",
        vehicleIcon: "fa-truck-front",
        vehiclePlate: "24-A-78901",
        vehicleCapacity: "3.5 m³ / 650 kg",
        rating: 4.9,
        reviewsCount: 142,
        verifiedCIN: true,
        verifiedPermis: true,
        verifiedAssurance: true,
        onTimeRate: "99.2%",
        tripsCompleted: 142,
        isOnline: true,
        regularRoute: "Casablanca ➔ Rabat (Quotidien)"
    },
    {
        id: "drv_2",
        name: "Amine El Amrani",
        phone: "+212 6 72 11 90 44",
        city: "Rabat",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        vehicle: "Scooter Yamaha NMAX (Rapide)",
        vehicleIcon: "fa-motorcycle",
        vehiclePlate: "1-B-34120",
        vehicleCapacity: "Top Case 45L / 15 kg",
        rating: 4.8,
        reviewsCount: 98,
        verifiedCIN: true,
        verifiedPermis: true,
        verifiedAssurance: true,
        onTimeRate: "98.7%",
        tripsCompleted: 98,
        isOnline: true,
        regularRoute: "Rabat - Salé - Témara"
    },
    {
        id: "drv_3",
        name: "Reda Chraibi",
        phone: "+212 6 63 88 12 05",
        city: "Marrakech",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        vehicle: "Dacia Dokker",
        vehicleIcon: "fa-car-side",
        vehiclePlate: "26-D-55192",
        vehicleCapacity: "2.8 m³ / 500 kg",
        rating: 5.0,
        reviewsCount: 215,
        verifiedCIN: true,
        verifiedPermis: true,
        verifiedAssurance: true,
        onTimeRate: "100%",
        tripsCompleted: 215,
        isOnline: true,
        regularRoute: "Casablanca ➔ Marrakech"
    },
    {
        id: "drv_4",
        name: "Hamza Tazi",
        phone: "+212 6 65 33 44 99",
        city: "Tanger",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
        vehicle: "Fourgon Transit (Gros volume)",
        vehicleIcon: "fa-truck",
        vehiclePlate: "40-A-91823",
        vehicleCapacity: "11 m³ / 1,400 kg",
        rating: 4.7,
        reviewsCount: 76,
        verifiedCIN: true,
        verifiedPermis: true,
        verifiedAssurance: true,
        onTimeRate: "97.5%",
        tripsCompleted: 76,
        isOnline: true,
        regularRoute: "Tanger ➔ Fès / Meknès"
    },
    {
        id: "drv_5",
        name: "Karim Mansouri",
        phone: "+212 6 68 77 12 40",
        city: "Agadir",
        avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
        vehicle: "Kangoo Frigo Isotherme",
        vehicleIcon: "fa-truck-front",
        vehiclePlate: "33-C-49102",
        vehicleCapacity: "3.2 m³ / 600 kg",
        rating: 4.95,
        reviewsCount: 118,
        verifiedCIN: true,
        verifiedPermis: true,
        verifiedAssurance: true,
        onTimeRate: "99.0%",
        tripsCompleted: 118,
        isOnline: true,
        regularRoute: "Agadir ➔ Marrakech ➔ Casa"
    },
    {
        id: "drv_6",
        name: "Adil Berrada",
        phone: "+212 6 64 20 89 55",
        city: "Fès",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
        vehicle: "Peugeot Partner",
        vehicleIcon: "fa-car-side",
        vehiclePlate: "15-B-12844",
        vehicleCapacity: "3.0 m³ / 550 kg",
        rating: 4.85,
        reviewsCount: 84,
        verifiedCIN: true,
        verifiedPermis: true,
        verifiedAssurance: true,
        onTimeRate: "98.5%",
        tripsCompleted: 84,
        isOnline: true,
        regularRoute: "Fès ➔ Meknès ➔ Rabat"
    }
];

// ENSEMBLE COMPLET DE 14 COLIS RÉPARTIS DANS TOUT LE MAROC
export const INITIAL_DELIVERIES = [
    // 1. IN TRANSIT - Live GPS Demo Casa -> Rabat
    {
        id: "col_101",
        trackingNumber: "OLIV-7892-MA",
        clientName: "Mehdi Alami",
        clientPhone: "+212 6 61 12 34 56",
        clientAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
        originCity: "Casablanca",
        originAddress: "Boulevard d'Anfa, Maârif",
        originCoords: { lat: 33.5852, lng: -7.6322 },
        destCity: "Rabat",
        destAddress: "Avenue Annakhil, Hay Riad",
        destCoords: { lat: 33.9682, lng: -6.8778 },
        size: "medium",
        sizeLabel: "Moyen (1 à 5 kg)",
        weight: "3.2 kg",
        dimensions: { length: 45, width: 30, height: 20 },
        itemType: "MacBook Pro M3 & Dossiers confidentiels",
        category: "Électronique & Bureautique",
        packagePhoto: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=300&auto=format&fit=crop&q=80",
        fragile: true,
        urgency: "express",
        budgetSuggested: 120,
        codAmount: 0,
        declaredValue: 2400,
        paymentMethod: "cash",
        recipientName: "Fatima Zahra",
        recipientPhone: "+212 6 62 99 88 77",
        recipientAddressComplement: "Résidence Mahaj Riad, Immeuble 4, Apt 12",
        status: "in_transit",
        assignedDriverId: "drv_1",
        assignedPrice: 110,
        currentGPS: {
            lat: 33.7915,
            lng: -7.2281,
            progressPercent: 58,
            currentSpeed: "82 km/h",
            etaMinutes: 28,
            distanceLeftKm: 34,
            currentStepText: "Sur autoroute A1 vers Rabat (Hauteur de Bouznika)"
        },
        otpCode: "4829",
        createdAt: "Il y a 1 heure",
        checkpoints: [
            { title: "Demande publiée", time: "14:10", done: true, desc: "Annonce validée par le client" },
            { title: "Offre acceptée (Youssef B.)", time: "14:25", done: true, desc: "Tarif fixé à 110 DH Cash en main propre" },
            { title: "Colis pris en charge à Casablanca", time: "14:45", done: true, desc: "Ramassé à Maârif après vérification" },
            { title: "En transit sur Autoroute A1", time: "15:20", done: true, desc: "Vitesse moyenne 82 km/h" },
            { title: "Arrivée & Remise avec code OTP", time: "Estimé 15:55", done: false, desc: "À Rabat Hay Riad" }
        ],
        chatMessages: [
            { sender: "driver", author: "Youssef Bennani", text: "Salam Si Mehdi ! J'ai bien récupéré votre colis au Maârif. Très soigné.", time: "14:48" },
            { sender: "client", author: "Mehdi Alami", text: "Salam Youssef, barakallaho fik. Le destinataire à Hay Riad a le code secret OTP et le cash prêt.", time: "14:50" },
            { sender: "driver", author: "Youssef Bennani", text: "Parfait, je suis sur l'autoroute, arrivée prévue dans 25 minutes incha'Allah.", time: "15:22" }
        ],
        offers: [
            {
                id: "off_1",
                driverId: "drv_1",
                driverName: "Youssef Bennani",
                driverRating: 4.9,
                driverAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
                price: 110,
                initialPrice: 130,
                vehicle: "Kangoo Express (Utilitaire)",
                vehiclePlate: "24-A-78901",
                estimatedDeliveryTime: "Aujourd'hui sous 1h30",
                comment: "Je suis au Maârif, départ direct vers Hay Riad Rabat dans 20 minutes !",
                status: "accepted",
                date: "Il y a 45 min",
                negotiated: true
            },
            {
                id: "off_2",
                driverId: "drv_2",
                driverName: "Amine El Amrani",
                driverRating: 4.8,
                driverAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
                price: 125,
                vehicle: "Scooter Yamaha NMAX",
                vehiclePlate: "1-B-34120",
                estimatedDeliveryTime: "Sous 2h",
                comment: "Livraison rapide en scooter avec coffre sécurisé et imperméable.",
                status: "rejected",
                date: "Il y a 50 min",
                negotiated: false
            }
        ]
    },

    // 2. PENDING OFFERS - Casa -> Marrakech (Artisanat & Textile)
    {
        id: "col_102",
        trackingNumber: "OLIV-6541-MA",
        clientName: "Salma Bennani",
        clientPhone: "+212 6 67 44 22 11",
        clientAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
        originCity: "Casablanca",
        originAddress: "Sidi Maârouf, Nearshore",
        originCoords: { lat: 33.5358, lng: -7.6432 },
        destCity: "Marrakech",
        destAddress: "Guéliz, Avenue Mohammed V",
        destCoords: { lat: 31.6346, lng: -8.0125 },
        size: "large",
        sizeLabel: "Grand (5 à 15 kg)",
        weight: "11.5 kg",
        dimensions: { length: 70, width: 50, height: 40 },
        itemType: "Carton de caftans & maroquinerie de luxe",
        category: "Textile & Artisanat",
        packagePhoto: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=300&auto=format&fit=crop&q=80",
        fragile: false,
        urgency: "normal",
        budgetSuggested: 200,
        codAmount: 650,
        declaredValue: 2800,
        paymentMethod: "cash",
        recipientName: "Karim Tazi",
        recipientPhone: "+212 6 71 33 22 11",
        recipientAddressComplement: "Boutique Artisanat Marrakech N° 14",
        status: "pending_offers",
        assignedDriverId: null,
        assignedPrice: null,
        currentGPS: null,
        otpCode: "7193",
        createdAt: "Il y a 25 minutes",
        checkpoints: [
            { title: "Demande publiée", time: "15:05", done: true, desc: "En attente des offres des transporteurs" }
        ],
        chatMessages: [],
        offers: [
            {
                id: "off_3",
                driverId: "drv_3",
                driverName: "Reda Chraibi",
                driverRating: 5.0,
                driverAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
                price: 180,
                initialPrice: 190,
                vehicle: "Dacia Dokker",
                vehiclePlate: "26-D-55192",
                estimatedDeliveryTime: "Ce soir avant 21h00",
                comment: "Trajet prévu Casa vers Marrakech ce début d'après-midi. Place spacieuse et fermée à clé.",
                status: "pending",
                date: "Il y a 10 min",
                negotiated: false
            },
            {
                id: "off_4",
                driverId: "drv_1",
                driverName: "Youssef Bennani",
                driverRating: 4.9,
                driverAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
                price: 195,
                initialPrice: 200,
                vehicle: "Kangoo Express (Utilitaire)",
                vehiclePlate: "24-A-78901",
                estimatedDeliveryTime: "Demain matin à 10h",
                comment: "Transport direct en utilitaire fermé, encaissement direct en cash.",
                status: "pending",
                date: "Il y a 5 min",
                negotiated: false
            }
        ]
    },

    // 3. PENDING OFFERS - Tanger -> Fès (Documents Juridiques)
    {
        id: "col_103",
        trackingNumber: "OLIV-9302-MA",
        clientName: "Tariq Kabbaj",
        clientPhone: "+212 6 64 55 66 77",
        clientAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
        originCity: "Tanger",
        originAddress: "Tanger Ville, Place des Nations",
        originCoords: { lat: 35.7725, lng: -5.8071 },
        destCity: "Fès",
        destAddress: "Route d'Imouzzer, Fès Ville Nouvelle",
        destCoords: { lat: 34.0044, lng: -4.9922 },
        size: "small",
        sizeLabel: "Petit (< 1 kg)",
        weight: "0.4 kg",
        dimensions: { length: 30, width: 22, height: 3 },
        itemType: "Passeport + Dossier juridique original notarié",
        category: "Documents Légaux",
        packagePhoto: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=300&auto=format&fit=crop&q=80",
        fragile: true,
        urgency: "express",
        budgetSuggested: 90,
        codAmount: 0,
        declaredValue: 5000,
        paymentMethod: "cash",
        recipientName: "Maitre Berrada",
        recipientPhone: "+212 6 63 22 11 00",
        recipientAddressComplement: "Cabinet d'Avocats Berrada, Étage 2",
        status: "pending_offers",
        assignedDriverId: null,
        assignedPrice: null,
        currentGPS: null,
        otpCode: "5512",
        createdAt: "Il y a 40 minutes",
        checkpoints: [
            { title: "Demande publiée", time: "14:45", done: true, desc: "Recherche de transporteur Tanger-Fès" }
        ],
        chatMessages: [],
        offers: [
            {
                id: "off_5",
                driverId: "drv_4",
                driverName: "Hamza Tazi",
                driverRating: 4.7,
                driverAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
                price: 85,
                initialPrice: 90,
                vehicle: "Fourgon Transit",
                vehiclePlate: "40-A-91823",
                estimatedDeliveryTime: "Demain 11h30",
                comment: "Passe par Fès demain matin. Colis conservé dans la cabine avant avec moi.",
                status: "pending",
                date: "Il y a 15 min",
                negotiated: false
            }
        ]
    },

    // 4. DELIVERED - Casa -> Mohammedia (Meubles sculptés)
    {
        id: "col_104",
        trackingNumber: "OLIV-3108-MA",
        clientName: "Nadia Mansouri",
        clientPhone: "+212 6 78 99 00 11",
        clientAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
        originCity: "Casablanca",
        originAddress: "Bourgogne, Bd Zerktouni",
        originCoords: { lat: 33.5930, lng: -7.6439 },
        destCity: "Mohammedia",
        destAddress: "Plage Monica, Mohammedia",
        destCoords: { lat: 33.7022, lng: -7.3711 },
        size: "xlarge",
        sizeLabel: "Très Grand / Volumineux (+15 kg)",
        weight: "35 kg",
        dimensions: { length: 140, width: 80, height: 50 },
        itemType: "Table basse en bois sculpté & 2 tabourets",
        category: "Meubles & Décoration",
        packagePhoto: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=300&auto=format&fit=crop&q=80",
        fragile: true,
        urgency: "normal",
        budgetSuggested: 350,
        codAmount: 0,
        declaredValue: 4500,
        paymentMethod: "cash",
        recipientName: "Hassan Mansouri",
        recipientPhone: "+212 6 61 44 33 22",
        recipientAddressComplement: "Villa Les Palmiers N° 8",
        status: "delivered",
        assignedDriverId: "drv_1",
        assignedPrice: 320,
        currentGPS: {
            lat: 33.7022,
            lng: -7.3711,
            progressPercent: 100,
            currentSpeed: "0 km/h",
            etaMinutes: 0,
            distanceLeftKm: 0,
            currentStepText: "Colis livré avec succès en main propre ! Remise confirmée."
        },
        otpCode: "9941",
        createdAt: "Hier",
        checkpoints: [
            { title: "Demande publiée", time: "Hier 10:00", done: true, desc: "Bourgogne Casablanca" },
            { title: "Livreur assigné (Youssef B.)", time: "Hier 10:30", done: true, desc: "Transport en utilitaire" },
            { title: "Colis chargé et protégé", time: "Hier 11:15", done: true, desc: "Couvertures de protection fournies" },
            { title: "Livré à Mohammedia", time: "Hier 12:40", done: true, desc: "Remise confirmée par OTP #9941 • 320 DH réglés en cash" }
        ],
        chatMessages: [],
        offers: []
    },

    // 5. IN TRANSIT - Live GPS Demo Agadir -> Marrakech (Terroir du Souss)
    {
        id: "col_105",
        trackingNumber: "OLIV-5420-MA",
        clientName: "Laila Idrissi",
        clientPhone: "+212 6 69 88 77 66",
        clientAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
        originCity: "Agadir",
        originAddress: "Talborjt, Boulevard Hassan II",
        originCoords: { lat: 30.4278, lng: -9.5981 },
        destCity: "Marrakech",
        destAddress: "Hivernage, Avenue Mohammed VI",
        destCoords: { lat: 31.6210, lng: -8.0090 },
        size: "medium",
        sizeLabel: "Moyen (1 à 5 kg)",
        weight: "4.8 kg",
        dimensions: { length: 40, width: 30, height: 25 },
        itemType: "Coffret Terroir Souss (Huile d'Argan Bio, Amlou aux amandes & Safran)",
        category: "Alimentation & Terroir",
        packagePhoto: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=300&auto=format&fit=crop&q=80",
        fragile: true,
        urgency: "express",
        budgetSuggested: 150,
        codAmount: 0,
        declaredValue: 1200,
        paymentMethod: "cash",
        recipientName: "Bouchra Bennani",
        recipientPhone: "+212 6 62 11 44 88",
        recipientAddressComplement: "Hôtel & Riad Les Oliviers",
        status: "in_transit",
        assignedDriverId: "drv_3",
        assignedPrice: 140,
        currentGPS: {
            lat: 31.0250,
            lng: -8.7900,
            progressPercent: 62,
            currentSpeed: "78 km/h",
            etaMinutes: 42,
            distanceLeftKm: 58,
            currentStepText: "Sur autoroute A3 vers Marrakech (Col d'Argana)"
        },
        otpCode: "8314",
        createdAt: "Il y a 2 heures",
        checkpoints: [
            { title: "Demande publiée", time: "13:30", done: true, desc: "Agadir Talborjt" },
            { title: "Offre acceptée (Reda Chraibi)", time: "13:50", done: true, desc: "Tarif convenu : 140 DH Cash à la remise" },
            { title: "Ramassage à Agadir", time: "14:15", done: true, desc: "Flacons scellés avec film bulle" },
            { title: "En route sur Autoroute A3", time: "15:00", done: true, desc: "Passage Argana 78 km/h" },
            { title: "Arrivée Marrakech Hivernage", time: "Estimé 16:30", done: false, desc: "Remise directe avec OTP #8314" }
        ],
        chatMessages: [
            { sender: "driver", author: "Reda Chraibi", text: "Salam Lalla Laila, j'ai bien chargé le coffret d'argan, il est bien calé dans le coffre.", time: "14:18" },
            { sender: "client", author: "Laila Idrissi", text: "Chokran bzaf Reda, le destinataire t'attendra à la réception de l'hôtel.", time: "14:22" }
        ],
        offers: [
            {
                id: "off_6",
                driverId: "drv_3",
                driverName: "Reda Chraibi",
                driverRating: 5.0,
                driverAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
                price: 140,
                vehicle: "Dacia Dokker",
                vehiclePlate: "26-D-55192",
                estimatedDeliveryTime: "Aujourd'hui sous 3h",
                comment: "Je quitte Agadir vers Marrakech, trajet direct sans arrêt intermédiaire.",
                status: "accepted",
                date: "Il y a 2h",
                negotiated: true
            }
        ]
    },

    // 6. PENDING OFFERS - Rabat -> Casablanca (Pièces Auto Mécanique)
    {
        id: "col_106",
        trackingNumber: "OLIV-8123-MA",
        clientName: "Mehdi Alami",
        clientPhone: "+212 6 61 12 34 56",
        clientAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
        originCity: "Rabat",
        originAddress: "Agdal, Avenue Fal Ould Oumeir",
        originCoords: { lat: 34.0080, lng: -6.8520 },
        destCity: "Casablanca",
        destAddress: "Gauthier, Rue Jean Jaurès",
        destCoords: { lat: 33.5890, lng: -7.6280 },
        size: "medium",
        sizeLabel: "Moyen (1 à 5 kg)",
        weight: "3.8 kg",
        dimensions: { length: 35, width: 30, height: 20 },
        itemType: "Pompe d'injection Bosch & Kit distribution d'origine",
        category: "Auto & Mécanique",
        packagePhoto: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=300&auto=format&fit=crop&q=80",
        fragile: false,
        urgency: "express",
        budgetSuggested: 90,
        codAmount: 0,
        declaredValue: 3100,
        paymentMethod: "cash",
        recipientName: "Garage Mécanique Moderne",
        recipientPhone: "+212 5 22 45 67 89",
        recipientAddressComplement: "Atelier 12, Rue Jean Jaurès",
        status: "delivered",
        assignedDriverId: null,
        assignedPrice: null,
        currentGPS: null,
        otpCode: "2940",
        createdAt: "Il y a 30 minutes",
        checkpoints: [
            { title: "Demande publiée", time: "15:00", done: true, desc: "Garage en attente de la pièce" }
        ],
        chatMessages: [],
        offers: [
            {
                id: "off_7",
                driverId: "drv_2",
                driverName: "Amine El Amrani",
                driverRating: 4.8,
                driverAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
                price: 80,
                vehicle: "Scooter Yamaha NMAX",
                vehiclePlate: "1-B-34120",
                estimatedDeliveryTime: "Livraison sous 1h15",
                comment: "À Agdal en scooter, départ immédiat vers Casablanca par la route côtière.",
                status: "pending",
                date: "Il y a 20 min",
                negotiated: false
            },
            {
                id: "off_8",
                driverId: "drv_1",
                driverName: "Youssef Bennani",
                driverRating: 4.9,
                driverAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
                price: 90,
                vehicle: "Kangoo Express (Utilitaire)",
                vehiclePlate: "24-A-78901",
                estimatedDeliveryTime: "Fin d'après-midi",
                comment: "Trajet retour vers Casa prévu à 17h, dépôt direct au garage.",
                status: "pending",
                date: "Il y a 10 min",
                negotiated: false
            }
        ]
    },

    // 7. PENDING OFFERS - Marrakech -> Agadir (Poterie artisanale émaillée)
    {
        id: "col_107",
        trackingNumber: "OLIV-2049-MA",
        clientName: "Kenza Benjelloun",
        clientPhone: "+212 6 63 45 90 12",
        clientAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        originCity: "Marrakech",
        originAddress: "Sidi Ghanem, Zone Industrielle",
        originCoords: { lat: 31.6600, lng: -8.0350 },
        destCity: "Agadir",
        destAddress: "Founty, Cité Sonaba",
        destCoords: { lat: 30.4050, lng: -9.5850 },
        size: "large",
        sizeLabel: "Grand (5 à 15 kg)",
        weight: "13.5 kg",
        dimensions: { length: 65, width: 50, height: 45 },
        itemType: "Service complet poterie émaillée & Plats à tajine décorés",
        category: "Artisanat & Décoration",
        packagePhoto: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=300&auto=format&fit=crop&q=80",
        fragile: true,
        urgency: "normal",
        budgetSuggested: 180,
        codAmount: 850,
        declaredValue: 2200,
        paymentMethod: "cash",
        recipientName: "Noureddine Fassi",
        recipientPhone: "+212 6 75 12 34 56",
        recipientAddressComplement: "Villa Les Jardins de Founty",
        status: "pending_offers",
        assignedDriverId: null,
        assignedPrice: null,
        currentGPS: null,
        otpCode: "6102",
        createdAt: "Il y a 45 minutes",
        checkpoints: [
            { title: "Demande publiée", time: "14:40", done: true, desc: "Colis prêt avec papier bulle renforcé" }
        ],
        chatMessages: [],
        offers: [
            {
                id: "off_9",
                driverId: "drv_3",
                driverName: "Reda Chraibi",
                driverRating: 5.0,
                driverAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
                price: 170,
                vehicle: "Dacia Dokker",
                vehiclePlate: "26-D-55192",
                estimatedDeliveryTime: "Ce soir vers 20h30",
                comment: "J'ai des sangles et de la mousse de calage. Garantie aucune casse.",
                status: "pending",
                date: "Il y a 30 min",
                negotiated: false
            }
        ]
    },

    // 8. PENDING OFFERS - Fès -> Rabat (Tapis Beni Ouarain grand format)
    {
        id: "col_108",
        trackingNumber: "OLIV-4761-MA",
        clientName: "Driss Chraibi",
        clientPhone: "+212 6 61 33 22 10",
        clientAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        originCity: "Fès",
        originAddress: "Médina El Bali, Bab Boujloud",
        originCoords: { lat: 34.0620, lng: -4.9820 },
        destCity: "Rabat",
        destAddress: "Souissi, Avenue Mohammed VI",
        destCoords: { lat: 33.9720, lng: -6.8350 },
        size: "xlarge",
        sizeLabel: "Très Grand / Volumineux (+15 kg)",
        weight: "22 kg",
        dimensions: { length: 200, width: 40, height: 40 },
        itemType: "Grand Tapis Beni Ouarain en pure laine vierge (3m x 2m roulé sous housse)",
        category: "Artisanat & Décoration",
        packagePhoto: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=300&auto=format&fit=crop&q=80",
        fragile: false,
        urgency: "normal",
        budgetSuggested: 260,
        codAmount: 0,
        declaredValue: 6500,
        paymentMethod: "cash",
        recipientName: "Ghita Bennani",
        recipientPhone: "+212 6 61 99 22 11",
        recipientAddressComplement: "Villa Les Pins, Rue Beni Mellal",
        status: "pending_offers",
        assignedDriverId: null,
        assignedPrice: null,
        currentGPS: null,
        otpCode: "7419",
        createdAt: "Il y a 1 heure",
        checkpoints: [
            { title: "Demande publiée", time: "14:15", done: true, desc: "Colis roulé étanche" }
        ],
        chatMessages: [],
        offers: [
            {
                id: "off_10",
                driverId: "drv_4",
                driverName: "Hamza Tazi",
                driverRating: 4.7,
                driverAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
                price: 240,
                vehicle: "Fourgon Transit (Gros volume)",
                vehiclePlate: "40-A-91823",
                estimatedDeliveryTime: "Demain après-midi",
                comment: "Fourgon grand gabarit 11m³, place parfaite pour le tapis sans le plier.",
                status: "pending",
                date: "Il y a 40 min",
                negotiated: false
            },
            {
                id: "off_11",
                driverId: "drv_6",
                driverName: "Adil Berrada",
                driverRating: 4.85,
                driverAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
                price: 250,
                vehicle: "Peugeot Partner",
                vehiclePlate: "15-B-12844",
                estimatedDeliveryTime: "Demain matin 9h",
                comment: "Départ régulier de Fès vers Rabat au lever du jour.",
                status: "pending",
                date: "Il y a 15 min",
                negotiated: false
            }
        ]
    },

    // 9. PENDING OFFERS - Casablanca Express Intra-Muros (Médicaments isothermes)
    {
        id: "col_109",
        trackingNumber: "OLIV-9034-MA",
        clientName: "Dr. Souad Senhaji",
        clientPhone: "+212 6 62 70 88 19",
        clientAvatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80",
        originCity: "Casablanca",
        originAddress: "Ain Sebaâ, Boulevard Chefchaouni",
        originCoords: { lat: 33.6080, lng: -7.5320 },
        destCity: "Casablanca",
        destAddress: "Ain Diab, Boulevard de la Corniche",
        destCoords: { lat: 33.5910, lng: -7.6710 },
        size: "small",
        sizeLabel: "Petit (< 1 kg)",
        weight: "0.85 kg",
        dimensions: { length: 25, width: 20, height: 15 },
        itemType: "Échantillons cliniques & Médicaments sous boîte isotherme",
        category: "Santé & Pharmacie",
        packagePhoto: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&auto=format&fit=crop&q=80",
        fragile: true,
        urgency: "express",
        budgetSuggested: 50,
        codAmount: 0,
        declaredValue: 1800,
        paymentMethod: "cash",
        recipientName: "Clinique de la Corniche",
        recipientPhone: "+212 5 22 79 10 20",
        recipientAddressComplement: "Service Laboratoire, RDC",
        status: "pending_offers",
        assignedDriverId: null,
        assignedPrice: null,
        currentGPS: null,
        otpCode: "1058",
        createdAt: "Il y a 15 minutes",
        checkpoints: [
            { title: "Demande publiée", time: "15:20", done: true, desc: "Course urgente Casablanca intra-muros" }
        ],
        chatMessages: [],
        offers: [
            {
                id: "off_12",
                driverId: "drv_2",
                driverName: "Amine El Amrani",
                driverRating: 4.8,
                driverAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
                price: 45,
                vehicle: "Scooter Yamaha NMAX",
                vehiclePlate: "1-B-34120",
                estimatedDeliveryTime: "Sous 35 minutes",
                comment: "Actuellement à Sidi Maârouf, je file récupérer le colis et je livre sous 35 min chrono.",
                status: "pending",
                date: "Il y a 10 min",
                negotiated: false
            }
        ]
    },

    // 10. PENDING OFFERS - Tanger -> Tétouan (Machine expresso pro)
    {
        id: "col_110",
        trackingNumber: "OLIV-1852-MA",
        clientName: "Bilal Naciri",
        clientPhone: "+212 6 61 80 99 23",
        clientAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        originCity: "Tanger",
        originAddress: "Centre Ville, Boulevard Pasteur",
        originCoords: { lat: 35.7760, lng: -5.8110 },
        destCity: "Tétouan",
        destAddress: "Ensanche, Avenue Mohammed V",
        destCoords: { lat: 35.5710, lng: -5.3720 },
        size: "large",
        sizeLabel: "Grand (5 à 15 kg)",
        weight: "9.2 kg",
        dimensions: { length: 55, width: 40, height: 35 },
        itemType: "Machine à café expresso professionnelle & Moulin à grains",
        category: "Électroménager & Café",
        packagePhoto: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=300&auto=format&fit=crop&q=80",
        fragile: true,
        urgency: "normal",
        budgetSuggested: 110,
        codAmount: 1400,
        declaredValue: 3800,
        paymentMethod: "cash",
        recipientName: "Café Miroir Tétouan",
        recipientPhone: "+212 6 63 90 12 34",
        recipientAddressComplement: "Face au Consulat d'Espagne",
        status: "pending_offers",
        assignedDriverId: null,
        assignedPrice: null,
        currentGPS: null,
        otpCode: "4376",
        createdAt: "Il y a 50 minutes",
        checkpoints: [
            { title: "Demande publiée", time: "14:35", done: true, desc: "Tanger Centre" }
        ],
        chatMessages: [],
        offers: [
            {
                id: "off_13",
                driverId: "drv_4",
                driverName: "Hamza Tazi",
                driverRating: 4.7,
                driverAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
                price: 100,
                vehicle: "Fourgon Transit",
                vehiclePlate: "40-A-91823",
                estimatedDeliveryTime: "Aujourd'hui 18h",
                comment: "Passage quotidien par la voie express Tanger-Tétouan, remise propre et cash encaissé.",
                status: "pending",
                date: "Il y a 25 min",
                negotiated: false
            }
        ]
    },

    // 11. DELIVERED - Kenitra -> Rabat (Livres universitaires)
    {
        id: "col_111",
        trackingNumber: "OLIV-6390-MA",
        clientName: "Amina Cherkaoui",
        clientPhone: "+212 6 72 33 55 11",
        clientAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
        originCity: "Kenitra",
        originAddress: "Mimosa, Avenue Diouri",
        originCoords: { lat: 34.2580, lng: -6.5820 },
        destCity: "Rabat",
        destAddress: "Hassan, Rue Patrice Lumumba",
        destCoords: { lat: 34.0190, lng: -6.8320 },
        size: "large",
        sizeLabel: "Grand (5 à 15 kg)",
        weight: "12.8 kg",
        dimensions: { length: 50, width: 40, height: 35 },
        itemType: "Cartons de manuels universitaires & Thèses d'ingénierie",
        category: "Livres & Éducation",
        packagePhoto: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300&auto=format&fit=crop&q=80",
        fragile: false,
        urgency: "normal",
        budgetSuggested: 90,
        codAmount: 0,
        declaredValue: 1200,
        paymentMethod: "cash",
        recipientName: "Youssef Cherkaoui",
        recipientPhone: "+212 6 61 77 11 90",
        recipientAddressComplement: "Résidence Bab Zaer, Apt 4",
        status: "delivered",
        assignedDriverId: "drv_2",
        assignedPrice: 85,
        currentGPS: {
            lat: 34.0190,
            lng: -6.8320,
            progressPercent: 100,
            currentSpeed: "0 km/h",
            etaMinutes: 0,
            distanceLeftKm: 0,
            currentStepText: "Livré en main propre avec succès ! 85 DH encaissés."
        },
        otpCode: "6219",
        createdAt: "Ce matin",
        checkpoints: [
            { title: "Demande publiée", time: "09:30", done: true, desc: "Kenitra Mimosa" },
            { title: "Pris en charge par Amine El Amrani", time: "10:15", done: true, desc: "Vérification cartons" },
            { title: "Trajet autoroute Kenitra-Rabat", time: "10:50", done: true, desc: "Arrivée sans encombre" },
            { title: "Livré à Rabat Hassan", time: "11:35", done: true, desc: "Code OTP #6219 validé • Cash remis en main propre" }
        ],
        chatMessages: [],
        offers: []
    },

    // 12. PENDING OFFERS - Oujda -> Fès (Dattes Majhoul Figuig)
    {
        id: "col_112",
        trackingNumber: "OLIV-7241-MA",
        clientName: "Mounir Badaoui",
        clientPhone: "+212 6 61 55 44 33",
        clientAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
        originCity: "Oujda",
        originAddress: "Al Qods, Boulevard Mohammed V",
        originCoords: { lat: 34.6810, lng: -1.9080 },
        destCity: "Fès",
        destAddress: "Ville Nouvelle, Avenue Hassan II",
        destCoords: { lat: 34.0290, lng: -5.0020 },
        size: "medium",
        sizeLabel: "Moyen (1 à 5 kg)",
        weight: "5.0 kg",
        dimensions: { length: 45, width: 30, height: 15 },
        itemType: "Coffret Dattes Majhoul Premium de Figuig (5 kg calibrées)",
        category: "Alimentation & Terroir",
        packagePhoto: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=300&auto=format&fit=crop&q=80",
        fragile: true,
        urgency: "normal",
        budgetSuggested: 130,
        codAmount: 400,
        declaredValue: 900,
        paymentMethod: "cash",
        recipientName: "Hadj Abdelkader",
        recipientPhone: "+212 6 68 11 22 33",
        recipientAddressComplement: "Résidence Al Wifaq, Apt 8",
        status: "pending_offers",
        assignedDriverId: null,
        assignedPrice: null,
        currentGPS: null,
        otpCode: "8821",
        createdAt: "Il y a 1h10",
        checkpoints: [
            { title: "Demande publiée", time: "14:00", done: true, desc: "Oujda Al Qods" }
        ],
        chatMessages: [],
        offers: [
            {
                id: "off_14",
                driverId: "drv_4",
                driverName: "Hamza Tazi",
                driverRating: 4.7,
                driverAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
                price: 120,
                vehicle: "Fourgon Transit",
                vehiclePlate: "40-A-91823",
                estimatedDeliveryTime: "Ce soir 21h",
                comment: "Passage par Oujda et retour vers l'axe Fès par l'A2.",
                status: "pending",
                date: "Il y a 35 min",
                negotiated: false
            }
        ]
    },

    // 13. PENDING OFFERS - El Jadida -> Casablanca (Sac de golf complet)
    {
        id: "col_113",
        trackingNumber: "OLIV-3819-MA",
        clientName: "Mehdi Alami",
        clientPhone: "+212 6 61 12 34 56",
        clientAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
        originCity: "El Jadida",
        originAddress: "Sidi Bouzid, Route de la Plage",
        originCoords: { lat: 33.2200, lng: -8.5300 },
        destCity: "Casablanca",
        destAddress: "CIL, Boulevard Franklin Roosevelt",
        destCoords: { lat: 33.5780, lng: -7.6520 },
        size: "large",
        sizeLabel: "Grand (5 à 15 kg)",
        weight: "12.0 kg",
        dimensions: { length: 125, width: 35, height: 30 },
        itemType: "Sac de golf complet avec série Callaway & housse de voyage",
        category: "Sport & Loisirs",
        packagePhoto: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=300&auto=format&fit=crop&q=80",
        fragile: true,
        urgency: "normal",
        budgetSuggested: 150,
        codAmount: 0,
        declaredValue: 8000,
        paymentMethod: "cash",
        recipientName: "Taha El Fassi",
        recipientPhone: "+212 6 61 24 56 78",
        recipientAddressComplement: "Villa Les Mimosas N° 12",
        status: "delivered",
        assignedDriverId: null,
        assignedPrice: null,
        currentGPS: null,
        otpCode: "5934",
        createdAt: "Il y a 1 heure",
        checkpoints: [
            { title: "Demande publiée", time: "14:10", done: true, desc: "El Jadida Sidi Bouzid" }
        ],
        chatMessages: [],
        offers: [
            {
                id: "off_15",
                driverId: "drv_1",
                driverName: "Youssef Bennani",
                driverRating: 4.9,
                driverAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
                price: 140,
                vehicle: "Kangoo Express (Utilitaire)",
                vehiclePlate: "24-A-78901",
                estimatedDeliveryTime: "Aujourd'hui 19h",
                comment: "Retour sur Casablanca ce soir par l'A1, dépose directe au CIL.",
                status: "pending",
                date: "Il y a 40 min",
                negotiated: false
            }
        ]
    },

    // 14. IN TRANSIT - Live GPS Demo Tanger -> Casablanca (Composants industriels)
    {
        id: "col_114",
        trackingNumber: "OLIV-8490-MA",
        clientName: "Yassine Bouanani",
        clientPhone: "+212 6 64 12 78 90",
        clientAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        originCity: "Tanger",
        originAddress: "Tanger Free Zone, Gzenaya",
        originCoords: { lat: 35.7200, lng: -5.9100 },
        destCity: "Casablanca",
        destAddress: "Ain Sebaâ, Parc Industriel",
        destCoords: { lat: 33.6120, lng: -7.5250 },
        size: "large",
        sizeLabel: "Grand (5 à 15 kg)",
        weight: "9.8 kg",
        dimensions: { length: 60, width: 45, height: 30 },
        itemType: "Cartes électroniques d'automatisme & Capteurs industriels",
        category: "Industrie & Électronique",
        packagePhoto: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=300&auto=format&fit=crop&q=80",
        fragile: true,
        urgency: "express",
        budgetSuggested: 200,
        codAmount: 0,
        declaredValue: 9500,
        paymentMethod: "cash",
        recipientName: "Atelier Automatisme Casa",
        recipientPhone: "+212 5 22 35 44 11",
        recipientAddressComplement: "Hangar 3B, Voie Principale",
        status: "in_transit",
        assignedDriverId: "drv_4",
        assignedPrice: 190,
        currentGPS: {
            lat: 34.3000,
            lng: -6.5500,
            progressPercent: 54,
            currentSpeed: "90 km/h",
            etaMinutes: 75,
            distanceLeftKm: 120,
            currentStepText: "Sur autoroute A1 vers Casablanca (Hauteur de Kénitra)"
        },
        otpCode: "3971",
        createdAt: "Il y a 3 heures",
        checkpoints: [
            { title: "Demande publiée", time: "12:30", done: true, desc: "Tanger Free Zone" },
            { title: "Offre acceptée (Hamza Tazi)", time: "12:50", done: true, desc: "190 DH convenus Cash à la livraison" },
            { title: "Prise en charge à TFZ", time: "13:15", done: true, desc: "Colis sous emballage antistatique" },
            { title: "En transit A1", time: "14:40", done: true, desc: "Vitesse 90 km/h" },
            { title: "Arrivée Ain Sebaâ", time: "Estimé 16:45", done: false, desc: "Remise avec OTP #3971" }
        ],
        chatMessages: [
            { sender: "driver", author: "Hamza Tazi", text: "Salam Si Yassine, colis pris en charge à TFZ. Tout est bien arrimé.", time: "13:20" },
            { sender: "client", author: "Yassine Bouanani", text: "Parfait Hamza, le responsable de l'atelier à Ain Sebaâ a le cash de 190 DH prêt.", time: "13:25" }
        ],
        offers: [
            {
                id: "off_16",
                driverId: "drv_4",
                driverName: "Hamza Tazi",
                driverRating: 4.7,
                driverAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
                price: 190,
                vehicle: "Fourgon Transit",
                vehiclePlate: "40-A-91823",
                estimatedDeliveryTime: "Aujourd'hui sous 4h",
                comment: "Transport direct Tanger vers Casablanca par autoroute A1.",
                status: "accepted",
                date: "Il y a 3h",
                negotiated: true
            }
        ]
    }
,
    // ==========================================================================
    // EXPEDITIONS E-COMMERCE BOUTIQUE : ANAS TAZI (ATLAS CRAFT & MODE - MAARIF)
    // ==========================================================================
    {
        id: "col_m01",
        trackingNumber: "ATLAS-884-MA",
        clientName: "Anas Tazi",
        clientPhone: "+212 6 62 88 19 04",
        clientAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        storeName: "Atlas Craft & Mode",
        customerName: "Houda Berrada",
        customerPhone: "+212 6 61 77 88 99",
        originCity: "Casablanca",
        originAddress: "Boutique Atlas Craft, Bd Al Massira, Maârif",
        originCoords: { lat: 33.5852, lng: -7.6322 },
        destCity: "Rabat",
        destAddress: "Avenue Fal Ould Oumeir, Agdal",
        destCoords: { lat: 34.0080, lng: -6.8520 },
        packageTitle: "Sac Cuir Camel Premium + Ceinture Artisanale",
        packageDescription: "Commande e-commerce Atlas Craft #AT-884. Paiement Cash à la livraison (COD 780 DH) à récupérer chez la cliente.",
        size: "medium",
        sizeLabel: "Moyen (Colis E-commerce)",
        category: "Mode & Maroquinerie",
        urgency: "express",
        urgencyLabel: "Express (Même jour)",
        budgetSuggested: 45,
        assignedPrice: 45,
        codAmount: 780,
        codStatus: "collected_by_driver",
        otpCode: "5912",
        status: "in_transit",
        createdAt: "Aujourd'hui, 11:30",
        deliveredAt: null,
        driverAssigned: {
            id: "drv_1",
            name: "Youssef Bennani",
            phone: "+212 6 61 45 89 23",
            vehicle: "Kangoo Express",
            vehiclePlate: "24-A-78901",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
            currentLocation: { lat: 33.8200, lng: -7.2100 }
        },
        offers: [
            {
                id: "off_m01",
                driverId: "drv_1",
                driverName: "Youssef Bennani",
                driverPhone: "+212 6 61 45 89 23",
                driverAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
                driverRating: 4.9,
                price: 45,
                vehicle: "Kangoo Express",
                estimatedDeliveryTime: "Aujourd'hui 17:30",
                comment: "Ramassage au Maârif effectué. En route vers Rabat Agdal.",
                status: "accepted"
            }
        ]
    },
    {
        id: "col_m02",
        trackingNumber: "ATLAS-885-MA",
        clientName: "Anas Tazi",
        clientPhone: "+212 6 62 88 19 04",
        clientAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        storeName: "Atlas Craft & Mode",
        customerName: "Karim Tazi",
        customerPhone: "+212 6 63 11 22 33",
        originCity: "Casablanca",
        originAddress: "Boutique Atlas Craft, Maârif",
        originCoords: { lat: 33.5852, lng: -7.6322 },
        destCity: "Marrakech",
        destAddress: "Boulevard Mohammed V, Guéliz",
        destCoords: { lat: 31.6340, lng: -8.0120 },
        packageTitle: "Pack 3 Chemises Lin Artisanales",
        packageDescription: "Commande e-commerce #AT-885. Paiement à la livraison COD 1,250 DH.",
        size: "medium",
        sizeLabel: "Moyen (Colis E-commerce)",
        category: "Mode & Textile",
        urgency: "standard",
        urgencyLabel: "Sous 24h",
        budgetSuggested: 60,
        codAmount: 1250,
        codStatus: "pending_pickup",
        otpCode: "8204",
        status: "pending_offers",
        createdAt: "Aujourd'hui, 09:15",
        offers: [
            {
                id: "off_m02a",
                driverId: "drv_2",
                driverName: "Rachid Amrani",
                driverPhone: "+212 6 62 33 44 55",
                driverAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
                driverRating: 4.85,
                price: 60,
                vehicle: "Berlingo Utilitaire",
                estimatedDeliveryTime: "Demain 11:00",
                comment: "Départ Casa vers Marrakech demain matin à 7h. Colis pris en charge avec soin.",
                status: "pending"
            },
            {
                id: "off_m02b",
                driverId: "drv_3",
                driverName: "Samir Bennani",
                driverPhone: "+212 6 65 99 88 77",
                driverAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
                driverRating: 4.92,
                price: 65,
                vehicle: "Dacia Dokker",
                estimatedDeliveryTime: "Ce soir 20:00",
                comment: "Livraison express dans la soirée à Guéliz.",
                status: "pending"
            }
        ]
    },
    {
        id: "col_m03",
        trackingNumber: "ATLAS-886-MA",
        clientName: "Anas Tazi",
        clientPhone: "+212 6 62 88 19 04",
        clientAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        storeName: "Atlas Craft & Mode",
        customerName: "Nabil Fassi",
        customerPhone: "+212 6 64 22 33 44",
        originCity: "Casablanca",
        originAddress: "Boutique Atlas Craft, Maârif",
        originCoords: { lat: 33.5852, lng: -7.6322 },
        destCity: "Fès",
        destAddress: "Route d'Imouzzer, Narjiss",
        destCoords: { lat: 34.0181, lng: -5.0078 },
        packageTitle: "Babouches Royales Fès (x2 paires cuir cousu main)",
        packageDescription: "Commande e-commerce #AT-886. COD 490 DH à encaisser.",
        size: "small",
        sizeLabel: "Petit Colis",
        category: "Artisanat",
        urgency: "standard",
        urgencyLabel: "Sous 24-48h",
        budgetSuggested: 35,
        codAmount: 490,
        codStatus: "pending_pickup",
        otpCode: "3189",
        status: "pending_offers",
        createdAt: "Hier, 18:40",
        offers: [
            {
                id: "off_m03a",
                driverId: "drv_4",
                driverName: "Hamza Chraibi",
                driverPhone: "+212 6 68 11 22 33",
                driverAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
                driverRating: 4.88,
                price: 35,
                vehicle: "Yamaha NMAX (Top Case)",
                estimatedDeliveryTime: "Demain 14:00",
                comment: "Transport soigné et direct vers Fès.",
                status: "pending"
            }
        ]
    },
    {
        id: "col_m04",
        trackingNumber: "ATLAS-880-MA",
        clientName: "Anas Tazi",
        clientPhone: "+212 6 62 88 19 04",
        clientAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        storeName: "Atlas Craft & Mode",
        customerName: "Zineb Alaoui",
        customerPhone: "+212 6 61 90 80 70",
        originCity: "Casablanca",
        originAddress: "Boutique Atlas Craft, Maârif",
        originCoords: { lat: 33.5852, lng: -7.6322 },
        destCity: "Casablanca",
        destAddress: "Boulevard de la Corniche, Ain Diab",
        destCoords: { lat: 33.5930, lng: -7.6650 },
        packageTitle: "Veste Cuir Agadir Vintage",
        packageDescription: "Commande e-commerce #AT-880. Paiement COD 900 DH encaissé.",
        size: "medium",
        sizeLabel: "Moyen (Colis E-commerce)",
        category: "Mode & Cuir",
        urgency: "express",
        urgencyLabel: "Livré",
        budgetSuggested: 35,
        assignedPrice: 35,
        codAmount: 900,
        codStatus: "cashed_by_merchant",
        otpCode: "4471",
        status: "delivered",
        createdAt: "Il y a 2 jours",
        deliveredAt: "Hier à 16:45",
        driverAssigned: {
            id: "drv_5",
            name: "Omar Tazi",
            phone: "+212 6 67 12 34 56",
            vehicle: "Scooter SH 125",
            vehiclePlate: "1-A-45678",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
        },
        offers: []
    }
,
    // ==========================================================================
    // HISTORIQUE DES COURSES LIVRÉES : YOUSSEF BENNANI (LIVREUR)
    // ==========================================================================
    {
        id: "col_drv_h01",
        trackingNumber: "OLIV-9041-MA",
        clientName: "Karim Benani",
        clientPhone: "+212 6 61 33 44 55",
        clientAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        originCity: "Casablanca",
        originAddress: "Maârif, Rue Jean Jaurès",
        originCoords: { lat: 33.5852, lng: -7.6322 },
        destCity: "Mohammedia",
        destAddress: "Boulevard Hassan II, Parc",
        destCoords: { lat: 33.6866, lng: -7.3829 },
        packageTitle: "Équipements Audio & Accessoires Studio",
        packageDescription: "Livraison express de matériel audio fragile.",
        size: "medium",
        sizeLabel: "Moyen (1 à 5 kg)",
        category: "Électronique",
        urgency: "express",
        urgencyLabel: "Livré",
        budgetSuggested: 75,
        assignedPrice: 75,
        status: "delivered",
        deliveredAt: "Hier à 17:30",
        assignedDriverId: "drv_1",
        driverAssigned: {
            id: "drv_1",
            name: "Youssef Bennani",
            phone: "+212 6 61 45 89 23",
            vehicle: "Kangoo Express",
            vehiclePlate: "24-A-78901",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
        },
        otpCode: "4819",
        offers: []
    },
    {
        id: "col_drv_h02",
        trackingNumber: "OLIV-7512-MA",
        clientName: "Amina Tazi",
        clientPhone: "+212 6 62 11 22 33",
        clientAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
        originCity: "Casablanca",
        originAddress: "Sidi Maârouf, Nearshore",
        originCoords: { lat: 33.5358, lng: -7.6432 },
        destCity: "Rabat",
        destAddress: "Avenue Annakhil, Hay Riad",
        destCoords: { lat: 34.0080, lng: -6.8520 },
        packageTitle: "Dossiers d'Architecture & Plans Techniques",
        packageDescription: "Documents confidentiels remis en main propre.",
        size: "small",
        sizeLabel: "Petit (Document)",
        category: "Documents",
        urgency: "express",
        urgencyLabel: "Livré",
        budgetSuggested: 120,
        assignedPrice: 120,
        status: "delivered",
        deliveredAt: "Il y a 2 jours",
        assignedDriverId: "drv_1",
        driverAssigned: {
            id: "drv_1",
            name: "Youssef Bennani",
            phone: "+212 6 61 45 89 23",
            vehicle: "Kangoo Express",
            vehiclePlate: "24-A-78901",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
        },
        otpCode: "6302",
        offers: []
    },
    {
        id: "col_drv_h03",
        trackingNumber: "OLIV-6289-MA",
        clientName: "Hassan Idrissi",
        clientPhone: "+212 6 63 77 88 99",
        clientAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        originCity: "Casablanca",
        originAddress: "Ain Sebaâ, Zone Industrielle",
        originCoords: { lat: 33.6080, lng: -7.5320 },
        destCity: "Marrakech",
        destAddress: "Sidi Ghanem, Zone Industrielle",
        destCoords: { lat: 31.6600, lng: -8.0350 },
        packageTitle: "Pièces Détachées Moto Express",
        packageDescription: "Acheminement rapide autoroutier.",
        size: "large",
        sizeLabel: "Grand Colis (10 kg)",
        category: "Mécanique",
        urgency: "standard",
        urgencyLabel: "Livré",
        budgetSuggested: 240,
        assignedPrice: 240,
        status: "delivered",
        deliveredAt: "Il y a 3 jours",
        assignedDriverId: "drv_1",
        driverAssigned: {
            id: "drv_1",
            name: "Youssef Bennani",
            phone: "+212 6 61 45 89 23",
            vehicle: "Kangoo Express",
            vehiclePlate: "24-A-78901",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
        },
        otpCode: "9174",
        offers: []
    },
    // ==========================================================================
    // HISTORIQUE DES VENTES LIVRÉES : ANAS TAZI (ATLAS CRAFT & MODE)
    // ==========================================================================
    {
        id: "col_m05",
        trackingNumber: "ATLAS-875-MA",
        clientName: "Anas Tazi",
        clientPhone: "+212 6 62 88 19 04",
        clientAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        storeName: "Atlas Craft & Mode",
        customerName: "Mme Leila Benmansour",
        customerPhone: "+212 6 61 44 55 66",
        originCity: "Casablanca",
        originAddress: "Boutique Atlas Craft, Maârif",
        originCoords: { lat: 33.5852, lng: -7.6322 },
        destCity: "Rabat",
        destAddress: "Avenue Mohammed VI, Souissi",
        destCoords: { lat: 34.0080, lng: -6.8520 },
        packageTitle: "Ensemble Maroquinerie Cuir & Pochette Soirée",
        packageDescription: "Commande e-commerce #AT-875. COD 1,100 DH encaissé.",
        size: "medium",
        sizeLabel: "Moyen (Colis E-commerce)",
        category: "Mode & Cuir",
        urgency: "express",
        urgencyLabel: "Livré",
        budgetSuggested: 50,
        assignedPrice: 50,
        codAmount: 1100,
        codStatus: "cashed_by_merchant",
        otpCode: "7412",
        status: "delivered",
        createdAt: "Il y a 3 jours",
        deliveredAt: "Il y a 2 jours à 15:20",
        driverAssigned: {
            id: "drv_1",
            name: "Youssef Bennani",
            phone: "+212 6 61 45 89 23",
            vehicle: "Kangoo Express",
            vehiclePlate: "24-A-78901",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
        },
        offers: []
    }
];

// Normalisation automatique des champs packageTitle et itemType pour tous les colis
INITIAL_DELIVERIES.forEach(d => {
    if (!d.packageTitle && d.itemType) d.packageTitle = d.itemType;
    if (!d.itemType && d.packageTitle) d.itemType = d.packageTitle;
});

// Profil par défaut du Client (Conforme v3.0 - Logistique à la demande pure)
export const DEFAULT_USER = {
    id: "usr_client_default",
    name: "Mehdi Alami",
    phone: "+212 6 61 12 34 56",
    email: "mehdi.alami@email.ma",
    role: "client",
    city: "Casablanca",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
    rating: 4.95,
    deliveriesCount: 8
};

// 1. Types de demandes uniques autorisés (Cahier des charges v3.0 - Section 5)
export const DEMAND_TYPES = {
    colis: {
        id: "colis",
        label: "Colis standard",
        arabicLabel: "طرد عادي",
        description: "Colis de particulier ou e-commerçant (vêtements, tech, objets)",
        icon: "fa-box",
        badgeColor: "bg-emerald-100 text-emerald-800"
    },
    document: {
        id: "document",
        label: "Document confidentiel",
        arabicLabel: "وثيقة سرية",
        description: "Contrat, dossier légal, pli urgent (remise en main propre + OTP obligatoire)",
        icon: "fa-envelope-open-text",
        badgeColor: "bg-blue-100 text-blue-800"
    },
    commande_commercant: {
        id: "commande_commercant",
        label: "Commande Commerçant / Restaurant",
        arabicLabel: "طلبية متجر أو مطعم",
        description: "Préparée par restaurant, boutique, pharmacie (bouton « Prête », consigne spéciale)",
        icon: "fa-store",
        badgeColor: "bg-purple-100 text-purple-800"
    },
    retour: {
        id: "retour",
        label: "Retour / Aller-retour",
        arabicLabel: "إرجاع إلى نقطة الانطلاق",
        description: "Retour d'un colis ou échange au point de collecte initial",
        icon: "fa-arrow-rotate-left",
        badgeColor: "bg-amber-100 text-amber-800"
    }
};

// 2. Véhicules et Grille tarifaire officielle (Cahier des charges v3.0 - Sections 9.2, 19.2, 19.3)
export const VEHICLE_CONFIGS = {
    eco: {
        id: 'eco',
        label: 'ECO (Vélo)',
        fullLabel: 'ECO — Coursier Vélo',
        icon: 'fa-bicycle',
        badge: 'Éco-responsable',
        minPrice: 10,
        includedKm: 2,
        coefX: 2.0, // 2 DH / km supplémentaire au-delà de 2 km
        maxRecommendedKm: 8,
        description: 'Économique, petits colis & plis (< 5 kg)',
        capacity: 'Petit sachet / sac à dos'
    },
    moto: {
        id: 'moto',
        label: 'MOTO (Express)',
        fullLabel: 'MOTO — Coursier Scooter',
        icon: 'fa-motorcycle',
        badge: 'Le plus rapide',
        minPrice: 15,
        includedKm: 2,
        coefX: 2.5, // 2.50 DH / km supplémentaire au-delà de 2 km
        maxRecommendedKm: 25,
        description: 'Rapide, agile dans les embouteillages urbains',
        capacity: 'Top-case ou carton moyen (jusqu\'à 10 kg)'
    },
    auto: {
        id: 'auto',
        label: 'AUTO (Volume)',
        fullLabel: 'AUTO — Berline / Break',
        icon: 'fa-car',
        badge: 'Gros coffre',
        minPrice: 25,
        includedKm: 2,
        // AUTO par tranches : 25 DH (0-2 km), +2.50 DH/km (2-4 km), +5 DH/km (> 4 km)
        description: 'Cartons volumineux, plusieurs colis ou matériel fragile',
        capacity: 'Coffre auto (jusqu\'à 80 kg)'
    },
    pro: {
        id: 'pro',
        label: 'PRO (Utilitaire)',
        fullLabel: 'PRO — Grand Fourgon',
        icon: 'fa-truck-front',
        badge: 'Sur Devis',
        isQuote: true,
        minPrice: 150,
        description: 'Meubles, palettes, déménagement léger (+150 kg)',
        capacity: 'Plusieurs m³ / Palettes'
    },
    // Rétrocompatibilité alias
    velo: {
        id: 'eco',
        label: 'ECO (Vélo)',
        fullLabel: 'ECO — Coursier Vélo',
        icon: 'fa-bicycle',
        minPrice: 10
    },
    voiture: {
        id: 'auto',
        label: 'AUTO (Volume)',
        fullLabel: 'AUTO — Berline / Break',
        icon: 'fa-car',
        minPrice: 25
    }
};

// 3. Options payantes officielles (Section 9.4)
export const PAID_OPTIONS = {
    express: {
        id: 'express',
        label: 'Course Express Prioritaire',
        price: 5,
        description: 'Priorité absolue de matching et coursier dédié immédiat'
    },
    creneau_garanti: {
        id: 'creneau_garanti',
        label: 'Créneau horaire strict garanti',
        price: 5,
        description: 'Livraison dans une fenêtre précise de 30 minutes'
    },
    attente_prolongee: {
        id: 'attente_prolongee',
        label: 'Attente coursier > 10 min',
        price: 5,
        description: '5 DH par tranche de 10 min (intégralement reversée au livreur)'
    },
    arret_supplementaire: {
        id: 'arret_supplementaire',
        label: 'Arrêt intermédiaire (+1 étape)',
        price: 5,
        description: 'Dépôt intermédiaire rapide sur le même itinéraire'
    }
};

// 4. Frais de service de la plateforme (Section 9.3)
export const SERVICE_FEES = {
    standard: 3, // 3 DH fixe transparent
    express: 5,  // 5 DH si livraison express
    pro_subscription: 1 // Réduit pour les abonnés pro (0 à 2 DH)
};

// 5. Abonnements professionnels mensuels B2B (Section 9.6)
export const B2B_SUBSCRIPTION_PLANS = [
    {
        id: 'start_20',
        name: 'START 20',
        priceMonthly: 220,
        includedEcoDeliveries: 20,
        maxKmPerDelivery: 2,
        effectiveCostPerDelivery: 11,
        serviceFee: 1,
        description: 'Idéal pour petite boutique de quartier ou cabinet'
    },
    {
        id: 'business_50',
        name: 'BUSINESS 50',
        priceMonthly: 475,
        includedEcoDeliveries: 50,
        maxKmPerDelivery: 2,
        effectiveCostPerDelivery: 9.5,
        serviceFee: 0,
        popular: true,
        description: 'Parfait pour restaurant ou e-commerçant régulier'
    },
    {
        id: 'pro_100',
        name: 'PRO 100',
        priceMonthly: 850,
        includedEcoDeliveries: 100,
        maxKmPerDelivery: 2,
        effectiveCostPerDelivery: 8.5,
        serviceFee: 0,
        description: 'Grand volume e-commerce avec intégration prioritaire'
    },
    {
        id: 'mix_100',
        name: 'MIX 100 (ECO + MOTO)',
        priceMonthly: 1100,
        includedEcoDeliveries: 100,
        maxKmPerDelivery: 5,
        effectiveCostPerDelivery: 11,
        serviceFee: 0,
        description: 'Flotte mixte vélo & scooter pour toute l\'agglomération'
    }
];

// 6. Moteur de calcul tarifaire officiel O'liv v3.0 (Section 19.3 & 19.8)
export function calculateV3DeliveryPrice({
    vehicleId = 'moto',
    distanceKm = 2.5,
    isExpress = false,
    selectedOptions = [],
    isProSubscriber = false
}) {
    const dist = Math.max(0.5, Number(distanceKm) || 2);
    let deliveryPrice = 15; // fallback MOTO

    // Calcul du prix de la course pure selon le véhicule
    if (vehicleId === 'eco' || vehicleId === 'velo') {
        // Formule ECO : P = 10 + max(0, D - 2) * 2
        deliveryPrice = 10 + Math.max(0, dist - 2) * 2;
    } else if (vehicleId === 'moto') {
        // Formule MOTO : P = 15 + max(0, D - 2) * 2.5
        deliveryPrice = 15 + Math.max(0, dist - 2) * 2.5;
    } else if (vehicleId === 'auto' || vehicleId === 'voiture') {
        // Formule AUTO par tranches :
        // D <= 2 : 25 DH
        // 2 < D <= 4 : 25 + (D - 2) * 2.5
        // D > 4 : 30 + (D - 4) * 5
        if (dist <= 2) {
            deliveryPrice = 25;
        } else if (dist <= 4) {
            deliveryPrice = 25 + (dist - 2) * 2.5;
        } else {
            deliveryPrice = 30 + (dist - 4) * 5;
        }
    } else if (vehicleId === 'pro') {
        deliveryPrice = 150 + Math.max(0, dist - 2) * 10;
    }

    // Arrondi au 0.50 DH supérieur (Règle section 19.13)
    deliveryPrice = Math.ceil(deliveryPrice * 2) / 2;

    // Frais de service O'liv distincts (Règle inviolable n°3)
    let serviceFee = isExpress ? SERVICE_FEES.express : (isProSubscriber ? SERVICE_FEES.pro_subscription : SERVICE_FEES.standard);

    // Calcul des options payantes choisies
    let optionsTotal = 0;
    if (Array.isArray(selectedOptions)) {
        selectedOptions.forEach(optId => {
            if (PAID_OPTIONS[optId]) {
                optionsTotal += PAID_OPTIONS[optId].price;
            }
        });
    }
    if (isExpress && !selectedOptions.includes('express')) {
        optionsTotal += PAID_OPTIONS.express.price;
    }

    // Total Client
    const totalClient = deliveryPrice + serviceFee + optionsTotal;

    // Répartition financière conforme section 19.7
    // Livreur perçoit 70% du prix de livraison + options d'attente/arrêts
    const driverGain = Math.round((deliveryPrice * 0.70 + (selectedOptions.includes('attente_prolongee') ? 5 : 0)) * 2) / 2;
    // O'liv perçoit 30% de commission + frais de service
    const olivCommission = Math.round((deliveryPrice - driverGain) * 2) / 2;
    // Marge contributive nette O'liv (après réserve support 1 DH)
    const olivMargin = Math.round((olivCommission + serviceFee - 1) * 2) / 2;

    return {
        distanceKm: Math.round(dist * 10) / 10,
        vehicleId,
        deliveryPrice,
        serviceFee,
        optionsTotal,
        totalClient,
        driverGain,
        olivCommission,
        olivMargin
    };
}

// 7. Statuts de commande normalisés (Section 8)
export const ORDER_STATUSES = {
    brouillon: { id: "brouillon", label: "Brouillon", color: "bg-slate-100 text-slate-700" },
    confirmee: { id: "confirmee", label: "Recherche de livreur", color: "bg-blue-100 text-blue-800" },
    offre_envoyee: { id: "offre_envoyee", label: "Offre proposée", color: "bg-amber-100 text-amber-800" },
    acceptee: { id: "acceptee", label: "Livreur engagé", color: "bg-indigo-100 text-indigo-800" },
    en_route_collecte: { id: "en_route_collecte", label: "En route vers collecte", color: "bg-amber-100 text-amber-900" },
    collectee: { id: "collectee", label: "Colis collecté", color: "bg-cyan-100 text-cyan-800" },
    en_livraison: { id: "en_livraison", label: "En cours d'acheminement", color: "bg-emerald-100 text-emerald-800" },
    livree: { id: "livree", label: "Livré (Validé OTP)", color: "bg-emerald-600 text-white" },
    cloturee: { id: "cloturee", label: "Course clôturée", color: "bg-slate-900 text-white" },
    incident: { id: "incident", label: "Incident / Échec", color: "bg-rose-100 text-rose-800" }
};
