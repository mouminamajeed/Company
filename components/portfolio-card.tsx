import Image from "next/image"
import Link from "next/link"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface PortfolioCardProps {
    title: string
    category: string
    image?: string
    description: string
    slug: string
}

export function PortfolioCard({ title, category, image, description, slug }: PortfolioCardProps) {
    return (
        <Card className="overflow-hidden group h-full flex flex-col hover:shadow-lg transition-shadow">
            <Link href={`/portfolio/${slug}`} className="block h-full">
                <div className="relative h-48 w-full bg-muted overflow-hidden">
                    {image ? (
                        <Image
                            src={image}
                            alt={title}
                            fill
                            className="object-cover transition-transform group-hover:scale-105"
                        />
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-200 dark:bg-gray-800 text-gray-400">
                            <span className="text-4xl">🖼️</span>
                        </div>
                    )}
                </div>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <Badge variant="secondary" className="mb-2">{category}</Badge>
                    </div>
                    <CardTitle>{title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                    <CardDescription>{description}</CardDescription>
                </CardContent>
            </Link>
        </Card>
    )
}
