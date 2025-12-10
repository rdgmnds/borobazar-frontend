
import { TbTruckDelivery } from "react-icons/tb";
import { PiKeyReturnBold } from "react-icons/pi";
import { MdOutlinePayments } from "react-icons/md";
import { FiGift } from "react-icons/fi";
import { BiSupport } from "react-icons/bi";
import { GrInstagram } from "react-icons/gr";
import { FaYoutube, FaCcVisa, FaCcMastercard, FaCcPaypal, FaFacebookSquare } from "react-icons/fa";
import { FaPix } from "react-icons/fa6";
import { SiAmericanexpress } from "react-icons/si";

import Link from 'next/link';

const Footer = () => {
    return (
        <section>
            <div className="container">
                <div className="flex justify-center py-10 gap-20 border-b border-gray-200">
                    <div className="flex flex-col justify-center items-center text-center">
                        <TbTruckDelivery size={35} color="gray" />
                        <h3 className="text-gray-600 font-semibold">Entrega grátis</h3>
                        <p className="text-gray-500 text-[14px]">Para pedidos acima de R$200</p>
                    </div>

                    <div className="flex flex-col justify-center items-center text-center">
                        <PiKeyReturnBold size={35} color="gray" />
                        <h3 className="text-gray-600 font-semibold">Garantia de 30 dias</h3>
                        <p className="text-gray-500 text-[14px]">Para produtos exclusivos</p>
                    </div>

                    <div className="flex flex-col justify-center items-center text-center">
                        <MdOutlinePayments size={35} color="gray" />
                        <h3 className="text-gray-600 font-semibold">Pagamento seguro</h3>
                        <p className="text-gray-500 text-[14px]">Todos os seus dados protegidos</p>
                    </div>

                    <div className="flex flex-col justify-center items-center text-center">
                        <FiGift size={35} color="gray" />
                        <h3 className="text-gray-600 font-semibold">Presentes especiais</h3>
                        <p className="text-gray-500 text-[14px]">Em todos os meses</p>
                    </div>

                    <div className="flex flex-col justify-center items-center text-center">
                        <BiSupport size={35} color="gray" />
                        <h3 className="text-gray-600 font-semibold">Suporte 24h</h3>
                        <p className="text-gray-500 text-[14px]">Fale conosco em qualquer momento</p>
                    </div>
                </div>

                <div className="flex justify-between py-8">
                    <div className="contactFooter gap-2 flex flex-col">
                        <h2 className="text-gray-700 font-semibold text-[18px]">Fale conosco</h2>
                        <p className="text-gray-600 text-[14px]">Rua Moreira 295 - Vila Brasil - São Paulo/SP</p>
                        <p className="text-gray-600 text-[14px]">atendimento@borobazar.com</p>
                        <h3 className="text-primary font-semibold text-[20px]">11 99999-9999</h3>
                    </div>

                    <div className="productsFooter gap-2 flex flex-col border-l border-gray-200 pl-6">
                        <h2 className="text-gray-700 font-semibold text-[18px]">Produtos</h2>
                        <Link href={"#"} className="text-gray-600 text-[14px] hover:text-primary transition">Promoções</Link>
                        <Link href={"#"} className="text-gray-600 text-[14px] hover:text-primary transition">Novos produtos</Link>
                        <Link href={"#"} className="text-gray-600 text-[14px] hover:text-primary transition">Mais vendidos</Link>
                        <Link href={"#"} className="text-gray-600 text-[14px] hover:text-primary transition">Exclusivos</Link>
                        <Link href={"#"} className="text-gray-600 text-[14px] hover:text-primary transition">Melhores avaliações</Link>
                        <Link href={"#"} className="text-gray-600 text-[14px] hover:text-primary transition">Nossas lojas</Link>
                    </div>

                    <div className="ourCompanyFooter gap-2 flex flex-col">
                        <h2 className="text-gray-700 font-semibold text-[18px]">Nossa empresa</h2>
                        <Link href={"#"} className="text-gray-600 text-[14px] hover:text-primary transition">Entrega</Link>
                        <Link href={"#"} className="text-gray-600 text-[14px] hover:text-primary transition">Legal</Link>
                        <Link href={"#"} className="text-gray-600 text-[14px] hover:text-primary transition">Termos e condições de uso</Link>
                        <Link href={"#"} className="text-gray-600 text-[14px] hover:text-primary transition">Sobre nós</Link>
                        <Link href={"#"} className="text-gray-600 text-[14px] hover:text-primary transition">Pagamento seguro</Link>
                        <Link href={"#"} className="text-gray-600 text-[14px] hover:text-primary transition">Login</Link>
                    </div>

                    <div className="newsletterFooter gap-4 flex flex-col">
                        <h2 className="text-gray-700 font-semibold text-[18px]">Receba nossas informações exclusivas</h2>
                        <p className="text-gray-600 text-[14px]">Se inscreva para receber promoções, avisos e cupons exclusivos</p>

                        <form>
                            <input
                                type="email"
                                placeholder="Digite seu email..."
                                className="border border-gray-300 rounded-md p-2 px-3 text-[16px] w-full outline-none"
                            />
                            <button type="submit" className="bg-primary text-white font-semibold p-2 px-5 mt-3 rounded-md hover:bg-secondary transition cursor-pointer">Cadastrar</button>
                        </form>

                    </div>
                </div>

                <div className="border-t border-gray-200 py-4 flex items-center justify-between gap-4">
                    <div className="socials flex flex-row gap-4">
                        <div className="bg-white rounded-full p-3 border border-gray-200 flex justify-center">
                            <Link href={"#"}>
                                <GrInstagram size={20} color="gray" />
                            </Link>
                        </div>

                        <div className="bg-white rounded-full p-3 border border-gray-200 flex justify-center">
                            <Link href={"#"}>
                                <FaFacebookSquare size={20} color="gray" />
                            </Link>
                        </div>

                        <div className="bg-white rounded-full p-3 border border-gray-200 flex justify-center">
                            <Link href={"#"}>
                                <FaYoutube size={20} color="gray" />
                            </Link>
                        </div>
                    </div>

                    <div className="copyright">
                        <p className="text-gray-500 text-[14px]">2025 - Desenvolvido por Rodrigo Mendes Vasconcelos</p>
                    </div>

                    <div className="payments flex flex-row gap-2">
                        <FaCcVisa size={30} color="gray" className="inline-block mr-2" />
                        <FaCcMastercard size={30} color="gray" className="inline-block mr-2" />
                        <FaCcPaypal size={30} color="gray" className="inline-block mr-2" />
                        <SiAmericanexpress size={30} color="gray" className="inline-block mr-2" />
                        <FaPix size={30} color="gray" className="inline-block mr-2" />
                    </div>

                </div>

            </div>
        </section>
    )
}

export default Footer;