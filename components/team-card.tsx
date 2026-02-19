import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Github, Linkedin, Twitter } from "lucide-react"

interface TeamCardProps {
    name: string
    role: string
    image?: string
    bio: string
}

export function TeamCard({ name, role, image, bio }: TeamCardProps) {
    return (
        <Card className="overflow-hidden group text-center hover:shadow-xl transition-all duration-300 border-none bg-background/50 backdrop-blur-sm">
            <div className="relative h-64 w-full bg-muted overflow-hidden">
                {image ? (
                    <Image
                        src={image}
                        alt={name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-200 dark:bg-gray-800 text-gray-400">
                        <span className="text-4xl text-muted-foreground/30">👤</span>
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-4">
                    <a href="#" className="text-white hover:text-primary transition-colors"><Linkedin size={20} /></a>
                    <a href="#" className="text-white hover:text-primary transition-colors"><Twitter size={20} /></a>
                    <a href="#" className="text-white hover:text-primary transition-colors"><Github size={20} /></a>
                </div>
            </div>
            <CardHeader>
                <CardTitle className="text-xl">{name}</CardTitle>
                <p className="text-sm font-medium text-primary uppercase tracking-wider">{role}</p>
            </CardHeader>
            <CardContent>
                <CardDescription>{bio}</CardDescription>
            </CardContent>
        </Card>
    )
}
