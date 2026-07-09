import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from '../config/emailjs';

export const emailService = {
  /**
   * Sends a contact email using EmailJS
   * @param {Object} templateParams - The parameters to send in the email (name, email, message)
   * @returns {Promise} Resolves when the email is sent successfully
   */
  sendContactEmail: async (templateParams) => {
    try {
      if (!EMAILJS_CONFIG.SERVICE_ID || !EMAILJS_CONFIG.TEMPLATE_ID || !EMAILJS_CONFIG.PUBLIC_KEY) {
        throw new Error('EmailJS credentials are not configured in environment variables.');
      }

      const response = await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams,
        EMAILJS_CONFIG.PUBLIC_KEY
      );
      
      return response;
    } catch (error) {
      console.error('EmailJS Service Error:', error);
      throw error;
    }
  }
};
