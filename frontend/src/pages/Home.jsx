// src/Home.jsx
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import Navbar from "@/components/tailwind-style/nav-menu";
import { CardDemo } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/ui/serviceCard";
import { BlogCard } from "@/components/ui/blogCard";
import { useEffect, useState } from "react";
// import { Box, Text, Input, Link } from "@chakra-ui/react";
import React from "react";
function Home() {
    const [email, setEmail] = useState("");

    const handleSubmit = () => {
        alert(`Subscribed with email: ${email}`);
    };
    useEffect(() => {
        // Define the event handler function
        const handleFaqToggle = (event) => {
            const button = event.target;
            const faqItem = button.closest(".faq-item");
            faqItem.classList.toggle("active");
        };

        // Add event listeners for FAQ toggle
        const faqButtons = document.querySelectorAll(".faq-toggle");

        faqButtons.forEach((button) => {
            button.addEventListener("click", handleFaqToggle);
        });

        // Cleanup function to remove event listeners when the component unmounts
        return () => {
            faqButtons.forEach((button) => {
                button.removeEventListener("click", handleFaqToggle);
            });
        };
    }, []);
    return (
        <div className="flex flex-col space-between">
            <Navbar />
            <Carousel className="relative h-[500px] md:h-[600px]">
                <CarouselContent className="w-full h-full">
                    <CarouselItem className="w-full flex justify-center h-[500px] md:h-[600px]">
                        <img
                            src="/carouselImg1.jpg"
                            alt="img fleurs violettes"
                            className="w-full h-full object-cover"
                        />
                    </CarouselItem>
                    <CarouselItem>
                        <img
                            src="/carouselImg1.jpg"
                            alt="img fleurs violettes"
                            className="w-full h-auto  max-h-[500px] object-cover"
                        />
                    </CarouselItem>
                    <CarouselItem>
                        <img
                            src="/carouselImg1.jpg"
                            alt="img fleurs violettes"
                            className="w-full h-auto  max-h-[500px] object-cover"
                        />
                    </CarouselItem>
                </CarouselContent>
                <CarouselPrevious className="absolute top-1/2 -translate-y-1 left-4 z-10 w-10 h-10 rounded-full  text-white flex items-center justify-center hover:bg-violet-800" />
                <CarouselNext className="absolute top-1/2 -translate-y-1 right-8 z-10 w-10 h-10 rounded-full  text-white flex items-center justify-center hover:bg-violet-800" />
            </Carousel>
            <div className="relative w-full h-full flex flex-col mt-4">
                <div
                    className="relative w-full h-full "
                    style={{ backgroundColor: "var(--violet-bgrd)" }}
                >
                    <h1 className="text-2xl text-white font-serif text-center my-6">
                        NOS TOP VENTES
                    </h1>
                    <div className="flex space-x-4 justify-around px-3">
                        <CardDemo
                            title="BELLISSIMA"
                            desc="Livraison des demain"
                            price="590  MAD"
                            nameImg="FLOWERS BOUQUET 1.jpg"
                        />
                        <CardDemo
                            title="ORCHIDEE"
                            desc="Livraison des demain"
                            price="356 MAD"
                            nameImg="FLOWERS BOUQUET 3.webp"
                        />
                        <CardDemo
                            title="PASTEUR DE FLEUR"
                            desc="Livraison des demain"
                            price="645 MAD"
                            nameImg="FLOWERS BOUQUET 4.jpg"
                        />
                    </div>
                </div>
                {/* voir collection */}
                <div className="flex flex-wrap items-center gap-2 md:flex-row justify-center my-4">
                    <Button
                        className={"text-white rounded-90  p-4"}
                        style={{ backgroundColor: "var(--violet-bgrd )" }}
                    >
                        VOIR LA COLLECTION
                    </Button>
                </div>
            </div>
            {/* services div */}
            <div className="   relative h-full   w-full     flex flex-row  justify-around   space-x-1 x-2 mt-3">
                <ServiceCard
                    desc="27 ans d'expertise dans la livraison de fleurs"
                    nameImg="img1services.png"
                />{" "}
                <ServiceCard
                    desc="Livraison 7 jours/7 365 jours/an"
                    nameImg="img2services.png"
                />
                <ServiceCard
                    desc="Livraison rapide en 4h"
                    nameImg="img3services.png"
                />{" "}
                <ServiceCard
                    desc="Des fleurs pour toutes les occasions"
                    nameImg="img4services.png"
                />{" "}
                <ServiceCard
                    desc="Fraicheur des végétaux garantie"
                    nameImg="img5services.png"
                />
            </div>
            {/* intro sur flowerista */}
            <div className="relative h-full w-full flex  justify-center py-4 bg-cover bg-center bg-[url('floweristaIntro.jpeg')] ">
                {/* <div className="flex w-[60%]  h-[70%] border border-black h-full"> */}
                <div className="bg-white flex  flex-col w-[60%]  h-[70%] border border-black h-full p-8 rounded-lg  mx-4 ">
                    <h1 className="text-3xl font-medium text-purple-600 mb-4 text-center">
                        FLOWERISTA: L'ÉLÉGANCE FLORALE AU CŒUR DE VOS INSTANTS
                        PRÉCIEUX
                    </h1>
                    <p className="text-lg text-gray-700 mb-6">
                        Plus de 10 ans de passion florale au service de vos
                        émotions, partout au Maroc. Des bouquets frais et
                        soignés pour embellir vos moments précieux. Grâce à
                        notre réseau de fleuristes partenaires dans toutes les
                        régions du Royaume, nous assurons une livraison rapide
                        et fiable, 7 jours sur 7. Anniversaire, naissance,
                        mariage, hommage ou simple geste du cœur… Faites
                        confiance à notre savoir-faire pour fleurir chaque
                        moment important de votre vie.
                    </p>
                    <a
                        href="#"
                        className="relative w-[31%] top-2  left-1/2 transform -translate-x-1/2 px-6 py-3 bg-purple-600 text-white font-semibold rounded-full hover:bg-purple-700 transition duration-300"
                    >
                        QUI SOMMES-NOUS ?
                    </a>
                </div>
                {/* </div> */}
            </div>
            {/* blog section */}
            <div className="relative w-full h-full flex flex-col mt-4">
                <div
                    className="relative w-full h-full "
                    style={{ backgroundColor: "var(--violet-bgrd)" }}
                >
                    <h1 className="text-2xl text-white font-serif text-center  my-6">
                        LE BLOG FLOWERISTA
                    </h1>
                    <h6 className="text-2xl text-white px-6 font-serif text-center my-6">
                        Découvrez nos conseils, astuces et tendances florales
                        sur notre blog parfumé ! Pour entretenir vos bouquets et
                        explorer le langage des fleurs.
                    </h6>
                    <div className="flex space-x-4 justify-around px-3">
                        <BlogCard
                            title="LIRE L’ARTICLE"
                            desc="Comment entretenir un bouquet pour le faire durer plus longtemps ?"
                            nameImg="FLOWERS BOUQUET 1.jpg"
                        />
                        <BlogCard
                            title="LIRE L’ARTICLE"
                            desc="Quelle fleur offrir pour un anniversaire ?"
                            nameImg="FLOWERS BOUQUET 3.webp"
                        />
                        <BlogCard
                            title="LIRE L’ARTICLE"
                            desc="Quel bouquet pour féliciter une promotion ou un succès ?"
                            nameImg="FLOWERS BOUQUET 4.jpg"
                        />
                    </div>
                </div>
                {/* voir collection */}
                <div className="flex flex-wrap items-center gap-2 md:flex-row justify-center my-4">
                    <Button
                        className={"text-white rounded-90  p-4"}
                        style={{ backgroundColor: "var(--violet-bgrd )" }}
                    >
                        VOIR TOUS LES ARTICLES
                    </Button>
                </div>
            </div>
            {/* faqs section */}
            <div className="faq-container">
                <h2 className="faq-title">FAQS</h2>

                <div className="faq-item">
                    <div className="faq-header">
                        <span className="faq-question">
                            Est-ce que je peux personnaliser un bouquet avant de
                            le commander ?
                        </span>
                        <button className="faq-toggle">+</button>
                    </div>
                    <div className="faq-answer">
                        <p>
                            Oui, chez Flowerista, nous offrons la possibilité de
                            personnaliser vos bouquets selon vos préférences.
                            Vous pouvez choisir parmi une variété de fleurs, de
                            couleurs et de styles pour créer le bouquet parfait
                            pour chaque occasion. Il suffit d'ajouter des
                            instructions spécifiques lors de la commande.
                        </p>
                    </div>
                </div>

                <div className="faq-item">
                    <div className="faq-header">
                        <span className="faq-question">
                            Comment Flowerista gère-t-elle la livraison des
                            fleurs ?
                        </span>
                        <button className="faq-toggle">+</button>
                    </div>
                    <div className="faq-answer">
                        <p>
                            Nous assurons une livraison rapide grâce à notre
                            réseau de fleuristes et de partenaires de livraison
                            fiables.
                        </p>
                    </div>
                </div>

                <div className="faq-item">
                    <div className="faq-header">
                        <span className="faq-question">
                            Quels types de fleurs sont disponibles ?
                        </span>
                        <button className="faq-toggle">+</button>
                    </div>
                    <div className="faq-answer">
                        <p>
                            Nous proposons une variété de fleurs, notamment des
                            roses, des lys, des marguerites et bien plus encore
                            pour toutes les occasions.
                        </p>
                    </div>
                </div>

                <div className="faq-item">
                    <div className="faq-header">
                        <span className="faq-question">
                            Puis-je suivre la livraison de mes fleurs ?
                        </span>
                        <button className="faq-toggle">+</button>
                    </div>
                    <div className="faq-answer">
                        <p>
                            Oui, vous pouvez suivre votre livraison en temps
                            réel grâce à notre système de suivi des livraisons
                            Flowerista.
                        </p>
                    </div>
                </div>
            </div>
            {/* reviews section */}
            <div className="reviews-section">
                <h2>Ce que nos clients disent</h2>
                <div className="carousel">
                    <button className="carousel-button prev">&#8592;</button>
                    <div className="carousel-items">
                        <div className="review">
                            <div className="user-info">
                                <img
                                    src="flowerista reviews photo.jpg"
                                    alt="User Image"
                                    className="user-avatar"
                                />
                                <p className="user-name">Leila20</p>
                            </div>
                            <p className="review-text">
                                Première commande chez ce fleuriste, ce ne sera
                                certainement pas la dernière ! Le bouquet que
                                j'ai fait livrer pour l'anniversaire de ma femme
                                était magnifique.
                            </p>
                            {/* photos of flowers review */}
                            <div className="relative flex flex-row gap-x-4 overflow-hidden">
                                <img
                                    src="FLOWERS BOUQUET 1.jpg"
                                    alt="Flower"
                                    className="review-image"
                                />
                                <img
                                    src="FLOWERS BOUQUET 1.jpg"
                                    alt="Flower"
                                    className="review-image"
                                />
                            </div>
                        </div>
                        <div className="review">
                            <div className="user-info">
                                <img
                                    src="flowerista reviews photo.jpg"
                                    alt="User Image"
                                    className="user-avatar"
                                />
                                <p className="user-name">Ali09</p>
                            </div>
                            <p className="review-text">
                                J'ai commandé un bouquet pour ma sœur à
                                l'occasion de la naissance de son bébé. Le
                                bouquet était sublime, très bien présenté avec
                                des fleurs fraîches et un parfum délicat.
                            </p>
                            <img
                                src="FLOWERS BOUQUET 1.jpg"
                                alt="Flower"
                                className="review-image"
                            />
                        </div>
                        <div className="review">
                            <div className="user-info">
                                <img
                                    src="flowerista reviews photo.jpg"
                                    alt="User Image"
                                    className="user-avatar"
                                />
                                <p className="user-name">Karima26</p>
                            </div>
                            <p className="review-text">
                                J'ai commandé un bouquet pour l'anniversaire de
                                ma mère, et il était absolument magnifique ! Les
                                fleurs fraîches, bien présentées et livrées à
                                temps. Un vrai coup de cœur ❤️.{" "}
                            </p>
                        </div>
                    </div>
                    <button className="carousel-button next">&#8594;</button>
                </div>
            </div>
            {/* form section contact */}
            <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
                <h2 className="text-3xl text-purple-600 text-center mb-4">
                    QUESTIONS ?
                </h2>
                <p className="text-lg text-purple-400 text-center mb-6">
                    We’d love to hear from you !
                </p>

                <form className="space-y-4">
                    <div>
                        <label
                            htmlFor="name"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Full Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="John Doe"
                            className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                            required
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Email *
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="example@example.com"
                            className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                            required
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="message"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Message
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows="4"
                            placeholder="Your message here..."
                            className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                            required
                        ></textarea>
                    </div>

                    <div className="text-sm text-gray-600 text-center mt-4">
                        <p>
                            You may receive marketing and promotional materials.
                            Contact the merchant for their privacy practices.
                        </p>
                    </div>

                    {/* <!-- reCAPTCHA (optional) -->
        <div className="flex justify-center mt-4">
            <div className="g-recaptcha" data-sitekey="your-site-key"></div>
        </div> */}

                    <div className="text-center mt-4">
                        <button
                            type="submit"
                            className="px-6 py-3 text-white bg-purple-600 rounded-full hover:bg-purple-700 transition duration-300"
                        >
                            SEND
                        </button>
                    </div>
                </form>
                {/* recapatcha */}
                <div className="text-center mt-4 text-sm text-gray-500">
                    <p>
                        This form is protected by reCAPTCHA and the Google{" "}
                        <a href="#" className="text-purple-600">
                            Privacy Policy
                        </a>{" "}
                        and{" "}
                        <a href="#" className="text-purple-600">
                            Terms of Service
                        </a>{" "}
                        apply.
                    </p>
                </div>
            </div>
            {/* footer */}
            <div className="newsletter-container ">
                <h2>Inscrivez-vous à notre newsletter</h2>
                <p>-50 DH sur votre 1ère commande</p>
                <p className="description-text">
                    Flowerista collecte votre email pour vous adresser des
                    communications...
                </p>

                <input
                    type="email"
                    placeholder="Adresse Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="email-input"
                />
                <button className="subscribe-button" onClick={handleSubmit}>
                    Valider mon inscription
                </button>

                <p className="unsubscribe-text">
                    Vous pouvez vous désinscrire à tout moment.
                </p>
                <div className="footer-links">
                    <div className="links-container">
                        <a href="/produit" className="link">
                            Produit
                        </a>
                        <a href="/services" className="link">
                            Services
                        </a>
                        <a href="/boutique" className="link">
                            Boutique
                        </a>
                        <a href="/offres" className="link">
                            Offres
                        </a>
                    </div>

                    <div className="social-links">
                        <a href="#" className="social-link">
                            Instagram
                        </a>
                        <a href="#" className="social-link">
                            Facebook
                        </a>
                        <a href="#" className="social-link">
                            LinkedIn
                        </a>
                    </div>
                </div>

                <footer>
                    <p>Copyright © 2025 Flowerista. All rights reserved.</p>
                </footer>
            </div>
        </div>
    );
}

export default Home;
