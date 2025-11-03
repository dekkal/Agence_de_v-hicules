import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import SlideCard from "../Commun/Cars";
import './../assets/style.scss'







function Cover(){


    return(
        <>

     
         <section className="section-1">
          
          <div className="hero d-flex align-items-center">
           
            <div className="container-fluid py-5">

             
            <div className="text-center">
                <span>Votre mobilité, notre priorité</span>
                <h1>Louez votre voiture en toute simplicité<br />
               
                
                </h1>
                <p>
                   Tourisme, affaires ou utilitaires : nous avons le véhicule qu’il vous faut, avec ou sans chauffeur.
                </p>
                <div className="mt-4">
                  <a className="btn btn-primary large">Réserver maintenant</a>
                  <a className="btn btn-secondary ms-2 large">Voir nos véhicules</a>
                </div>
                </div>
        </div>
        </div>
    </section>
        
        </>
    );
}


export default Cover;