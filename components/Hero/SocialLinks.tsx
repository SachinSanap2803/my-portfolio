import {
    FaGithub,
    FaInstagram,
    FaLinkedin,
} from "react-icons/fa";

export default function SocialLinks() {
    return (
        <div className="flex gap-5 mt-10">
            <a
                href="https://github.com/SachinSanap2803"
                target="_blank"
                className="text-3xl hover:text-cyan-400 transition"
            >
                <FaGithub />
            </a>

            <a
                href="https://linkedin.com/in/SachinSanap2803"
                target="_blank"
                className="text-3xl hover:text-cyan-400 transition"
            >
                <FaLinkedin />
            </a>

            <a
                href="https://instagram.com/sachin_ss_28"
                target="_blank"
                className="text-3xl hover:text-cyan-400 transition"
            >
                <FaInstagram />
            </a>
        </div>
    );
}