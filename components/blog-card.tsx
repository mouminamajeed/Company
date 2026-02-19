import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface BlogCardProps {
    title: string
    excerpt: string
    date: string
    category: string
    image?: string
    slug: string
}

export function BlogCard({ title, excerpt, date, category, image, slug }: BlogCardProps) {
    return (
        <Card className="flex flex-col h-full overflow-hidden hover:shadow-lg transition-all duration-300 border-none bg-background/50 backdrop-blur-sm group">
            <Link href={`/blog/${slug}`} className="block relative h-48 overflow-hidden bg-muted">
                {image ? (
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-200 dark:bg-gray-800 text-gray-400">
                        <span className="text-3xl">📝</span>
                    </div>
                )}
            </Link>
            <CardHeader>
                <div className="flex justify-between items-center mb-2">
                    <Badge variant="outline" className="text-xs">{category}</Badge>
                    <span className="text-xs text-muted-foreground">{date}</span>
                </div>
                <CardTitle className="line-clamp-2 hover:text-primary transition-colors">
                    <Link href={`/blog/${slug}`}>{title}</Link>
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
                <CardDescription className="line-clamp-3">
                    {excerpt}
                </CardDescription>
            </CardContent>
            <CardFooter>
                <Button variant="link" asChild className="px-0 text-primary">
                    <Link href={`/blog/${slug}`}>Read More →</Link>
                </Button>
            </CardFooter>
        </Card>
    )
}
