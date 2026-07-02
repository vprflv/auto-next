'use client'
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import Expertise from "@/components/Expertise";
import Cases from "@/components/Cases";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/CTA";
import Footer from "@/components/Footer";
import {useState} from "react";
import ContactModal from "@/components/contact/ContactModal";
import SimpleFormModal from "@/components/contact/SimpleFormModal";


export default function Home() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSimpleModalOpen, setIsSimpleModalOpen] = useState(false);
    return (
        <>
            <Nav openModal={() => setIsSimpleModalOpen(true)} />
            <Hero />
            <Benefits />
            <Expertise />
            <Cases />
            <Process />
            <Pricing openModal={() => setIsModalOpen(true)}  />
            <FAQ />
            <FinalCTA  />
            <Footer />

            <SimpleFormModal
                isOpen={isSimpleModalOpen}
                onClose={() => setIsSimpleModalOpen(false)}
            />

            <ContactModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
}