import React, { Component } from 'react';
import { ResumeData } from '../resumeData';


interface CertificationsProps {
  resumeData: ResumeData;
}


export default class Certifications extends Component<CertificationsProps> {
  render() {
    const { resumeData } = this.props;
    return (
      <section id="certifications" className="s-testimonials target-section">
        <div className="s-testimonials__bg"></div>
        <div className="row s-testimonials__header">
            <div className="column large-12">
                <h3>Certifications</h3>
            </div>
        </div>
        <div className="row s-testimonials__content">
            <div className="column">
                <div className="swiper-container testimonial-slider">
                    <div className="swiper-wrapper">
                        {
                          resumeData.certifications.map((item)=>{
                            return(
                              <div key={`${item.name}-${item.company}`} className="testimonial-slider__slide swiper-slide">
                                <div className="testimonial-slider__author">
                                    {item.icon && (
                                      <img
                                        src={item.icon}
                                        alt={`${item.name} icon`}
                                        className="testimonial-slider__avatar"
                                      />
                                    )}
                                    <cite className="testimonial-slider__cite">
                                        <strong>{item.name}</strong>
                                        <span>{item.company}</span>
                                    </cite>
                                </div>
                                <p>
                                  <a href={item.link} aria-label={`View ${item.name} certificate`}>
                                    View certificate
                                  </a>
                                </p>
                            </div>
                            )
                          })
                        }

                    </div>
                    <div className="swiper-pagination"></div>
                </div>
            </div>
        </div>
    </section>
    );
  }
}