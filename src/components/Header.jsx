import React from 'react'

const Header = () => {
    return (
        <div>
            <header className='px-14 py-3 bg-[#EDEDED]'>
                <div className='flex justify-between items-center'>
                    <h2 className='font-normal text-base'>Адрес не выбран</h2>
                    <div className='flex items-center gap-5'>
                        <img src="/image.png" alt="sun-img" className='size-5 ' />
                        <h2 className='font-normal text-base'>Регистрация/Авторизация</h2>
                        <img src="/image copy.png" alt="country-logo" className='size-5' />
                    </div>
                </div>
            </header>
        </div>
    )
}

export default Header