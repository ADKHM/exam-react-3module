import React from 'react'

const Hero = () => {
    return (
        <main>
            <section className='px-16 py-7'>
                <div className='flex justify-between'>
                    <img src="/image copy 2.png" alt="logo" className='size-40 ' />
                    <div className='flex gap-14 items-center'>
                        <div className='flex gap-0'>
                            <input type="text" name="" id="input" className='w-[320px] py-3.5 px-4 rounded-l-md border border-[#FF3139] border-solid placeholder:text-[#777777] outline-none' placeholder='Поиск товаров...' />
                            <button className='flex justify-center items-center bg-[#FF3139] w-[70px] py-3.5 px-4 text-white font-normal text-base'>Search</button>
                        </div>
                        <nav className='flex gap-4'>
                            <a href="" className='font-normal text-base '>Мониторы</a>
                            <a href="" className='font-normal text-base '>Наушники</a>
                            <a href="" className='font-normal text-base '>Мыши</a>
                            <a href="" className='font-normal text-base '>Клавиатуры</a>
                        </nav>
                        <div className='flex gap-4 items-center'>
                            <img src="/image copy 3.png" alt="icon-person" className='size-5' />
                            <img src="/image copy 4.png" alt="icon-like" className='size-5' />
                            <img src="/image copy 5.png" alt="icon-price" className='size-5' />
                            <img src="/image copy 6.png" alt="icon-korzinka" className='size-5' />
                        </div>
                    </div>
                </div>
                <div className='mt-10'>
                    <div className='flex justify-between gap-10 items-center'>
                        <div className='flex flex-col gap-5 w-[320px]'>
                            {/* item1 */}
                            <div className='w-full flex justify-between items-center'>
                                <div className='flex gap-2.5'>
                                    <img src="/image copy 7.png" alt="phone-img" className='size-5' />
                                    <h2 className='font-normal text-base '>Комплектующие</h2>
                                </div>
                                <img src="/image copy 8.png" alt="next-icon" className='size-5' />
                            </div>
                                {/* item2 */}
                            <div className='w-full flex justify-between items-center'>
                                <div className='flex gap-2.5'>
                                    <img src="/image copy 9.png" alt="phone-img" className='size-5' />
                                    <h2 className='font-normal text-base'>Консоли, VR и смарт станции</h2>
                                </div>
                                <img src="/image copy 8.png" alt="next-icon" className='size-5' />
                            </div>
                            {/* item3 */}
                            <div className='w-full flex justify-between items-center'>
                                <div className='flex gap-2.5'>
                                    <img src="/image copy 10.png" alt="phone-img" className='size-5' />
                                    <h2 className='font-normal text-base '>Сетевое оборудование</h2>
                                </div>
                                <img src="/image copy 8.png" alt="next-icon" className='size-5' />
                            </div>
                            {/* item4 */}
                            <div className='w-full flex justify-between items-center'>
                                <div className='flex gap-2.5'>
                                    <img src="/image copy 11.png" alt="phone-img" className='size-5' />
                                    <h2 className='font-normal text-base'>Периферия и аксессуары</h2>
                                </div>
                                <img src="/image copy 8.png" alt="next-icon" className='size-5' />
                            </div>
                                {/* item5 */}
                            <div className='w-full flex justify-between items-center'>
                                <div className='flex gap-2.5'>
                                    <img src="/image copy 12.png" alt="phone-img" className='size-5' />
                                    <h2 className='font-normal text-base '>Мониторы и моноблоки</h2>
                                </div>
                                <img src="/image copy 8.png" alt="next-icon" className='size-5' />
                            </div>
                            {/* item6 */}
                            <div className='w-full flex justify-between items-center'>
                                <div className='flex gap-2.5'>
                                    <img src="/image copy 13.png" alt="phone-img" className='size-5' />
                                    <h2 className='font-normal text-base '>Геймерская мебель</h2>
                                </div>
                                <img src="/image copy 8.png" alt="next-icon" className='size-5' />
                            </div>
                            {/* item7 */}
                            <div className='w-full flex justify-between items-center'>
                                <div className='flex gap-2.5'>
                                    <img src="/image copy 14.png" alt="phone-img" className='size-5' />
                                    <h2 className='font-normal text-base '>Промо, Акции и Скидки</h2>
                                </div>
                                <img src="/image copy 8.png" alt="next-icon" className='size-5' />
                            </div>
                            {/* item8 */}
                            <div className='w-full flex justify-between items-center'>
                                <div className='flex gap-2.5'>
                                    <img src="/image copy 15.png" alt="phone-img" className='size-5' />
                                    <h2 className='font-normal text-base '>Новинки</h2>
                                </div>
                                <img src="/image copy 8.png" alt="next-icon" className='size-5' />
                            </div>
                        </div>
                        <div className='w-full object-cover'>
                            <img src="/image copy 16.png" alt="main-hero-image" className='' />
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Hero