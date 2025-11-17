import React, { useState } from 'react'
import Icon from './Icon'
import Filter from './Filter'
import Modal from './Modal'


export default function Header() {

    const [modal, setModal] = useState(false);
    const [city, setCity] = useState("");
    const [guests, setGuests] = useState(0);


    return (
        <>
            <div className='w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 '>
                <div className="sm:w-full">
                    <Icon />
                </div>
                <div className="sm:w-full sm:max-w-sm"
                    onClick={() => {
                        setModal(true)
                    }}>
                    <Filter
                        city={city}
                        guests={guests} />
                </div>
                <div>
                    {modal && <Modal
                        city={city}
                        setCity={setCity}

                        setGuests={setGuests}
                        open={modal}
                        onClose={() => setModal(false)}
                    />}

                </div>
            </div>
        </>

    )
}
