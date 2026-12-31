Tutorials note

link: https://www.youtube.com/watch?v=tI_Nt32_4wM
timeline: 4:06:35 -> explore page


🚀 Master Next.js 16 by shipping 7+ production-ready apps here: https://dub.sh/nextjscourse

Hey! In this 6-hour long Next.js crash course, you'll learn Next.js 16 alongside building a Full stack App from scratch called iBuiltThis that is a community platform for creators to showcase their apps, AI tools, SaaS products, and creative projects.

🤝 Need Help or want to connect with others just like you? Join the community: https://dub.sh/anky-discord

Thanks to Clerk for sponsoring this video!

🛠️ Core Technologies:

🚀 Next.js 16 App Router for:
- server-side rendering,
- routing, and
- API endpoints with Server Components
⚛️ React 19 for building interactive user interfaces with reusable components
🔑 Clerk for secure authentication with Passkeys, Github, and Google Sign-in
🎨 ShadcN UI for accessible, customizable React components
💾 NeonDB (PostgreSQL) for serverless database storage of products and user data
🗄️ Drizzle ORM for type-safe database queries and migrations
📜 TypeScript for static typing and enhanced development experience
💅 TailwindCSS 4 for utility-first, responsive styling
✅ Zod for schema validation and form handling
🎯 React Hook Form for efficient form management

💫 Application Features:

📝 Product submission with validation and moderation
🎨 Beautiful, interactive product cards and layouts
🔒 Secure file handling and processing
🔐 Protected routes and API endpoints
👨‍💼 Admin panel for product management and moderation
📊 Featured products and recently launched sections
📱 Responsive design for mobile and desktop
🔄 Real-time updates and path revalidation
🚀 Production-ready deployment
🔔 Toast notifications for submission status, updates, and error handling
📈 Performance optimizations
🔍 SEO-friendly product pages
🗳️ Voting system for community engagement
🏷️ Tag-based product categorization


=========================
BONUS
- Performance optimizations for Nextjs (https://www.youtube.com/watch?v=BhZvaDVlWTk)
* Bundle analyzer

* 'use client' virus:
Make sure use cleint directive is used as far down the component tree as possible in the leaf node.
Extract that interactivity on its own leaf node.
For example a page has cards which in turn have like buttons (which are client component).
The button must be extracted to its own client component.

* Fix waterfall:
Data waterfall is when fetching multiple piece of data on the same page at once.
It means on page load all data is also loading at the same time.

* use "use cache" directive to avoid double fetching

* Loading (spinner) trap:
Do not insert loading state directly in a page. Instead create a loading.tsx file next to that page component.

* Image optimization:
Leverage size prop of next Image component. Example
<Image
    src
    alt
    className
    sizes="(max-width: 768px) 100vw 50vw
    width={600}
    height={400}
/>

* Server component used to fetch data
* Server actions used to mutate data: edit, delete, create...