import React, { use } from 'react';
import userImg from '../../assets/Group.png'
import flagImg from '../../assets/Group (1).png'

const AvailablePlayers = ({ playersPromise }) => {
    const playerData = use(playersPromise)
    console.log(playerData)
    return (
        <div className='max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4'>
            {
                playerData.map(player=> <div className="card bg-base-100  shadow-sm p-4">
                <figure>
                    <img
                        src={player.player_image}
                        alt="Shoes"
                        className='w-full h-[300px] object-cover' />
                </figure>
                <div className="">
                    <div className='flex items-center mt-4'>  <img src={userImg} alt="" />
                        <h2 className="card-title ml-1">{player.player_name}</h2>
                    </div>

                    <div className='flex justify-between border-b-1 border-gray-300 pb-2 mt-3'>
                        <div className='flex items-center '>
                            <img className='w-[16px] h-[16px] mr-1' src={flagImg} alt="" />
                            <span>{player.country}</span>
                        </div>
                        <button className='btn'>All-Rounder</button>
                    </div>

                    <div className='flex justify-between'>
                        <span className='font-bold'>Rating</span>
                        <span>{player.all_rounder_rating}</span>
                    </div>

                    <div className='flex justify-between mt-3'>
                        <span className='font-bold'>{player.batting_style}</span>
                        <span>{player.bowling_style}</span>
                    </div>

                    <div className="flex justify-between mt-3">
                        <span className='font-bold'>Price:${player.prize_usd}</span>
                        <button className="btn">Choose Player</button>
                    </div>
                </div>
            </div>)
            }
           
        </div>
    );
};

export default AvailablePlayers;