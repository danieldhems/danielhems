import Link from 'next/link'

const links = [
    {
        href: "/my-story",
        label: "My Story",
    },
    {
        href: "/work-history",
        label: "Work History",
    },
    {
        href: "/projects",
        label: "Projects",
    },
]

export default function Navbar() {
    return (
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-lg font-semibold text-gray-900">
                Home
            </Link>

            <ul className="flex items-center gap-6 text-sm font-medium text-gray-700">
            {links.map((link) => (
                <li key={link.href}>
                <Link href={link.href} className="hover:text-black">
                    {link.label}
                </Link>
                </li>
            ))}
            </ul>
        </nav>
    )
}