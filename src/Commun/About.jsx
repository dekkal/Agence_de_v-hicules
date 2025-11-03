import React from 'react'
import cover from "./../assets/cover.jpg"


function About() {
  return (
    <div>
      
              {/* About Us Section */}
              <section className="section-2  py-5">
                <div className="container">
                  <div className="row">
                    <div className="col-md-6">
                      <img src={cover}  className="w-100" />
                    </div>
                    <div className="col-md-6 pt-6">
                      <h2>À propos de nous </h2>
                  
                     
                      <p>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos, dolore consequuntur facere voluptate quibusdam aliquid. Maiores iure, ab non, quas natus hic dolorem tenetur iusto voluptatem ullam perferendis, deserunt accusamus!
                      </p>
                    </div>
                  </div>
                </div>
              </section>


  


    </div>
  )
}

export default About
