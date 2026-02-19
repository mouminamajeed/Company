import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Quote } from "lucide-react"

interface TestimonialCardProps {
    name: string
    role: string
    company: string
    content: string
}

export function TestimonialCard({ name, role, company, content }: TestimonialCardProps) {
    return (
        <Card className="h-full">
            <CardHeader>
                <Quote className="h-8 w-8 text-primary/20 mb-2" />
                <CardDescription className="text-lg italic text-foreground/90">&quot;{content}&quot;</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center space-x-4">
                    <div className="bg-primary/10 rounded-full h-10 w-10 flex items-center justify-center font-bold text-primary">
                        {name[0]}
                    </div>
                    <div>
                        <CardTitle className="text-base">{name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{role}, {company}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
