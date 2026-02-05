import { Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

const NotFound = () => {
    const location = useLocation()

    useEffect(() => {
        console.error(`404 Error: Page not found for path: ${location.pathname}`)
    }, [location])

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center p-4 text-center bg-muted/20">
            <h1 className="font-syne font-bold text-8xl md:text-9xl text-primary/20 select-none">404</h1>
            <h2 className="font-syne font-bold text-3xl md:text-4xl mb-4 -mt-8 relative z-10">
                Oops! Page not found
            </h2>
            <p className="text-muted-foreground text-lg max-w-md mb-8">
                The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
            <Link
                to="/"
                className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:scale-105 transition-all duration-300 hover:bg-primary/90"
            >
                Return to Home
            </Link>
        </div>
    )
}

export default NotFound
