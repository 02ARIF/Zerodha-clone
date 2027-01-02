import {render,screen} from '@testing-library/react'
import '@testing-library/jest-dom'
import Hero from '../landing_page/home/Hero';


describe('Hero Component',()=>{
    test('renders hero image',()=>{
        render(<Hero/>);
        const heroImage = screen.getByAltText('hero');
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute('src','media/images/homeHero.png')
    });
    test('renders signup button', () => {
    render(<Hero />);
    expect(screen.getByRole('button', { name: /signup now/i })).toBeInTheDocument();
    })
})
