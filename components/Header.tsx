"use client";

import { useRouter } from 'next/navigation';
import { RxCaretLeft, RxCaretRight } from 'react-icons/rx';
import { twMerge } from 'tailwind-merge';
import { HiHome } from 'react-icons/hi';
import { BiSearch } from 'react-icons/bi';
import { AiOutlinePlus } from 'react-icons/ai';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import { FaUserAlt } from "react-icons/fa";
import { toast } from 'react-hot-toast';

import useAuthModal from '@/hooks/useAuthModal';
import { useUser } from '@/hooks/useUser';

import Button from './Button';
import useUploadModal from '@/hooks/useUploadModal';

interface HeaderProps {
    children: React.ReactNode;
    className?: string;
}

const Header: React.FC<HeaderProps> = ({
    children,
    className
}) => {
    const authModal = useAuthModal();
    const router = useRouter();

    const supabaseClient = useSupabaseClient();
    const { user } = useUser();

    const uploadModal = useUploadModal();

    const onClickSearch = () => {
        if(!user) {
            return authModal.onOpen();
        }
        router.push('/search');
    }

    const onClickUpload = () => {
        if (!user) {
            return authModal.onOpen();
        }

        return uploadModal.onOpen();
    };

    const handleLogout = async () => {
        const { error } = await supabaseClient.auth.signOut();

        router.refresh();

        if(error) {
            toast.error(error.message);
        } else
            toast.success('Logged out!');
    }

    return (
        <div
            className={twMerge(` 
                h-fit
                bg-gradient-to-b
                from-emerald-800
                p-6
            `,
                className
            )}
        >
            <div className="    
                w-full
                flex
                mb-4
                items-center
                justify-between
            ">
                <div className="
                    hidden
                    md:flex
                    gap-x-2
                    items-center
                ">
                    <button
                        onClick={() => router.back()}
                        className="
                            rounded-full   
                            bg-black
                            flex
                            items-center
                            justify-center
                            hover:opacity-75
                            transition
                        "
                    >
                        <RxCaretLeft className='text-white' size={35} />
                    </button>
                    <button
                        onClick={() => router.forward()}
                        className="
                            rounded-full   
                            bg-black
                            flex
                            items-center
                            justify-center
                            hover:opacity-75
                            transition
                        "
                    >
                        <RxCaretRight className='text-white' size={35} />
                    </button>
                </div>
                <div className="
                    flex
                    md:hidden
                    items-center
                    gap-x-2
                ">
                    <button
                        onClick={() => router.push('/')} 
                        className="
                            rounded-full
                            p-2
                            bg-white
                            flex
                            items-center
                            justify-center
                            hover:opacity-75
                            transition
                        ">
                        <HiHome className="text-black size={20}" />
                    </button>
                    <button
                        onClick={onClickSearch} 
                        className="
                            rounded-full
                            p-2
                            bg-white
                            flex
                            items-center
                            justify-center
                            hover:opacity-75
                            transition
                        ">
                        <BiSearch className="text-black size={20}" />
                    </button>

                    <button
                        onClick={onClickUpload}
                        className="
                            rounded-full
                            p-2
                            bg-white
                            flex
                            items-center
                            justify-center
                            hover:opacity-75
                            transition
                        ">
                        <AiOutlinePlus className="text-black size={20}" />
                    </button>


                </div>
                <div
                    className="
                        flex
                        justify-between
                        items-center
                        gap-x-4
                        "
                >
                    {user ? (
                        <div 
                            className="
                                flex
                                gap-x-4
                                items-center
                            "
                        > 
                        <Button
                            onClick={handleLogout}
                            className="bg-white px-6 py-2"
                        >
                            Logout
                        </Button>
                        <Button
                            onClick={() => router.push('/')}
                            className="bg-white"
                        >
                            <FaUserAlt />
                        </Button>
                        </div>
                    ) : (
                        <>
                            <div>
                                <Button
                                    onClick={authModal.onOpen}
                                    className="
                                        bg-transparent
                                        text-neutral-300
                                        font-medium
                                    "
                                >
                                    Sign Up
                                </Button>
                            </div>
                            <div>
                                <Button
                                    onClick={authModal.onOpen}
                                    className="
                                        bg-white
                                        px-6
                                        py-2
                                    "
                                >
                                    Login
                                </Button>
                            </div>
                        </>
                    )}
                </div>
            </div>
            {children}
        </div>
    );
}

export default Header;