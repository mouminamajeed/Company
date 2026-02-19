import type { Metadata } from "next"

export const metadata: Metadata = {
    title: "Careers | TechNova",
    description: "Join our team of innovators and creators.",
}

export default function CareersPage() {
    const openPositions = [
        {
            title: "Senior Frontend Engineer",
            department: "Engineering",
            type: "Full-time",
            location: "Remote",
        },
        {
            title: "UI/UX Designer",
            department: "Design",
            type: "Full-time",
            location: "New York, NY",
        },
        {
            title: "Product Manager",
            department: "Product",
            type: "Full-time",
            location: "Remote",
        },
        {
            title: "SEO Specialist",
            department: "Marketing",
            type: "Contract",
            location: "Remote",
        },
    ]

    return (
        <div className="container py-16 md:py-24">
            <div className="max-w-3xl mx-auto text-center space-y-6 mb-16">
                <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">Join Our Team</h1>
                <p className="text-xl text-muted-foreground">
                    We are always looking for talented individuals to help us build the future of digital solutions.
                </p>
            </div>

            <div className="grid gap-6 max-w-4xl mx-auto">
                {openPositions.map((job) => (
                    <div key={job.title} className="flex flex-col md:flex-row md:items-center justify-between p-6 border rounded-xl bg-card hover:shadow-lg transition-shadow">
                        <div className="space-y-2 mb-4 md:mb-0">
                            <h3 className="text-xl font-bold">{job.title}</h3>
                            <div className="flex gap-4 text-sm text-muted-foreground">
                                <span>{job.department}</span>
                                <span>•</span>
                                <span>{job.type}</span>
                                <span>•</span>
                                <span>{job.location}</span>
                            </div>
                        </div>
                        <a
                            href="#apply"
                            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
                        >
                            Apply Now
                        </a>
                    </div>
                ))}
            </div>

            <div id="apply" className="mt-24 max-w-2xl mx-auto bg-muted/30 p-8 rounded-2xl">
                <h2 className="text-2xl font-bold mb-6 text-center">Don&apos;t see a fit?</h2>
                <p className="text-center text-muted-foreground mb-8">
                    Send us your resume anyway. We are always on the lookout for great talent.
                </p>
                <div className="text-center">
                    <a href="mailto:careers@technova.inc" className="text-primary hover:underline underline-offset-4 text-lg font-medium">careers@technova.inc</a>
                </div>
            </div>
        </div>
    )
}
