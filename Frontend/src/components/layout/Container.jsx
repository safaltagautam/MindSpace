export default function Container({ children, className = "" }) {
    return (
        <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 lg:max-w-7xl 2xl:max-w-[96rem] 2xl:px-12 ${className}`}>
            {children}
        </div>
    );
}
