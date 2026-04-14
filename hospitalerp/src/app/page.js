"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import Image from 'next/image'
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";


export default function page() {
    return (
        <div>
            { /* slider section */}
            <div className='slider_section'>
                <div className='container'>
                    <div className='slider_wr'>
                        <div className='slider_left'>
                            <div className='slider_main'>
                                <h4>Welcome to our Hospital</h4>
                                <h1>We Are Here to Here and Heal  Your Helath Problems</h1>
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since.</p>
                                <div className='slider_anch'>
                                    <a className='btn_main btn_primary' href='#'>Get Started</a>
                                    <a className='btn_main btn_secondary' href='#'>Contact Us</a>
                                </div>
                            </div>
                            <div className='slider_recover'>
                                <div className='recover_01'>
                                    <Image
                                        src="/assets/image_01.png"
                                        alt=""
                                        width={50}
                                        height={50}
                                    />
                                    <Image
                                        src="/assets/image_02.png"
                                        alt=""
                                        width={50}
                                        height={50}
                                    />
                                    <Image
                                        src="/assets/image_03.png"
                                        alt=""
                                        width={50}
                                        height={50}
                                    />
                                    <Image
                                        src="/assets/image_04.png"
                                        alt=""
                                        width={50}
                                        height={50}
                                    />
                                </div>
                                <div className='recover'>
                                    <h4>150K+</h4>
                                    <p>PATIENTS RECOVER</p>
                                </div>
                                <div className='recover'>
                                    <h4>180+</h4>
                                    <p>SPECIALIST DOCTOR</p>
                                </div>
                            </div>
                        </div>
                        <div className='slider_right'>
                            <Image
                                src="/assets/slider_01.webp"
                                alt="image_01"
                                width={612}
                                height={408}
                                style={{ width: "100%", height: "auto" }}
                            />
                        </div>
                    </div>
                </div>
            </div>
            {/* features section */}
            <div className='features_section'>
                <div className='container'>
                    <div className='features_wr'>
                        <div className='features_item'>
                            <Image
                                src="/assets/image_05.png"
                                alt=""
                                width={60}
                                height={60}
                            />
                            <h3>Quality & Safety</h3>
                            <p>Our Delmont hospital utilizes state of the art technology and employs a team of true experts.</p>
                        </div>
                        <div className='features_item'>
                            <Image
                                src="/assets/image_06.png"
                                alt=""
                                width={60}
                                height={60}
                            />
                            <h3>Leading Technology</h3>
                            <p>Our Delmont hospital utilizes state of the art technology and employs a team of true experts.</p>
                        </div>
                        <div className='features_item'>
                            <Image
                                src="/assets/image_07.png"
                                alt=""
                                width={60}
                                height={60}
                            />
                            <h3>Experts by Experience</h3>
                            <p>Our Delmont hospital utilizes state of the art technology and employs a team of true experts.</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* about section */}
            <div className='about_section'>
                <div className='container'>
                    <div className='about_wr'>
                        <div className='about_left'>
                            <Image
                                src="/assets/image_08.png"
                                alt=""
                                width={650}
                                height={678}
                            />
                        </div>
                        <div className='about_right'>
                            <div className='about_right_wrp'>
                                <h4>WHY CHOOSE US</h4>
                                <h2>Heart Surgery Specialist Expert Doctors</h2>
                                <p>Chest pain is the most common warning sign of a heart attack. But there can be other symptoms, too, like lightheadedness.</p>
                            </div>
                            <div className='about_right_grid'>
                                <div className='about_items'>
                                    <Image
                                        src="/assets/image_09.png"
                                        alt=""
                                        width={40}
                                        height={40}
                                    />
                                </div>
                                <div className='about_item'>
                                    <h4>Heart Transplante</h4>
                                    <p>Heart symptoms call us for immediate</p>
                                </div>
                                <div className='about_items'>
                                    <Image
                                        src="/assets/image_10.png"
                                        alt=""
                                        width={40}
                                        height={40}
                                    />
                                </div>
                                <div className='about_item'>
                                    <h4>Heart Surgery</h4>
                                    <p>Heart is get replaced with healthier</p>
                                </div>
                            </div>
                            <div className='about_main'>
                                <div className='about_main_first'>
                                    <Image
                                        src="/assets/image_11.png"
                                        alt=""
                                        width={180}
                                        height={100}
                                    />
                                </div>
                                <div className='about_main_first'>
                                    <h4>Our Cardiology Hospital Services Manufacture Found In 1996</h4>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </div>
            {/* service section */}
            <div className='service_section'>
                <div className='container'>
                    <div className='service_wr'>
                        <div className='service_main'>
                            <p>OUR SERVICES</p>
                            <h2>We Care Our Patients.</h2>
                            <Image
                                src="/assets/image_12.png"
                                alt=""
                                width={60}
                                height={60}
                            />
                        </div>
                        <div className='service_grid'>
                            <div className='service_item'>
                                <div className='itms_service'>
                                    <Image
                                        src="/assets/image_13.png"
                                        alt=""
                                        width={50}
                                        height={50}
                                    />
                                </div>
                                <h3>Health Check</h3>
                                <p>We offer extensive medical procedures to outbound & inbound patients what it is and we are very proud achievement staff</p>
                            </div>
                            <div className='service_item'>
                                <div className='itms_service'>
                                    <Image
                                        src="/assets/image_14.png"
                                        alt=""
                                        width={50}
                                        height={50}
                                    />
                                </div>
                                <h3>Operation Theater</h3>
                                <p>We offer extensive medical procedures to outbound & inbound patients what it is and we are very proud achievement staff</p>
                            </div>
                            <div className='service_item'>
                                <div className='itms_service'>
                                    <Image
                                        src="/assets/image_15.png"
                                        alt=""
                                        width={50}
                                        height={50}
                                    />
                                </div>
                                <h3>Pharmacy Support</h3>
                                <p>We offer extensive medical procedures to outbound & inbound patients what it is and we are very proud achievement staff</p>
                            </div>
                            <div className='service_item'>
                                <div className='itms_service'>
                                    <Image
                                        src="/assets/image_16.png"
                                        alt=""
                                        width={50}
                                        height={50}
                                    />
                                </div>
                                <h3>Ambulance Car</h3>
                                <p>We offer extensive medical procedures to outbound & inbound patients what it is and we are very proud achievement staff</p>
                            </div>
                            <div className='service_item'>
                                <div className='itms_service'>
                                    <Image
                                        src="/assets/image_17.png"
                                        alt=""
                                        width={50}
                                        height={50}
                                    />
                                </div>
                                <h3>Lat Tests</h3>
                                <p>We offer extensive medical procedures to outbound & inbound patients what it is and we are very proud achievement staff</p>
                            </div>
                            <div className='service_item'>
                                <div className='itms_service'>
                                    <Image
                                        src="/assets/image_18.png"
                                        alt=""
                                        width={50}
                                        height={50}
                                    />
                                </div>
                                <h3>Intensive Care</h3>
                                <p>We offer extensive medical procedures to outbound & inbound patients what it is and we are very proud achievement staff</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* team section */}
            <div className='team_section'>
                <div className='container'>
                    <div className='team_wr'>
                        <div className='team_main'>
                            <p>Our Doctors</p>
                            <h2>Meet Our Trusted Doctors</h2>
                        </div>
                        {/* <div className='team_grid'>
                            <div className='team_item'>
                                <div className='team_item_01'>
                                    <Image
                                        src="/assets/image_19.png"
                                        alt=""
                                        width={320}
                                        height={400}
                                    />
                                    <div className='team_anch'>
                                        <a href='#'><FaFacebook /></a>
                                        <a href='#'><FaTwitter /></a>
                                        <a href='#'><FaYoutube /></a>
                                    </div>
                                </div>
                                <div className='team_item_02'>
                                    <h3>Dr. Shilpa Roy</h3>
                                    <p>Dermatology</p>
                                </div>
                            </div>
                            <div className='team_item'>
                                <div className='team_item_01'>
                                    <Image
                                        src="/assets/image_20.png"
                                        alt=""
                                        width={320}
                                        height={400}
                                    />
                                    <div className='team_anch'>
                                        <a href='#'><FaFacebook /></a>
                                        <a href='#'><FaTwitter /></a>
                                        <a href='#'><FaYoutube /></a>
                                    </div>
                                </div>
                                <div className='team_item_02'>
                                    <h3>Dr. Julian Scott</h3>
                                    <p>Neurology</p></div>
                            </div>
                            <div className='team_item'>
                                <div className='team_item_01'>
                                    <Image
                                        src="/assets/image_21.png"
                                        alt=""
                                        width={320}
                                        height={400}
                                    />
                                    <div className='team_anch'>
                                        <a href='#'><FaFacebook /></a>
                                        <a href='#'><FaTwitter /></a>
                                        <a href='#'><FaYoutube /></a>
                                    </div>
                                </div>
                                <div className='team_item_02'>
                                    <h3>Dr. Henry Caldwell</h3>
                                    <p>Cardiology</p>
                                </div>
                            </div>
                            <div className='team_item'>
                                <div className='team_item_01'>
                                    <Image
                                        src="/assets/image_22.png"
                                        alt=""
                                        width={320}
                                        height={400}
                                    />
                                    <div className='team_anch'>
                                        <a href='#'><FaFacebook /></a>
                                        <a href='#'><FaTwitter /></a>
                                        <a href='#'><FaYoutube /></a>
                                    </div>
                                </div>
                                <div className='team_item_02'>
                                    <h3>Dr.Aarti Sharma</h3>
                                    <p>Endocrinology</p>
                                </div>
                            </div>
                        </div> */}




                        <Swiper
                            modules={[Navigation, Pagination, Autoplay]}
                            navigation
                            pagination={{ clickable: true }}
                            autoplay={{ delay: 3000 }}
                            loop={true}
                            spaceBetween={30}
                            slidesPerView={3}
                            breakpoints={{
                                320: { slidesPerView: 1 },
                                640: { slidesPerView: 2 },
                                1024: { slidesPerView: 3 },
                            }}
                        >

                            <div className='team_grid'>
                                <SwiperSlide>
                                    <div className="team_item">
                                        <div className="team_item_01">
                                            <Image src="/assets/image_19.png" alt="" width={320} height={400} />
                                            <div className="team_anch">
                                                <a href="#"><FaFacebook /></a>
                                                <a href="#"><FaTwitter /></a>
                                                <a href="#"><FaYoutube /></a>
                                            </div>
                                        </div>
                                        <div className="team_item_02">
                                            <h3>Dr. Shilpa Roy</h3>
                                            <p>Dermatology</p>
                                        </div>
                                    </div>
                                </SwiperSlide>

                                <SwiperSlide>
                                    <div className="team_item">
                                        <div className="team_item_01">
                                            <Image src="/assets/image_20.png" alt="" width={320} height={400} />
                                            <div className="team_anch">
                                                <a href="#"><FaFacebook /></a>
                                                <a href="#"><FaTwitter /></a>
                                                <a href="#"><FaYoutube /></a>
                                            </div>
                                        </div>
                                        <div className="team_item_02">
                                            <h3>Dr. Julian Scott</h3>
                                            <p>Neurology</p>
                                        </div>
                                    </div>
                                </SwiperSlide>

                                <SwiperSlide>
                                    <div className="team_item">
                                        <div className="team_item_01">
                                            <Image src="/assets/image_21.png" alt="" width={320} height={400} />
                                            <div className="team_anch">
                                                <a href="#"><FaFacebook /></a>
                                                <a href="#"><FaTwitter /></a>
                                                <a href="#"><FaYoutube /></a>
                                            </div>
                                        </div>
                                        <div className="team_item_02">
                                            <h3>Dr. Henry Caldwell</h3>
                                            <p>Cardiology</p>
                                        </div>
                                    </div>
                                </SwiperSlide>

                                <SwiperSlide>
                                    <div className="team_item">
                                        <div className="team_item_01">
                                            <Image src="/assets/image_22.png" alt="" width={320} height={400} />
                                            <div className="team_anch">
                                                <a href="#"><FaFacebook /></a>
                                                <a href="#"><FaTwitter /></a>
                                                <a href="#"><FaYoutube /></a>
                                            </div>
                                        </div>
                                        <div className="team_item_02">
                                            <h3>Dr.Aarti Sharma</h3>
                                            <p>Endocrinology</p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="team_item">
                                        <div className="team_item_01">
                                            <Image src="/assets/image_19.png" alt="" width={320} height={400} />
                                            <div className="team_anch">
                                                <a href="#"><FaFacebook /></a>
                                                <a href="#"><FaTwitter /></a>
                                                <a href="#"><FaYoutube /></a>
                                            </div>
                                        </div>
                                        <div className="team_item_02">
                                            <h3>Dr.Aarti Sharma</h3>
                                            <p>Endocrinology</p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="team_item">
                                        <div className="team_item_01">
                                            <Image src="/assets/image_20.png" alt="" width={320} height={400} />
                                            <div className="team_anch">
                                                <a href="#"><FaFacebook /></a>
                                                <a href="#"><FaTwitter /></a>
                                                <a href="#"><FaYoutube /></a>
                                            </div>
                                        </div>
                                        <div className="team_item_02">
                                            <h3>Dr.Aarti Sharma</h3>
                                            <p>Endocrinology</p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="team_item">
                                        <div className="team_item_01">
                                            <Image src="/assets/image_21.png" alt="" width={320} height={400} />
                                            <div className="team_anch">
                                                <a href="#"><FaFacebook /></a>
                                                <a href="#"><FaTwitter /></a>
                                                <a href="#"><FaYoutube /></a>
                                            </div>
                                        </div>
                                        <div className="team_item_02">
                                            <h3>Dr.Aarti Sharma</h3>
                                            <p>Endocrinology</p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="team_item">
                                        <div className="team_item_01">
                                            <Image src="/assets/image_22.png" alt="" width={320} height={400} />
                                            <div className="team_anch">
                                                <a href="#"><FaFacebook /></a>
                                                <a href="#"><FaTwitter /></a>
                                                <a href="#"><FaYoutube /></a>
                                            </div>
                                        </div>
                                        <div className="team_item_02">
                                            <h3>Dr.Aarti Sharma</h3>
                                            <p>Endocrinology</p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            </div>
                        </Swiper>
                    </div>
                </div>
                {/* appoiment section */}
                <div className='apooiment_section' >
                    <div className='container'>
                        <div className='appoiment_wr'>

                            <Image
                                src="/assets/image_24.png"
                                alt=""
                                width={1950}
                                height={800}
                                style={{ width: "100%", height: "auto" }}
                            />
                            <div className='appoiment_02'>
                                <h2>Feel Better, Live Healthier Start With Clinexa</h2>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
                                <a href='#'>Book Appointment</a>
                            </div>

                        </div>
                    </div>
                </div >
                {/* FAQ SECTION */}
                <div className='faq_section' >
                    <div className='container'>
                        <div className='faq_right_wrap'>
                            <div className='faq_left'>
                                <h4>FAQ</h4>
                                <h2>Frequently Asked Questions</h2>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.</p>
                            </div>
                            <div className='faq_right'>
                                <a href='#'>How can I book an appointment? </a>
                                {/* <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut neque efficitur, efficitur purus non, vulputate arcu. Curabitur eu leo ac augue commodo luctus. Nunc sed nibh vitae tellus luctus vestibulum et a tellus</p> */}
                                <a href='#'>Do You accept insurance?</a>
                                <a href='#'>What are Your opening hours?</a>
                                <a href='#'>What if I need to cancel or reschedule my appointment?<br />ravico?</a>
                                <a href='#'>Do you accept walk-in patients?</a>
                                <a href='#'>Is emergency care avialable?</a>
                            </div>
                        </div>
                    </div>
                </div >
                {/* blog section */}
                <div className='blog_section' >
                    <div className='container'>
                        <div className='blog_wr'>
                            <p>Blog</p>
                            <h2>Health Tips, News & Expert Advice</h2>
                        </div>
                        <div className='blog_grid'>
                            <div className='blog_items'>
                                <div className='blogs_01'>
                                    <Image
                                        src="/assets/image_27.png"
                                        width={450}
                                        height={250}
                                        alt="Picture of the author"
                                        style={{ width: "100%", height: "auto" }}
                                    />
                                </div>
                                <div className='blogs_02'>
                                    <h3>Caring for Your Child's Health: <br />Essentials for Parents</h3>
                                    <p>Phasellus sit amet odio ex. Pellentesque id enim sed lectus consectetur consequat faucibus vel augue.</p>
                                    <a href='#'>Read More</a>
                                </div>
                            </div>
                            <div className='blog_items'>
                                <div className='blogs_01'>
                                    <Image
                                        src="/assets/image_26.png"
                                        width={450}
                                        height={250}
                                        alt="Picture of the author"
                                        style={{ width: "100%", height: "auto" }}
                                    />
                                </div>
                                <div className='blogs_02'>
                                    <h3>Early Screenings Save Lives: Here’s Why</h3>
                                    <p>Phasellus sit amet odio ex. Pellentesque id enim sed lectus consectetur consequat faucibus vel augue.</p>
                                    <a href='#'>Read More</a>
                                </div>
                            </div>
                            <div className='blog_items'>
                                <div className='blogs_01'>
                                    <Image
                                        src="/assets/image_25.png"
                                        width={450}
                                        height={250}
                                        alt="Picture of the author"
                                        style={{ width: "100%", height: "auto" }}
                                    />
                                </div>
                                <div className='blogs_02'>
                                    <h3>Top Reasons to Schedule a Dental Visit This Year</h3>
                                    <p>Phasellus sit amet odio ex. Pellentesque id enim sed lectus consectetur consequat faucibus vel augue.</p>
                                    <a href='#'>Read More</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div >
                {/* footer section */}
                <div className='footer_section' >
                    <div className='container'>
                        <div className='footer_grid'>
                            <div className='footer_left'>
                                <div className='footer_items'>
                                    <div className='nav_01'>
                                        <Image
                                            src="/assets/footer_icons.png"
                                            alt=""
                                            width={40}
                                            height={40}
                                        />
                                        <a href='#'>Sanskar</a>
                                    </div>
                                    <p>Donec rhoncus sapien sed dui pulvinar, sed dignissim ex tempus. Integer porttitor euismod dolor, ut tempor nisl ultrices ac. Donec consequat sapien est.</p>
                                    <div className='footer_item_icons'>
                                        <a href='#'><FaFacebook /></a>
                                        <a href='#'><FaTwitter /></a>
                                        <a href='#'><FaInstagram /></a>
                                        <a href='#'><FaLinkedinIn /></a>
                                    </div>
                                </div>
                            </div>
                            <div className='footer_right'>
                                <div className='footer_items'>
                                    <h4>Quick Links</h4>
                                    <p>Home</p>
                                    <p>About</p>
                                    <p>Service</p>
                                    <p>Appointment</p>
                                    <p>Contact</p>
                                </div>
                                <div className='footer_items'>
                                    <h4>Resources</h4>
                                    <p>Privacy Policy</p>
                                    <p>Term & Condition</p>
                                    <p>Documentation</p>
                                    <p>Career</p>
                                    <p>Blog</p>
                                </div>
                                <div className='footer_items'>
                                    <h4>Support</h4>
                                    <p>FAQ</p>
                                    <p>Help Center</p>
                                    <p>Appointment Guide</p>
                                    <p>Payment Info</p>
                                    <p>Contact Support</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div >
            </div>
        </div>
    )
}

