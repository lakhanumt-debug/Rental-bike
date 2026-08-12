export default function MapEmbed() {
  return (
    <div className="mapFrame" aria-label="Rental Point location on Google Maps">
      <iframe
        title="Rental Point Google Map"
        // src="https://www.google.com/maps?q=San%20Francisco%20Ferry%20Building&output=embed"
        // src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7360.560887725452!2d75.8698417!3d22.7178154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd0ba3c81f99%3A0x1beeb0a35b8b2af6!2sRental%20Riders%20-%20Rent%20a%20Car%2C%20Bike%2C%20or%20Scooty%20in%20Indore!5e0!3m2!1sen!2sin!4v1786523729239!5m2!1sen!2sin" 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.2589293272385!2d75.86942410000002!3d22.7186154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd19417b4da3%3A0xa76e183ba0548984!2sRental%20Point!5e0!3m2!1sen!2sin!4v1786524417983!5m2!1sen!2sin"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}