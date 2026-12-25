import type { Category } from "@/lib/project-labels";

export type Service = {
  /** Address of the page: /services/<slug>. */
  slug: string;
  name: string;
  /** Short text on the home page. */
  summary: string;
  points: string[];
  /** Search result title and description. */
  title: string;
  description: string;
  headline: string;
  intro: string;
  sections: { title: string; text: string }[];
  /** Projects of this category are shown on the page. */
  category: Category;
};

// Only describe work that the projects or the profile back up.
export const services: Service[] = [
  {
    slug: "mobile-app-development",
    name: "Mobile app development",
    summary: "Native-quality apps for iOS and Android, built with Flutter.",
    points: ["iOS and Android apps", "Responsive layouts", "Real-time cloud backend"],
    title: "Mobile App Developer for iOS and Android",
    description:
      "Hire mobile developer Ahmed Khaled for Flutter apps on iOS and Android, with live data, payments, chat and Bluetooth. See published apps and book a call.",
    headline: "Flutter apps for iOS and Android",
    intro:
      "I design and build mobile apps with Flutter, so one codebase serves both iPhone and Android. That covers the screens, the backend behind them and, when your product needs it, the hardware they talk to.",
    sections: [
      {
        title: "One codebase, both stores",
        text: "Flutter keeps the two versions of your app in step. iElectrony Hub is on both the App Store and Google Play, and Electronics is on the App Store with layouts for phones, foldables and tablets.",
      },
      {
        title: "A real-time backend",
        text: "I connect apps to Supabase or Firebase for sign-in, live data and notifications. iElectrony Hub adds chat with files and audio messages, and in-app payments with Stripe.",
      },
      {
        title: "Apps that talk to devices",
        text: "Because I also write firmware, the app and the device are designed together. My projects include terminals for Bluetooth LE, Bluetooth Classic and MQTT, and attendance based on Bluetooth beacons.",
      },
      {
        title: "English, Arabic, light and dark",
        text: "Several of my apps support full right-to-left Arabic next to English, along with light and dark themes.",
      },
    ],
    category: "mobile",
  },
  {
    slug: "web-development",
    name: "Web and desktop development",
    summary: "From landing pages to full platforms, built to scale.",
    points: ["Responsive web apps", "Full-stack dashboards and APIs", "Windows, macOS and Linux"],
    title: "Web App and Dashboard Developer",
    description:
      "Web apps, dashboards and desktop software by full-stack engineer Ahmed Khaled: responsive design, live data and Arabic support. See projects and book a call.",
    headline: "Web apps, dashboards and desktop software",
    intro:
      "I build websites, web platforms and dashboards that work well on any screen, together with the database and APIs behind them. The same approach extends to desktop apps for Windows, macOS and Linux.",
    sections: [
      {
        title: "Full platforms",
        text: "Downloadak 3alaya is a catalogue and ordering web app with accounts, a synced cart, order history and an admin area for orders, items and earnings.",
      },
      {
        title: "Live dashboards",
        text: "FloraSense shows soil, air and water readings from many devices as they change, and lets you control each pump and fan from the browser.",
      },
      {
        title: "The server has the final word",
        text: "Totals update live in the browser, but prices are confirmed on the server, so an order always matches your real prices.",
      },
      {
        title: "Built for two languages",
        text: "Layouts mirror properly for Arabic, and search can ignore spelling variants and diacritics.",
      },
    ],
    category: "web",
  },
  {
    slug: "iot-embedded-systems",
    name: "Embedded systems and IoT",
    summary: "Smart hardware that talks to the cloud and the real world.",
    points: ["ESP32 and Raspberry Pi systems", "Firmware to cloud pipelines", "Edge AI and computer vision"],
    title: "ESP32, IoT and Embedded Systems Developer",
    description:
      "IoT and embedded systems by engineer Ahmed Khaled: ESP32 and Arduino firmware, sensors, MQTT, cloud and companion apps. See projects and book a call.",
    headline: "IoT devices, from the circuit to the cloud",
    intro:
      "I build connected devices end to end: choosing the sensors, designing the circuit, writing the firmware and sending the data to a cloud backend and an app. I have been doing this with Arduino and ESP32 since 2019.",
    sections: [
      {
        title: "Firmware that copes with reality",
        text: "Devices lose their connection. Each FloraSense unit keeps watering and cooling its plant while offline, and appears on the dashboard automatically over MQTT.",
      },
      {
        title: "Sensors turned into answers",
        text: "Sakina uses seven pressure sensors in a prayer mat to count each sujood. Smart Bag measures weight, location and impacts, and its app sounds an alarm for an SOS, a fall or a crash.",
      },
      {
        title: "The app is included",
        text: "A device is only useful if people can use it. I build the mobile app or dashboard too, so there is no gap between a hardware team and a software team.",
      },
      {
        title: "Prototypes and academic projects",
        text: "I work with startups, companies and university teams, from a first working prototype to a documented handover.",
      },
    ],
    category: "iot",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
