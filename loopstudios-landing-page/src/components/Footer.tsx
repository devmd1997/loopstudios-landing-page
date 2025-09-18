import Image from "next/image"

export default function Footer () {
    return (<footer>
        <div className="footer-container">
            <Image className="md:order-1" width={144} height={24} src="/logo.svg" alt="logo" />
            <ul className="footer-links md:order-3">
                <li>About</li>
                <li>Careers</li>
                <li>Events</li>
                <li>Products</li>
                <li>Support</li>
            </ul>
            <div className="footer-icons md:order-2">
                <Image width={24} height={24} src="/icon-facebook.svg" alt="facebook" />
                <Image width={24} height={24} src="/icon-twitter.svg" alt="twitter" />
                <Image width={24} height={24} src="/icon-pinterest.svg" alt="pinterest" />
                <Image width={24} height={24} src="/icon-instagram.svg" alt="instagram" />
            </div>
            <span className="text-preset-6 text-grey-200 text-center md:text-right md:order-4">© 2021 Loopstudios. All rights reserved.</span>
        </div>
    </footer>)
}