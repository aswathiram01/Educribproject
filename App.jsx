import Contact from "./contact"
function App(){
    return(
        <div className="flex left">
        <div className="flex">
            <Contact 
            img="\src\assets\images\kuriakose college.jpg"
            name='Kuriakose Gregorios College'
            address='Aided institution under Mahatma Gandhi University. Accredited with
                NAAC A grade. Offers UG, PG & research programs in arts, science,
                and commerce.' 
            link='https://kgcollege.ac.in'
            place='Pampady, Kottayam, Kerala'/>
            <Contact 
            img="\src\assets\images\Ns college.jpg"
            name='Nadar saraswathi college of arts and Science'
            address='Afflitiated with mother theresa womens university' 
            link='https://nscollege.org.in/'
            place='Periyakulam,Theni'/>
            <Contact 
            img="\src\assets\images\rathinam.jpg"
            name='Rathinam college of Arts And science'
            address='Afflitiated with mother theresa womens university' 
            place='Eachanari,coimbatore'
            link='https://rathinamcollege.ac.in/'
            />
        </div>
       </div>

    )
}
export default App;