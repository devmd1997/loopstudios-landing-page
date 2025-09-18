'use client'

import { useMediaQuery } from "@mui/material";
import { CSSProperties, useEffect, useState } from "react";

interface CreationItem {
    image: string;
    title: string;
}

const creationList: CreationItem[] = [
    {
        image: 'image-deep-earth.jpg',
        title: 'Deep\nEarth'
    },
    {
        image: 'image-night-arcade.jpg',
        title: 'Night\nArcade'
    },
    {
        image: 'image-soccer-team.jpg',
        title: 'Soccer\nTeam',
    },
    {
        image: 'image-grid.jpg',
        title: 'The\nGrid'
    },
    {
        image: 'image-from-above.jpg',
        title: 'From Up\nAbove VR'
    },
    {
        image: 'image-pocket-borealis.jpg',
        title: 'Pocket\nBorealis'
    },
    {
        image: 'image-curiosity.jpg',
        title: 'The\nCuriosity'
    },
    {
        image: 'image-fisheye.jpg',
        title: 'Make it\nFisheye'
    }
]

export default function Creations() {
    const isDesktop = useMediaQuery('(min-width: 1440px)');

    const SeeAllButton = () => <button className="see-all-button">
               See All 
            </button>
    return (
        <section className="creation-section">
            <div className="creation-header">
                <h2>Our Creations</h2>
                {isDesktop && <SeeAllButton />}
            </div>
            <div className="creation-list">
                {creationList.map((item, index) => (<CreationItemComponent key={index} {...item} />))}
            </div>
            {!isDesktop && <SeeAllButton />}
        </section>
    )
}

function CreationItemComponent ({image, title}: CreationItem) {
    const isNotMobile = useMediaQuery('(min-width: 1440px)');
    const imageUrlMobile = `/mobile/${image}`;
    const imageUrlDesktop = `/desktop/${image}`;

    const [imageUrl, setImageUrl] = useState(imageUrlMobile);

    useEffect(() => {
        setImageUrl(isNotMobile ? imageUrlDesktop : imageUrlMobile);
    }, [imageUrlDesktop, imageUrlMobile, isNotMobile])

    const style: CSSProperties = {
        backgroundImage: `url("${imageUrl}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
    }
    return (
        <div className="creation-item group" style={style}>
            {/* This div creates the gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent group-hover:bg-white/75 transition-colors" />
            <span className="creation-item-title text-preset-5 text-white uppercase whitespace-pre-line text-left group-hover:text-black">{title}</span>
        </div>
    )
}