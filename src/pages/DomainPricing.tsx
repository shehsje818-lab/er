import { Check, Globe, Shield, Zap, RefreshCw, Lock, Headphones, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PricingFAQ from "@/components/PricingFAQ";
import ScrollFadeCard from "@/components/ScrollFadeCard";
import React, { useState } from "react";

const BILLING_URL = "https://billing.senxcloud.top/index.php";
const DISCORD_URL = "https://discord.com/invite/6dFYMxgPbr";

const domainFaqs = [
  {
    question: "How long does domain registration take?",
    answer: "Most domains are registered instantly. Some country-code domains like .bd may take 24-48 hours for verification.",
  },
  {
    question: "Can I transfer my existing domain?",
    answer: "Yes! You can transfer your domain from any registrar. We provide free transfer assistance and the process usually takes 5-7 days.",
  },
  {
    question: "What is WHOIS privacy?",
    answer: "WHOIS privacy hides your personal information (name, address, email) from the public WHOIS database, protecting you from spam and identity theft.",
  },
  {
    question: "Do you offer domain parking?",
    answer: "Yes, all domains include free domain parking. You can display a coming soon page or redirect to another website.",
  },
];

const features = [
  {
    icon: Globe,
    title: "Free DNS Management",
    description: "Full control over your DNS records",
  },
  {
    icon: Shield,
    title: "WHOIS Privacy",
    description: "Protect your personal information",
  },
  {
    icon: Lock,
    title: "Domain Lock",
    description: "Prevent unauthorized transfers",
  },
  {
    icon: RefreshCw,
    title: "Auto Renewal",
    description: "Never lose your domain",
  },
  {
    icon: Zap,
    title: "Instant Activation",
    description: "Domain ready in minutes",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Expert help anytime",
  },
];

const domainData = [
  { domain: ".blog", new: "৳747.23", transfer: "৳4,080.73", renewal: "৳4,267.99" },
  { domain: ".ca", new: "৳2,241.68", transfer: "৳2,241.68", renewal: "৳2,241.68" },
  { domain: ".club", new: "৳878.33", transfer: "৳2,769.79", renewal: "৳3,144.35" },
  { domain: ".cn", new: "৳4,127.45", transfer: "৳4,127.45", renewal: "৳4,127.45" },
  { domain: ".co.uk", new: "৳1,308.00", transfer: "৳0.00", renewal: "৳1,704.00" },
  { domain: ".com", new: "৳1,200.00", transfer: "৳1,680.00", renewal: "৳1,740.00" },
  { domain: ".de", new: "৳1,728.46", transfer: "৳1,728.46", renewal: "৳1,728.46" },
  { domain: ".eu", new: "৳1,728.46", transfer: "৳2,554.33", renewal: "৳2,554.33" },
  { domain: ".icu", new: "৳513.24", transfer: "৳2,754.90", renewal: "৳2,754.90" },
  { domain: ".info", new: "৳540.00", transfer: "৳3,636.00", renewal: "৳3,750.00" },
  { domain: ".io", new: "৳6,515.29", transfer: "৳8,762.60", renewal: "৳8,949.86" },
  { domain: ".me", new: "৳1,045.34", transfer: "৳4,127.45", renewal: "৳4,127.45" },
  { domain: ".mobi", new: "৳948.00", transfer: "৳8,928.00", renewal: "৳5,898.00" },
  { domain: ".net", new: "৳1,866.00", transfer: "৳2,160.00", renewal: "৳2,250.00" },
  { domain: ".nl", new: "৳1,964.42", transfer: "৳1,964.42", renewal: "৳1,964.42" },
  { domain: ".online", new: "৳550.00", transfer: "৳4,829.82", renewal: "৳5,017.10" },
  { domain: ".org", new: "৳1,250.00", transfer: "৳1,830.00", renewal: "৳1,902.00" },
  { domain: ".ru", new: "৳4,699.67", transfer: "৳4,699.67", renewal: "৳4,699.67" },
  { domain: ".site", new: "৳178.93", transfer: "৳5,901.12", renewal: "৳5,901.12" },
  { domain: ".tk", new: "৳1,333.52", transfer: "৳1,333.52", renewal: "৳1,333.52" },
  { domain: ".top", new: "৳228.00", transfer: "৳696.00", renewal: "৳726.00" },
  { domain: ".tw", new: "৳5,602.24", transfer: "৳5,602.24", renewal: "৳5,602.24" },
  { domain: ".uk", new: "৳1,376.47", transfer: "৳0.00", renewal: "৳1,376.47" },
  { domain: ".us", new: "৳852.11", transfer: "৳1,365.24", renewal: "৳1,458.86" },
  { domain: ".vip", new: "৳5,313.18", transfer: "৳5,313.18", renewal: "৳5,313.18" },
  { domain: ".xyz", new: "৳250.00", transfer: "৳1,872.00", renewal: "৳2,160.00" },
  { domain: ".actor", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".art", new: "৳788.52", transfer: "৳5,999.45", renewal: "৳5,999.45" },
  { domain: ".audio", new: "৳23,596.63", transfer: "৳23,596.63", renewal: "৳23,596.63" },
  { domain: ".band", new: "৳3,340.90", transfer: "৳5,191.26", renewal: "৳5,191.26" },
  { domain: ".events", new: "৳2,558.26", transfer: "৳7,080.96", renewal: "৳7,080.96" },
  { domain: ".film", new: "৳16,615.97", transfer: "৳16,615.97", renewal: "৳16,615.97" },
  { domain: ".gallery", new: "৳4,487.30", transfer: "৳4,485.34", renewal: "৳4,485.34" },
  { domain: ".hiphop", new: "৳23,596.63", transfer: "৳26,546.22", renewal: "৳26,546.22" },
  { domain: ".movie", new: "৳8,258.83", transfer: "৳54,270.30", renewal: "৳54,270.30" },
  { domain: ".music", new: "৳8,833.01", transfer: "৳8,833.01", renewal: "৳8,833.01" },
  { domain: ".news", new: "৳1,756.64", transfer: "৳4,829.82", renewal: "৳5,766.19" },
  { domain: ".photography", new: "৳1,767.78", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".photos", new: "৳2,062.73", transfer: "৳4,483.36", renewal: "৳4,483.36" },
  { domain: ".pictures", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".show", new: "৳2,558.26", transfer: "৳7,080.96", renewal: "৳7,080.96" },
  { domain: ".theater", new: "৳8,258.83", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".theatre", new: "৳13,273.11", transfer: "৳13,273.11", renewal: "৳13,273.11" },
  { domain: ".video", new: "৳3,537.53", transfer: "৳5,191.26", renewal: "৳5,191.26" },
  { domain: ".agency", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".associates", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".business", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".center", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".co.com", new: "৳4,915.97", transfer: "৳4,915.97", renewal: "৳4,915.97" },
  { domain: ".company", new: "৳1,083.47", transfer: "৳2,951.54", renewal: "৳2,951.54" },
  { domain: ".enterprises", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".farm", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".foundation", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".gives", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".gmbh", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".industries", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".limited", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".ltd", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".ngo", new: "৳3,537.53", transfer: "৳7,080.96", renewal: "৳7,080.96" },
  { domain: ".ong", new: "৳3,537.53", transfer: "৳7,080.96", renewal: "৳7,080.96" },
  { domain: ".partners", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".press", new: "৳5,897.20", transfer: "৳11,796.35", renewal: "৳11,796.35" },
  { domain: ".sarl", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".solutions", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".studio", new: "৳1,767.78", transfer: "৳5,191.26", renewal: "৳5,191.26" },
  { domain: ".trade", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".trading", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".computer", new: "৳3,537.53", transfer: "৳6,371.10", renewal: "৳6,371.10" },
  { domain: ".digital", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".domains", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".download", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".email", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".graphics", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".host", new: "৳11,796.35", transfer: "৳15,771.56", renewal: "৳15,771.56" },
  { domain: ".hosting", new: "৳70,789.92", transfer: "৳70,789.92", renewal: "৳70,789.92" },
  { domain: ".media", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".network", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".software", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".systems", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".tech", new: "৳3,537.53", transfer: "৳11,796.35", renewal: "৳11,796.35" },
  { domain: ".technology", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".tube", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".viajes", new: "৳8,258.83", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".webcam", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".website", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".accountant", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".accountants", new: "৳11,796.35", transfer: "৳15,771.56", renewal: "৳15,771.56" },
  { domain: ".apartments", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".archi", new: "৳5,897.20", transfer: "৳11,796.35", renewal: "৳11,796.35" },
  { domain: ".attorney", new: "৳8,258.83", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".auto", new: "৳4,127.45", transfer: "৳4,127.45", renewal: "৳4,127.45" },
  { domain: ".autos", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".builders", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".cab", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".catering", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".claims", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".cleaning", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".clinic", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".construction", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".consulting", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".contractors", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".delivery", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".dental", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".dentist", new: "৳8,258.83", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".design", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".direct", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".directory", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".doctor", new: "৳11,796.35", transfer: "৳15,771.56", renewal: "৳15,771.56" },
  { domain: ".energy", new: "৳11,796.35", transfer: "৳15,771.56", renewal: "৳15,771.56" },
  { domain: ".engineer", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".engineering", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".expert", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".express", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".finance", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".financial", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".fit", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".fitness", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".flights", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".florist", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".flowers", new: "৳23,596.63", transfer: "৳23,596.63", renewal: "৳23,596.63" },
  { domain: ".gift", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".glass", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".guide", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".guitars", new: "৳23,596.63", transfer: "৳23,596.63", renewal: "৳23,596.63" },
  { domain: ".health", new: "৳11,796.35", transfer: "৳15,771.56", renewal: "৳15,771.56" },
  { domain: ".healthcare", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".help", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".hospital", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".institute", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".insure", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".investments", new: "৳11,796.35", transfer: "৳15,771.56", renewal: "৳15,771.56" },
  { domain: ".law", new: "৳16,615.97", transfer: "৳16,615.97", renewal: "৳16,615.97" },
  { domain: ".lawyer", new: "৳8,258.83", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".legal", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".life", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".link", new: "৳788.52", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".loan", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".loans", new: "৳11,796.35", transfer: "৳15,771.56", renewal: "৳15,771.56" },
  { domain: ".management", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".market", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".marketing", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".mba", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".med", new: "৳5,897.20", transfer: "৳11,796.35", renewal: "৳11,796.35" },
  { domain: ".medical", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".money", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".mortgage", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".photo", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".physio", new: "৳11,796.35", transfer: "৳15,771.56", renewal: "৳15,771.56" },
  { domain: ".pics", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".productions", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".pub", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".recipes", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".rehab", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".rentals", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".repair", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".rest", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".salon", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".school", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".schule", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".science", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".security", new: "৳4,127.45", transfer: "৳4,127.45", renewal: "৳4,127.45" },
  { domain: ".services", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".sexy", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".shoes", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".shop", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".shopping", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".show", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".singles", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".social", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".software", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".solar", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".solutions", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".spa", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".storage", new: "৳11,796.35", transfer: "৳15,771.56", renewal: "৳15,771.56" },
  { domain: ".store", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".stream", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".studio", new: "৳1,767.78", transfer: "৳5,191.26", renewal: "৳5,191.26" },
  { domain: ".study", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".style", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".supplies", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".supply", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".support", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".surgery", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".systems", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".tattoo", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".tax", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".taxi", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".team", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".tech", new: "৳3,537.53", transfer: "৳11,796.35", renewal: "৳11,796.35" },
  { domain: ".technology", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".tennis", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".theater", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".therapy", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".tires", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".today", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".tools", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".tours", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".town", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".toys", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".trade", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".trading", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".training", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".tube", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".university", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".vacations", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".ventures", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".vet", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".video", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".villas", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".vision", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".voyage", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".watch", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".webcam", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".website", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".wine", new: "৳3,537.53", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".work", new: "৳788.52", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".works", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".world", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".wtf", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".zone", new: "৳2,357.70", transfer: "৳7,314.96", renewal: "৳7,314.96" },
  { domain: ".africa.com", new: "৳7,863.58", transfer: "৳7,863.58", renewal: "৳7,863.58" },
  { domain: ".ar.com", new: "৳4,915.97", transfer: "৳4,915.97", renewal: "৳4,915.97" },
  { domain: ".br.com", new: "৳7,786.88", transfer: "৳7,786.88", renewal: "৳7,786.88" },
  { domain: ".cn.com", new: "৳3,559.16", transfer: "৳8,160.50", renewal: "৳8,160.50" },
  { domain: ".com.ag", new: "৳11,798.32", transfer: "৳11,796.35", renewal: "৳11,796.35" },
  { domain: ".com.am", new: "৳11,306.72", transfer: "৳0.00", renewal: "৳11,306.72" },
  { domain: ".com.ar", new: "৳16,301.34", transfer: "৳16,301.34", renewal: "৳16,301.34" },
  { domain: ".com.au", new: "৳2,596.80", transfer: "৳0.00", renewal: "৳2,596.80" },
  { domain: ".com.bh", new: "৳25,561.06", transfer: "৳25,561.06", renewal: "৳25,561.06" },
  { domain: ".com.br", new: "৳2,241.68", transfer: "৳0.00", renewal: "৳2,241.68" },
  { domain: ".com.bz", new: "৳4,522.68", transfer: "৳4,522.68", renewal: "৳4,522.68" },
  { domain: ".com.cm", new: "৳2,241.68", transfer: "৳2,241.68", renewal: "৳2,241.68" },
  { domain: ".com.cn", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".com.co", new: "৳2,241.68", transfer: "৳2,241.68", renewal: "৳2,241.68" },
  { domain: ".com.de", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".com.ec", new: "৳8,258.83", transfer: "৳8,258.83", renewal: "৳8,258.83" },
  { domain: ".com.fr", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".com.gr", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".com.gt", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.gy", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.hk", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.hn", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.hr", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.ht", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.im", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".com.jm", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.kh", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.ki", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.kw", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.ky", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.lc", new: "৳4,522.68", transfer: "৳4,522.68", renewal: "৳4,522.68" },
  { domain: ".com.lk", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.lr", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.lv", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".com.ly", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.mg", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.mk", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.mm", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.mo", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.mt", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.mx", new: "৳2,241.68", transfer: "৳2,241.68", renewal: "৳2,241.68" },
  { domain: ".com.my", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.na", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.nf", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.ng", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.ni", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.np", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.pa", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.pe", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.pg", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.ph", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.pl", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".com.pr", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.ps", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.pt", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.py", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.ro", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.ru", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".com.sa", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.sb", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.sc", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.sd", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.sg", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.sh", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.sv", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.sy", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.tn", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.tr", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.tt", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.tw", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.ua", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".com.uy", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.vc", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.ve", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.vn", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".com.ws", new: "৳5,897.20", transfer: "৳5,897.20", renewal: "৳5,897.20" },
  { domain: ".de.com", new: "৳4,915.97", transfer: "৳4,915.97", renewal: "৳4,915.97" },
  { domain: ".eu.com", new: "৳4,915.97", transfer: "৳4,915.97", renewal: "৳4,915.97" },
  { domain: ".gb.com", new: "৳7,786.88", transfer: "৳7,786.88", renewal: "৳7,786.88" },
  { domain: ".gr.com", new: "৳4,915.97", transfer: "৳4,915.97", renewal: "৳4,915.97" },
  { domain: ".hu.com", new: "৳7,786.88", transfer: "৳7,786.88", renewal: "৳7,786.88" },
  { domain: ".in.net", new: "৳1,177.87", transfer: "৳2,357.70", renewal: "৳2,357.70" },
  { domain: ".jp.net", new: "৳1,769.75", transfer: "৳1,769.75", renewal: "৳1,769.75" },
  { domain: ".jpn.com", new: "৳7,078.99", transfer: "৳7,078.99", renewal: "৳7,078.99" },
  { domain: ".kr.com", new: "৳4,915.97", transfer: "৳4,915.97", renewal: "৳4,915.97" },
  { domain: ".mex.com", new: "৳2,457.98", transfer: "৳2,457.98", renewal: "৳2,457.98" },
  { domain: ".no.com", new: "৳7,786.88", transfer: "৳7,786.88", renewal: "৳7,786.88" },
  { domain: ".qc.com", new: "৳4,915.97", transfer: "৳4,915.97", renewal: "৳4,915.97" },
  { domain: ".radio.am", new: "৳2,241.68", transfer: "৳2,241.68", renewal: "৳2,241.68" },
  { domain: ".radio.fm", new: "৳2,241.68", transfer: "৳2,241.68", renewal: "৳2,241.68" },
  { domain: ".ru.com", new: "৳7,786.88", transfer: "৳7,786.88", renewal: "৳7,786.88" },
  { domain: ".sa.com", new: "৳7,786.88", transfer: "৳7,786.88", renewal: "৳7,786.88" },
  { domain: ".se.com", new: "৳7,786.88", transfer: "৳7,786.88", renewal: "৳7,786.88" },
  { domain: ".se.net", new: "৳7,786.88", transfer: "৳7,786.88", renewal: "৳7,786.88" },
  { domain: ".uk.com", new: "৳7,786.88", transfer: "৳7,786.88", renewal: "৳7,786.88" },
  { domain: ".uk.net", new: "৳7,786.88", transfer: "৳7,786.88", renewal: "৳7,786.88" },
  { domain: ".us.com", new: "৳4,915.97", transfer: "৳4,915.97", renewal: "৳4,915.97" },
  { domain: ".uy.com", new: "৳7,786.88", transfer: "৳7,786.88", renewal: "৳7,786.88" },
  { domain: ".za.com", new: "৳7,786.88", transfer: "৳7,786.88", renewal: "৳7,786.88" },
  { domain: ".ink", new: "৳5,110.64", transfer: "৳5,110.64", renewal: "৳5,110.64" },
  { domain: ".ir", new: "৳196,638.66", transfer: "৳196,638.66", renewal: "৳196,638.66" },
  { domain: ".irish", new: "৳1,177.87", transfer: "৳3,537.53", renewal: "৳3,537.53" },
  { domain: ".is", new: "৳10,543.32", transfer: "৳0.00", renewal: "৳10,543.32" },
  { domain: ".islam", new: "৳70,396.63", transfer: "৳70,396.63", renewal: "৳70,396.63" },
  { domain: ".it", new: "৳3,537.53", transfer: "৳3,537.53", renewal: "৳3,537.53" },
  { domain: ".jetzt", new: "৳1,177.87", transfer: "৳3,775.46", renewal: "৳3,775.46" },
  { domain: ".jobs", new: "৳25,956.30", transfer: "৳25,956.30", renewal: "৳25,956.30" },
  { domain: ".jp", new: "৳7,078.99", transfer: "৳0.00", renewal: "৳7,078.99" },
  { domain: ".jp.net", new: "৳1,769.75", transfer: "৳1,769.75", renewal: "৳1,769.75" },
  { domain: ".jpn.com", new: "৳7,078.99", transfer: "৳7,078.99", renewal: "৳7,078.99" },
  { domain: ".juegos", new: "৳70,789.92", transfer: "৳79,442.02", renewal: "৳79,442.02" },
  { domain: ".jur.pro", new: "৳28,266.80", transfer: "৳28,266.80", renewal: "৳28,266.80" },
  { domain: ".k12.tr", new: "৳313.97", transfer: "৳0.00", renewal: "৳328.50" },
  { domain: ".kep.tr", new: "৳313.97", transfer: "৳0.00", renewal: "৳328.50" },
  { domain: ".kids", new: "৳3,706.18", transfer: "৳3,612.54", renewal: "৳3,706.18" },
  { domain: ".kiwi.nz", new: "৳3,539.48", transfer: "৳3,539.48", renewal: "৳3,539.48" },
  { domain: ".la", new: "৳7,314.96", transfer: "৳0.00", renewal: "৳7,314.96" },
  { domain: ".lat", new: "৳5,313.18", transfer: "৳5,313.18", renewal: "৳5,313.18" },
  { domain: ".law.pro", new: "৳28,266.80", transfer: "৳28,266.80", renewal: "৳28,266.80" },
  { domain: ".lc", new: "৳4,522.68", transfer: "৳4,522.68", renewal: "৳4,522.68" },
  { domain: ".li", new: "৳4,129.42", transfer: "৳0.00", renewal: "৳4,129.42" },
  { domain: ".lifestyle", new: "৳971.96", transfer: "৳6,702.58", renewal: "৳7,451.66" },
  { domain: ".living", new: "৳971.96", transfer: "৳6,702.58", renewal: "৳7,451.66" },
  { domain: ".locker", new: "৳2,938.34", transfer: "৳8,575.32", renewal: "৳9,324.42" },
  { domain: ".love", new: "৳1,767.78", transfer: "৳4,719.32", renewal: "৳4,719.32" },
  { domain: ".lt", new: "৳2,991.00", transfer: "৳0.00", renewal: "৳2,991.00" },
  { domain: ".ltda", new: "৳7,373.95", transfer: "৳7,373.95", renewal: "৳7,373.95" },
  { domain: ".lu", new: "৳5,110.64", transfer: "৳5,110.64", renewal: "৳5,110.64" },
  { domain: ".lv", new: "৳9,240.06", transfer: "৳9,240.06", renewal: "৳9,240.06" },
  { domain: ".makeup", new: "৳355.92", transfer: "৳2,597.59", renewal: "৳2,597.59" },
  { domain: ".md", new: "৳66,529.42", transfer: "৳66,529.42", renewal: "৳66,529.42" },
  { domain: ".me.bh", new: "৳11,796.35", transfer: "৳11,796.35", renewal: "৳11,796.35" },
  { domain: ".me.uk", new: "৳1,818.90", transfer: "৳1,818.90", renewal: "৳1,818.90" },
  { domain: ".med.ec", new: "৳5,781.17", transfer: "৳5,781.17", renewal: "৳5,781.17" },
  { domain: ".med.pro", new: "৳28,266.80", transfer: "৳28,266.80", renewal: "৳28,266.80" },
  { domain: ".mex.com", new: "৳2,457.98", transfer: "৳2,457.98", renewal: "৳2,457.98" },
  { domain: ".mg", new: "৳31,543.12", transfer: "৳31,543.12", renewal: "৳31,543.12" },
  { domain: ".mn", new: "৳8,258.83", transfer: "৳8,256.86", renewal: "৳8,256.86" },
  { domain: ".mom", new: "৳355.92", transfer: "৳5,804.77", renewal: "৳5,804.77" },
  { domain: ".monster", new: "৳355.92", transfer: "৳2,754.90", renewal: "৳2,754.90" },
  { domain: ".ms", new: "৳7,668.90", transfer: "৳7,668.90", renewal: "৳7,668.90" },
  { domain: ".mu", new: "৳17,697.48", transfer: "৳17,697.48", renewal: "৳17,697.48" },
  { domain: ".mw", new: "৳62,727.73", transfer: "৳62,727.73", renewal: "৳62,727.73" },
  { domain: ".mx", new: "৳7,666.93", transfer: "৳10,716.82", renewal: "৳10,716.82" },
  { domain: ".my", new: "৳548.62", transfer: "৳7,452.60", renewal: "৳7,452.60" },
  { domain: ".my.id", new: "৳282.00", transfer: "৳258.00", renewal: "৳270.00" },
  { domain: ".name", new: "৳2,069.44", transfer: "৳2,069.44", renewal: "৳2,069.44" },
  { domain: ".name.bh", new: "৳11,796.35", transfer: "৳11,796.35", renewal: "৳11,796.35" },
  { domain: ".name.tr", new: "৳313.97", transfer: "৳0.00", renewal: "৳328.50" },
  { domain: ".navy", new: "৳6,683.75", transfer: "৳6,683.75", renewal: "৳6,683.75" },
  { domain: ".net", new: "৳1,866.00", transfer: "৳2,160.00", renewal: "৳2,250.00" },
  { domain: ".nl", new: "৳1,964.42", transfer: "৳1,964.42", renewal: "৳1,964.42" },
  { domain: ".online", new: "৳550.00", transfer: "৳4,829.82", renewal: "৳5,017.10" },
  { domain: ".org", new: "৳1,250.00", transfer: "৳1,830.00", renewal: "৳1,902.00" },
  { domain: ".ru", new: "৳4,699.67", transfer: "৳4,699.67", renewal: "৳4,699.67" },
  { domain: ".site", new: "৳178.93", transfer: "৳5,901.12", renewal: "৳5,901.12" },
  { domain: ".tk", new: "৳1,333.52", transfer: "৳1,333.52", renewal: "৳1,333.52" },
  { domain: ".top", new: "৳228.00", transfer: "৳696.00", renewal: "৳726.00" },
  { domain: ".tw", new: "৳5,602.24", transfer: "৳5,602.24", renewal: "৳5,602.24" },
  { domain: ".uk", new: "৳1,376.47", transfer: "৳0.00", renewal: "৳1,376.47" },
  { domain: ".us", new: "৳852.11", transfer: "৳1,365.24", renewal: "৳1,458.86" },
  { domain: ".vip", new: "৳5,313.18", transfer: "৳5,313.18", renewal: "৳5,313.18" },
  { domain: ".xyz", new: "৳250.00", transfer: "৳1,872.00", renewal: "৳2,160.00" },
  { domain: ".البحرين", new: "৳25,561.06", transfer: "৳25,561.06", renewal: "৳25,561.06" },
  { domain: ".فلسطين", new: "৳8,258.83", transfer: "৳8,258.83", renewal: "৳8,258.83" },
  { domain: ".संगठन", new: "৳2,750.98", transfer: "৳2,750.98", renewal: "৳2,750.98" },
  { domain: ".机构", new: "৳2,750.98", transfer: "৳2,750.98", renewal: "৳2,750.98" },
  { domain: ".ac", new: "৳5,897.20", transfer: "৳10,616.52", renewal: "৳10,616.52" },
];

const DomainPricing = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const itemsPerPage = 50;

  // Currency conversion rates (BDT to other currencies)
  const currencyRates = {
    USD: 0.0091, // 1 BDT = 0.0091 USD
    EUR: 0.0084, // 1 BDT = 0.0084 EUR
    GBP: 0.0072, // 1 BDT = 0.0072 GBP
    BDT: 1,     // Base currency
  };

  // Convert price from BDT to selected currency
  const convertPrice = (priceString: string) => {
    if (selectedCurrency === 'BDT') return priceString;
    
    const numericPrice = parseFloat(priceString.replace(/[৳,]/g, ''));
    if (isNaN(numericPrice)) return priceString;
    
    const convertedPrice = numericPrice * currencyRates[selectedCurrency as keyof typeof currencyRates];
    const currencySymbols = { USD: '$', EUR: '€', GBP: '£', BDT: '৳' };
    
    return `${currencySymbols[selectedCurrency as keyof typeof currencySymbols]}${convertedPrice.toFixed(2)}`;
  };

  // Pagination logic
  const totalPages = Math.ceil(domainData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = domainData.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleCurrencyChange = (currency: string) => {
    setSelectedCurrency(currency);
    setCurrentPage(1); // Reset to first page when currency changes
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-primary/20 text-primary border border-primary/30 mb-6">
            Domain Registration
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-6">
            <span className="text-gradient">Register Your Domain</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Secure your perfect domain name with competitive pricing and free features.
          </p>
          
          {/* CTA to Billing */}
          <a
            href={BILLING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-bold text-lg hover:opacity-90 transition-all glow-primary"
          >
            <span>Visit Our Billing Portal to Buy</span>
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {features.map((feature, index) => (
              <ScrollFadeCard key={feature.title} delay={index * 50}>
                <div
                  className="p-4 rounded-xl bg-card border border-border text-center hover:border-primary/50 transition-all h-full"
                >
                  <feature.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                  <h3 className="font-semibold text-sm mb-1">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground">{feature.description}</p>
                </div>
              </ScrollFadeCard>
            ))}
          </div>
        </div>
      </section>

      {/* Main CTA Card */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="rounded-2xl bg-gradient-to-b from-primary/20 to-card border-2 border-primary p-8 text-center glow-primary">
            <Globe className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">
              Ready to Get Your <span className="text-gradient">Domain?</span>
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Visit our billing portal to search for available domains, check prices, and complete your purchase securely.
            </p>
            <a
              href={BILLING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-5 bg-primary text-primary-foreground rounded-xl font-bold text-xl hover:opacity-90 transition-all"
            >
              <span>Go to Billing Portal</span>
              <ExternalLink className="w-6 h-6" />
            </a>
          </div>
        </div>
      </section>

      {/* Domain Pricing Table */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-8">
            Domain <span className="text-gradient">Pricing</span>
          </h2>
          
          {/* Currency Selector */}
          <div className="flex justify-center mb-8">
            <div className="flex gap-1 bg-card border border-border rounded-xl p-1 shadow-sm">
              {Object.keys(currencyRates).map((currency) => (
                <button
                  key={currency}
                  onClick={() => handleCurrencyChange(currency)}
                  className={`px-6 py-3 rounded-lg text-sm font-bold transition-all duration-200 ${
                    selectedCurrency === currency
                      ? 'bg-primary text-primary-foreground shadow-md transform scale-105'
                      : 'hover:bg-muted hover:shadow-sm'
                  }`}
                >
                  {currency}
                </button>
              ))}
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full bg-card border border-border rounded-xl overflow-hidden">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-6 py-4 text-left font-bold">Domain</th>
                  <th className="px-6 py-4 text-left font-bold">New Registration</th>
                  <th className="px-6 py-4 text-left font-bold">Transfer</th>
                  <th className="px-6 py-4 text-left font-bold">Renewal</th>
                </tr>
              </thead>
              <tbody>
                {currentData.map((domain, index) => (
                  <tr key={domain.domain} className={index % 2 === 0 ? "bg-muted/20" : ""}>
                    <td className="px-6 py-4 font-medium">{domain.domain}</td>
                    <td className="px-6 py-4">{convertPrice(domain.new)}</td>
                    <td className="px-6 py-4">{convertPrice(domain.transfer)}</td>
                    <td className="px-6 py-4">{convertPrice(domain.renewal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-xl hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-semibold shadow-sm hover:shadow-md"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            
            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(page => {
                  // Show first page, last page, current page, and pages around current
                  return page === 1 || 
                         page === totalPages || 
                         (page >= currentPage - 1 && page <= currentPage + 1);
                })
                .map((page, index, array) => (
                  <React.Fragment key={page}>
                    {index > 0 && array[index - 1] !== page - 1 && (
                      <span className="px-3 py-3 text-muted-foreground font-medium">...</span>
                    )}
                    <button
                      onClick={() => handlePageChange(page)}
                      className={`px-4 py-3 rounded-xl text-sm font-bold transition-all duration-200 shadow-sm hover:shadow-md ${
                        currentPage === page
                          ? 'bg-primary text-primary-foreground transform scale-105'
                          : 'bg-card border border-border hover:bg-muted'
                      }`}
                    >
                      {page}
                    </button>
                  </React.Fragment>
                ))}
            </div>
            
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-xl hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-semibold shadow-sm hover:shadow-md"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="text-center mt-6 text-sm font-semibold text-muted-foreground">
            Showing {startIndex + 1}-{Math.min(endIndex, domainData.length)} of {domainData.length} domains
          </div>
        </div>
      </section>
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-8">
            Every Domain Includes
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "Free DNS Management",
              "WHOIS Privacy Protection",
              "Domain Forwarding",
              "Email Forwarding",
              "Domain Lock",
              "Auto Renewal Option",
              "24/7 Customer Support",
              "Easy Domain Transfer",
            ].map((item, index) => (
              <ScrollFadeCard key={item} delay={index * 50}>
                <div
                  className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border"
                >
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{item}</span>
                </div>
              </ScrollFadeCard>
            ))}
          </div>
        </div>
      </section>

      <PricingFAQ faqs={domainFaqs} gameName="Domain" />
      
      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4">
            Need Help <span className="text-gradient">Choosing?</span>
          </h2>
          <p className="text-muted-foreground mb-8">
            Our team can help you find the perfect domain for your business.
          </p>
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-xl font-bold hover:opacity-90 transition-all"
          >
            Contact Us on Discord
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DomainPricing;
