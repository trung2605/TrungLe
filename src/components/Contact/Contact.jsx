import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaEnvelope, 
  FaPhoneAlt, 
  FaMapMarkerAlt, 
  FaFacebook, 
  FaPaperPlane, 
  FaInstagram, 
  FaGithub, 
  FaLinkedin, 
  FaArrowRight, 
  FaCheckCircle, 
  FaExclamationCircle, 
  FaCopy, 
  FaCheck,
  FaClock,
  FaBolt,
  FaShieldAlt,
  FaCode,
  FaBriefcase,
  FaFileAlt,
  FaQrcode
} from 'react-icons/fa';
import ZaloIcon from '../ui/icons/ZaloIcon';
import { personalInfo } from '../../data';
import { useTranslation } from 'react-i18next';
import emailService, { generateMailtoLink } from '../../services/emailService';
import { Button } from '../ui/Button';

// TOPIC CHIPS GỢI Ý NHANH (ƯU TIÊN TUYỂN DỤNG BUSINESS ANALYST & HỢP TÁC NGHIỆP VỤ)
const TOPIC_CHIPS = [
  {
    id: 'ba-hiring',
    icon: FaBriefcase,
    labelVi: 'Tuyển dụng Business Analyst (IT BA / Product)',
    labelEn: 'Hiring: Business Analyst Role',
    subjectVi: 'Mời phỏng vấn vị trí IT Business Analyst / Product Analyst',
    subjectEn: 'Interview Opportunity — IT Business Analyst / Product Analyst',
    messageVi: 'Chào Trung, bên mình đã xem qua hồ sơ BA và các tài liệu SRS/BPMN/UAT trên portfolio của bạn. Mời bạn trao đổi thêm về vị trí IT Business Analyst tại công ty chúng tôi.',
    messageEn: 'Hi Trung, we reviewed your BA portfolio and SRS/BPMN/UAT deliverables. We would love to schedule an interview for an IT Business Analyst role on our team.'
  },
  {
    id: 'ba-srs',
    icon: FaFileAlt,
    labelVi: 'Phân tích Nghiệp vụ & Đặc tả BRD/SRS/BPMN',
    labelEn: 'Business Analysis & SRS / BPMN Specs',
    subjectVi: 'Tư vấn khảo sát nghiệp vụ, mô hình hóa BPMN & viết SRS',
    subjectEn: 'Business Requirements Elicitation, BPMN & SRS Documentation',
    messageVi: 'Chào Trung, chúng tôi cần chuẩn hóa quy trình nghiệp vụ As-Is/To-Be, thiết kế Wireframe Figma, viết đặc tả SRS và xây dựng kịch bản nghiệm thu UAT cho hệ thống phần mềm mới.',
    messageEn: 'Hi Trung, we need business process modeling (As-Is/To-Be BPMN), Figma wireframes, atomic SRS specifications, and UAT test scenarios for our upcoming software platform.'
  },
  {
    id: 'vietqr',
    icon: FaQrcode,
    labelVi: 'Quy trình Thanh toán & VietQR',
    labelEn: 'Payment Flow & VietQR Specs',
    subjectVi: 'Tư vấn luồng nghiệp vụ thanh toán tự động VietQR / PayOS',
    subjectEn: 'VietQR / PayOS Payment Reconciliation Workflow',
    messageVi: 'Chào Trung, tôi muốn tham khảo quy trình trạng thái đơn hàng (FSM) và đối soát thanh toán tự động VietQR (<0.5s, 0đ phí) tương tự giải pháp trên biensovip.com.',
    messageEn: 'Hi Trung, I would like to discuss an automated VietQR payment reconciliation workflow and order state machine (FSM) similar to biensovip.com.'
  },
  {
    id: 'web-saas',
    icon: FaCode,
    labelVi: 'Hợp tác Phát triển Website / SaaS',
    labelEn: 'Web & SaaS Product Collaboration',
    subjectVi: 'Hợp tác phát triển Website / Nền tảng SaaS cùng SynapForge',
    subjectEn: 'Web / SaaS Product Delivery Inquiry',
    messageVi: 'Chào Trung, tôi đang có nhu cầu xây dựng hệ thống website/SaaS cho doanh nghiệp và mong muốn trao đổi phạm vi tính năng (Scope) cùng lộ trình triển khai.',
    messageEn: 'Hi Trung, I am looking to build a web/SaaS platform and would like to discuss functional scope, timeline, and delivery milestones.'
  }
];

const Contact = () => {
  const { i18n } = useTranslation();
  const location = useLocation();
  const isEn = (i18n.language || 'vi').startsWith('en');
  const serviceFromNav = location.state?.service;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: serviceFromNav ? `Tư vấn module: ${serviceFromNav}` : '',
    message: serviceFromNav
      ? `Tôi cần tư vấn & báo giá chi tiết về module "${serviceFromNav}" cho hệ thống website của chúng tôi.`
      : ''
  });

  const [selectedTopic, setSelectedTopic] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [errorMessage, setErrorMessage] = useState('');
  const [focusedField, setFocusedField] = useState('');
  const [copiedKey, setCopiedKey] = useState('');

  const rawPhone = personalInfo.contact?.phone || '+84 912158715';
  const cleanPhone = rawPhone.replace(/[^\d]/g, '');
  const zaloDigits = cleanPhone.startsWith('84') ? cleanPhone : cleanPhone.replace(/^0/, '84');
  const telNumber = cleanPhone.startsWith('84') ? `+${cleanPhone}` : `+84${cleanPhone.replace(/^0/, '')}`;
  const zaloUrl = `https://zalo.me/${zaloDigits}`;
  const targetEmail = personalInfo.contact?.email || 'letritrung2605@gmail.com';

  const handleCopy = (text, key) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 2500);
    }
  };

  const handleSelectTopic = (chip) => {
    setSelectedTopic(chip.id);
    setFormData(prev => ({
      ...prev,
      subject: isEn ? chip.subjectEn : chip.subjectVi,
      message: isEn ? chip.messageEn : chip.messageVi
    }));
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    setErrorMessage('');

    try {
      if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
        throw new Error(isEn ? 'Please fill in all required fields.' : 'Vui lòng điền đầy đủ các trường bắt buộc.');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        throw new Error(isEn ? 'Invalid email format.' : 'Địa chỉ email không đúng định dạng.');
      }

      const result = await emailService.sendContactEmail(formData);

      if (result.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setSelectedTopic('');
      } else {
        setSubmitStatus('error');
        setErrorMessage(result.message || (isEn ? 'Could not deliver email automatically.' : 'Không thể gửi email tự động lúc này.'));
      }
    } catch (err) {
      setSubmitStatus('error');
      setErrorMessage(err.message || (isEn ? 'Failed to send message.' : 'Gửi tin nhắn không thành công.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoFallbackUrl = generateMailtoLink(formData);

  return (
    <div style={{ paddingTop: '28px', paddingBottom: '96px', width: '100%', maxWidth: '100%', margin: '0 auto' }}>

      {/* ── 1. HEADER SECTION ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ marginBottom: '32px', textAlign: 'center' }}
      >
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 16px',
          borderRadius: '9999px',
          backgroundColor: 'rgba(34, 197, 94, 0.1)',
          border: '1px solid rgba(34, 197, 94, 0.25)',
          marginBottom: '16px'
        }}>
          <span style={{ position: 'relative', display: 'flex', width: '8px', height: '8px' }}>
            <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', backgroundColor: '#22c55e', opacity: 0.75, animation: 'ping 1.6s cubic-bezier(0, 0, 0.2, 1) infinite' }} />
            <span style={{ position: 'relative', display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#16a34a' }} />
          </span>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11.5px', fontWeight: 600, color: '#15803d', letterSpacing: '0.4px', textTransform: 'uppercase' }}>
            {isEn ? 'Open to IT Business Analyst Roles (HCMC & Da Nang)' : 'Sẵn sàng cho vị trí IT Business Analyst (TP.HCM & Đà Nẵng)'}
          </span>
        </div>

        <h1 style={{
          fontSize: 'clamp(28px, 4.5vw, 44px)',
          fontWeight: 400,
          letterSpacing: '-1px',
          color: 'var(--color-ink)',
          margin: '0 0 12px',
          fontFamily: 'Plus Jakarta Sans, system-ui, sans-serif'
        }}>
          {isEn ? "Connect for Business Analyst Roles & Projects" : 'Trao đổi Cơ hội Business Analyst & Dự án'}
        </h1>

        <p style={{
          fontSize: 'clamp(15px, 2vw, 17px)',
          fontWeight: 340,
          lineHeight: 1.6,
          color: 'var(--color-ink-soft)',
          maxWidth: '680px',
          margin: '0 auto'
        }}>
          {isEn 
            ? "Available for Full-time / Fresher / Junior IT Business Analyst interviews in Ho Chi Minh City & Da Nang, as well as business requirements & SaaS product collaboration."
            : "Sẵn sàng trao đổi trực tiếp về cơ hội tuyển dụng IT Business Analyst / Product Analyst tại TP.HCM & Đà Nẵng, hoặc tư vấn phân tích nghiệp vụ & phát triển sản phẩm."}
        </p>
      </motion.div>

      {/* ── 2. QUICK ACTION CARDS (TÍNH NĂNG LIÊN HỆ NHANH) ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1 }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '16px',
          marginBottom: '36px'
        }}
      >
        {/* CARD 1: ZALO NHANH */}
        <div 
          style={{
            backgroundColor: 'var(--color-surface)',
            border: '1.5px solid var(--color-border-strong)',
            borderRadius: '8px',
            boxShadow: '4px 4px 0px #18181B',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transition: 'all 0.2s ease',
          }}
          className="hover-card-elevation"
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '6px', backgroundColor: '#DBEAFE', border: '1.5px solid #18181B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ZaloIcon size={24} />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 700, color: '#18181B', backgroundColor: '#F5C242', border: '1.5px solid #18181B', padding: '3px 8px', borderRadius: '4px' }}>
                <FaBolt size={9} style={{ display: 'inline', marginRight: '4px' }} />
                {isEn ? 'Fastest' : 'Nhanh nhất'}
              </span>
            </div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: 700, margin: '0 0 4px', color: 'var(--color-ink)' }}>
              {isEn ? 'Zalo Instant Chat' : 'Nhắn tin qua Zalo'}
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--color-ink-soft)', margin: '0 0 16px', lineHeight: 1.5 }}>
              {isEn ? 'Direct message with Le Tri Trung for fast scheduling.' : 'Nhắn trực tiếp cho Lê Trí Trung để hẹn lịch phỏng vấn / trao đổi nhanh.'}
            </p>
          </div>
          <a
            href={zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '10px 16px',
              borderRadius: '5px',
              backgroundColor: '#1D4ED8',
              color: '#FFFFFF',
              border: '1.5px solid #18181B',
              boxShadow: '2px 2px 0px #18181B',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              fontWeight: 700,
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'all 0.15s ease'
            }}
          >
            <span>{isEn ? 'Open Zalo Chat' : 'Mở Zalo nhắn ngay'}</span>
            <FaArrowRight size={10} />
          </a>
        </div>

        {/* CARD 2: GỌI ĐIỆN / HOTLINE */}
        <div 
          style={{
            backgroundColor: 'var(--color-surface)',
            border: '1.5px solid var(--color-border-strong)',
            borderRadius: '8px',
            boxShadow: '4px 4px 0px #18181B',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transition: 'all 0.2s ease',
          }}
          className="hover-card-elevation"
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '6px', backgroundColor: '#B8E8D0', border: '1.5px solid #18181B', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#18181B' }}>
                <FaPhoneAlt size={16} />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 700, color: '#18181B', backgroundColor: '#B8E8D0', border: '1.5px solid #18181B', padding: '3px 8px', borderRadius: '4px' }}>
                <FaClock size={9} style={{ display: 'inline', marginRight: '4px' }} />
                8:00 - 22:00
              </span>
            </div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: 700, margin: '0 0 4px', color: 'var(--color-ink)' }}>
              {isEn ? 'Direct Phone Call' : 'Hotline Kỹ thuật'}
            </h3>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: 700, color: 'var(--color-ink)', margin: '0 0 16px', lineHeight: 1.5 }}>
              {rawPhone}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <a
              href={`tel:${telNumber}`}
              style={{
                flex: 1,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '10px 14px',
                borderRadius: '5px',
                backgroundColor: '#18181B',
                color: '#FFFFFF',
                border: '1.5px solid #18181B',
                boxShadow: '2px 2px 0px #18181B',
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                fontWeight: 700,
                textTransform: 'uppercase',
                textDecoration: 'none'
              }}
            >
              <FaPhoneAlt size={10} /> {isEn ? 'Call' : 'Gọi ngay'}
            </a>
            <button
              onClick={() => handleCopy(rawPhone, 'phone')}
              title={isEn ? 'Copy phone number' : 'Sao chép số điện thoại'}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '5px',
                border: '1.5px solid #18181B',
                boxShadow: '2px 2px 0px #18181B',
                backgroundColor: '#F5C242',
                color: '#18181B',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.15s ease'
              }}
            >
              {copiedKey === 'phone' ? <FaCheck size={13} style={{ color: '#16a34a' }} /> : <FaCopy size={13} />}
            </button>
          </div>
        </div>

        {/* CARD 3: EMAIL CÁ NHÂN */}
        <div 
          style={{
            backgroundColor: 'var(--color-surface)',
            border: '1.5px solid var(--color-border-strong)',
            borderRadius: '8px',
            boxShadow: '4px 4px 0px #18181B',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transition: 'all 0.2s ease',
          }}
          className="hover-card-elevation"
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '6px', backgroundColor: '#FCE7F3', border: '1.5px solid #18181B', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#18181B' }}>
                <FaEnvelope size={16} />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 700, color: '#FFFFFF', backgroundColor: '#EC4899', border: '1.5px solid #18181B', padding: '3px 8px', borderRadius: '4px' }}>
                24/7
              </span>
            </div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: 700, margin: '0 0 4px', color: 'var(--color-ink)' }}>
              {isEn ? 'Direct Inbox' : 'Email Trực Tiếp'}
            </h3>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-ink-soft)', margin: '0 0 16px', lineHeight: 1.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {targetEmail}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <a
              href={`mailto:${targetEmail}`}
              style={{
                flex: 1,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '10px 14px',
                borderRadius: '5px',
                backgroundColor: '#18181B',
                color: '#FFFFFF',
                border: '1.5px solid #18181B',
                boxShadow: '2px 2px 0px #18181B',
                fontFamily: 'var(--font-mono)',
                fontSize: '12px',
                fontWeight: 700,
                textTransform: 'uppercase',
                textDecoration: 'none'
              }}
            >
              <FaEnvelope size={10} /> {isEn ? 'Open Mail' : 'Mở Mail'}
            </a>
            <button
              onClick={() => handleCopy(targetEmail, 'email')}
              title={isEn ? 'Copy email address' : 'Sao chép địa chỉ email'}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '5px',
                border: '1.5px solid #18181B',
                boxShadow: '2px 2px 0px #18181B',
                backgroundColor: '#F5C242',
                color: '#18181B',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.15s ease'
              }}
            >
              {copiedKey === 'email' ? <FaCheck size={13} style={{ color: '#16a34a' }} /> : <FaCopy size={13} />}
            </button>
          </div>
        </div>

        {/* CARD 4: ĐÀ NẴNG / MEET */}
        <div 
          style={{
            backgroundColor: 'var(--color-surface)',
            border: '1.5px solid var(--color-border-strong)',
            borderRadius: '8px',
            boxShadow: '4px 4px 0px #18181B',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transition: 'all 0.2s ease',
          }}
          className="hover-card-elevation"
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '6px', backgroundColor: '#F7E49A', border: '1.5px solid #18181B', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#18181B' }}>
                <FaMapMarkerAlt size={16} />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 700, color: '#18181B', backgroundColor: '#F7E49A', border: '1.5px solid #18181B', padding: '3px 8px', borderRadius: '4px' }}>
                TP.HCM & Đà Nẵng
              </span>
            </div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '16px', fontWeight: 700, margin: '0 0 4px', color: 'var(--color-ink)' }}>
              {isEn ? 'Work Location' : 'Địa Điểm Làm Việc'}
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--color-ink-soft)', margin: '0 0 16px', lineHeight: 1.5 }}>
              {personalInfo.contact?.location || 'Ngũ Hành Sơn, TP. Đà Nẵng'}
            </p>
          </div>
          <div style={{
            padding: '9px 12px',
            borderRadius: '5px',
            backgroundColor: '#F7E49A',
            border: '1.5px solid #18181B',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            fontWeight: 700,
            color: '#18181B',
            textAlign: 'center'
          }}>
            🤝 {isEn ? 'Available for In-Person or Remote' : 'Gặp gỡ trực tiếp hoặc Online Meet'}
          </div>
        </div>
      </motion.div>

      {/* ── 3. FORM CONTAINER VỚI MUSTARD STAMP BLOCK ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{
          backgroundColor: '#F7E49A',
          borderRadius: '8px',
          padding: '36px 32px',
          marginBottom: '36px',
          border: '2px solid #18181B',
          boxShadow: '6px 6px 0px #18181B'
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '36px' }}>

          {/* CỘT TRÁI: TOPIC CHIPS & CAM KẾT CHẤT LƯỢNG */}
          <div>
            <span style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '11px',
              letterSpacing: '0.6px',
              textTransform: 'uppercase',
              color: '#374151',
              fontWeight: 600,
              display: 'block',
              marginBottom: '10px'
            }}>
              {isEn ? 'FAST TOPIC SELECTOR' : 'GỢI Ý CHỌN NHANH NHU CẦU'}
            </span>

            <h2 style={{
              fontSize: 'clamp(20px, 2.5vw, 26px)',
              fontWeight: 540,
              letterSpacing: '-0.4px',
              color: '#000000',
              margin: '0 0 12px'
            }}>
              {isEn ? 'What can we collaborate on?' : 'Bạn đang quan tâm đến giải pháp nào?'}
            </h2>

            <p style={{ fontSize: '14.5px', color: '#4b5563', lineHeight: 1.6, margin: '0 0 20px' }}>
              {isEn
                ? 'Click on any topic chip below to instantly pre-fill the inquiry form with a tailored brief.'
                : 'Bấm vào một trong các chủ đề dưới đây để hệ thống tự động điền sẵn khung nội dung tư vấn vào form.'}
            </p>

            {/* CHIP BUTTONS */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
              {TOPIC_CHIPS.map((chip) => {
                const IconComponent = chip.icon;
                const isSelected = selectedTopic === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => handleSelectTopic(chip)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 16px',
                      borderRadius: '12px',
                      backgroundColor: isSelected ? '#000000' : '#ffffff',
                      color: isSelected ? '#ffffff' : '#111827',
                      border: isSelected ? '1px solid #000000' : '1px solid rgba(0,0,0,0.08)',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.18s ease',
                      boxShadow: isSelected ? '0 4px 12px rgba(0,0,0,0.15)' : '0 2px 6px rgba(0,0,0,0.02)'
                    }}
                  >
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      backgroundColor: isSelected ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.04)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <IconComponent size={14} style={{ color: isSelected ? '#ffffff' : '#374151' }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '14px', fontWeight: 600 }}>
                        {isEn ? chip.labelEn : chip.labelVi}
                      </div>
                      <div style={{ fontSize: '11.5px', opacity: isSelected ? 0.8 : 0.65, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {isEn ? chip.subjectEn : chip.subjectVi}
                      </div>
                    </div>
                    {isSelected && <FaCheck size={12} style={{ color: '#22c55e', flexShrink: 0 }} />}
                  </button>
                );
              })}
            </div>

            {/* BA & PRODUCT COMMITMENTS */}
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.65)',
              borderRadius: '14px',
              padding: '16px',
              border: '1px solid rgba(0,0,0,0.06)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <FaShieldAlt size={14} style={{ color: '#059669' }} />
                <span style={{ fontSize: '13px', fontWeight: 600, color: '#111827' }}>
                  {isEn ? 'BA Documentation & Work Readiness' : 'Điểm mạnh Hồ sơ BA & Sẵn sàng nhận việc'}
                </span>
              </div>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12.5px', color: '#4b5563', lineHeight: 1.65 }}>
                <li>{isEn ? 'Public SRS (374 FRs), 460+ VP UML, ERD & 8,872 UAT samples ready.' : 'Có sẵn kho tài liệu mẫu SRS (374 Atomic FRs), 460+ VP UML, ERD & 8.872 ca UAT đối chiếu thực tế.'}</li>
                <li>{isEn ? 'Flexible relocation & on-site work in HCMC or Da Nang.' : 'Sẵn sàng làm việc trực tiếp (On-site) tại TP. Hồ Chí Minh hoặc TP. Đà Nẵng.'}</li>
                <li>{isEn ? 'Fast response within 15-30 minutes via Email, Phone, or Zalo.' : 'Phản hồi nhanh trong 15-30 phút qua Email, Điện thoại hoặc Zalo.'}</li>
              </ul>
            </div>
          </div>

          {/* CỘT PHẢI: FORM GỬI TIN NHẮN CAO CẤP */}
          <div style={{
            backgroundColor: 'var(--color-surface)',
            borderRadius: '20px',
            padding: '28px',
            border: '1px solid rgba(0,0,0,0.08)',
            boxShadow: '0 8px 30px rgba(0,0,0,0.04)'
          }}>
            <h3 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--color-ink)', margin: '0 0 6px' }}>
              {isEn ? 'Send an Interview Invite or Inquiry' : 'Gửi Lời Mời Phỏng Vấn / Trao Đổi'}
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--color-ink-soft)', margin: '0 0 20px' }}>
              {isEn
                ? 'Your message is forwarded directly to letritrung2605@gmail.com inbox.'
                : 'Tin nhắn gửi trực tiếp đến hòm thư cá nhân letritrung2605@gmail.com.'}
            </p>

            {/* STATUS NOTIFICATIONS */}
            {submitStatus === 'success' && (
              <motion.div
                data-testid="contact-status-success"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  marginBottom: '20px',
                  padding: '14px 16px',
                  backgroundColor: 'rgba(34, 197, 94, 0.12)',
                  border: '1px solid rgba(34, 197, 94, 0.3)',
                  borderRadius: '12px',
                  color: '#15803d'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '14px', marginBottom: '4px' }}>
                  <FaCheckCircle size={16} />
                  <span>{isEn ? 'Message Delivered Successfully!' : 'Gửi thành công vào hòm thư!'}</span>
                </div>
                <div style={{ fontSize: '12.5px', lineHeight: 1.5, opacity: 0.9 }}>
                  {isEn
                    ? 'Thank you for reaching out. Trung will review and reply within 15-30 minutes.'
                    : 'Cảm ơn bạn đã liên hệ. Trung đã nhận được thư và sẽ phản hồi trong vòng 15-30 phút.'}
                </div>
              </motion.div>
            )}

            {submitStatus === 'error' && (
              <motion.div
                data-testid="contact-status-error"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  marginBottom: '20px',
                  padding: '14px 16px',
                  backgroundColor: 'rgba(239, 68, 68, 0.08)',
                  border: '1px solid rgba(239, 68, 68, 0.25)',
                  borderRadius: '12px',
                  color: '#b91c1c'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '14px', marginBottom: '4px' }}>
                  <FaExclamationCircle size={16} />
                  <span>{isEn ? 'Notice on Delivery' : 'Thông báo gửi thư'}</span>
                </div>
                <div style={{ fontSize: '12.5px', lineHeight: 1.5, marginBottom: '10px' }}>
                  {errorMessage || (isEn ? 'Could not forward message automatically.' : 'Chưa thể gửi tự động qua cổng API.')}
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <a
                    href={mailtoFallbackUrl}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '7px 12px',
                      borderRadius: '8px',
                      backgroundColor: '#dc2626',
                      color: '#ffffff',
                      fontSize: '12px',
                      fontWeight: 600,
                      textDecoration: 'none'
                    }}
                  >
                    <FaEnvelope size={11} /> {isEn ? 'Open Mail App with This Message' : 'Mở ứng dụng Email gửi ngay'}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(`[${formData.subject}]\nTừ: ${formData.name} (${formData.email})\n\n${formData.message}`, 'formdata')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '7px 12px',
                      borderRadius: '8px',
                      backgroundColor: 'var(--color-surface)',
                      color: 'var(--color-ink)',
                      border: '1px solid var(--color-hairline)',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    {copiedKey === 'formdata' ? <FaCheck size={11} style={{ color: '#16a34a' }} /> : <FaCopy size={11} />}
                    {copiedKey === 'formdata' ? (isEn ? 'Copied!' : 'Đã chép!') : (isEn ? 'Copy message' : 'Sao chép nội dung')}
                  </button>
                </div>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', letterSpacing: '0.4px', textTransform: 'uppercase', color: 'var(--color-ink-soft)', marginBottom: '6px' }}>
                    {isEn ? 'Your Name *' : 'Họ và tên của bạn *'}
                  </label>
                  <input
                    data-testid="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder={isEn ? 'e.g. John Doe' : 'Ví dụ: Nguyễn Văn A'}
                    style={{
                      width: '100%',
                      padding: '11px 14px',
                      borderRadius: '10px',
                      border: '1px solid',
                      borderColor: focusedField === 'name' ? 'var(--color-ink)' : 'var(--color-hairline)',
                      backgroundColor: 'var(--color-canvas)',
                      color: 'var(--color-ink)',
                      fontSize: '14px',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.15s ease'
                    }}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField('')}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', letterSpacing: '0.4px', textTransform: 'uppercase', color: 'var(--color-ink-soft)', marginBottom: '6px' }}>
                    {isEn ? 'Your Email *' : 'Địa chỉ Email phản hồi *'}
                  </label>
                  <input
                    data-testid="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder={isEn ? 'name@company.com' : 'email@congty.com'}
                    style={{
                      width: '100%',
                      padding: '11px 14px',
                      borderRadius: '10px',
                      border: '1px solid',
                      borderColor: focusedField === 'email' ? 'var(--color-ink)' : 'var(--color-hairline)',
                      backgroundColor: 'var(--color-canvas)',
                      color: 'var(--color-ink)',
                      fontSize: '14px',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.15s ease'
                    }}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField('')}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', letterSpacing: '0.4px', textTransform: 'uppercase', color: 'var(--color-ink-soft)', marginBottom: '6px' }}>
                  {isEn ? 'Subject' : 'Tiêu đề trao đổi'}
                </label>
                <input
                  data-testid="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder={isEn ? 'Project requirements or consultation topic' : 'Chủ đề hoặc tên dự án cần phát triển'}
                  style={{
                    width: '100%',
                    padding: '11px 14px',
                    borderRadius: '10px',
                    border: '1px solid',
                    borderColor: focusedField === 'subject' ? 'var(--color-ink)' : 'var(--color-hairline)',
                    backgroundColor: 'var(--color-canvas)',
                    color: 'var(--color-ink)',
                    fontSize: '14px',
                    outline: 'none',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.15s ease'
                  }}
                  onFocus={() => setFocusedField('subject')}
                  onBlur={() => setFocusedField('')}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', letterSpacing: '0.4px', textTransform: 'uppercase', color: 'var(--color-ink-soft)', marginBottom: '6px' }}>
                  {isEn ? 'Message Details *' : 'Nội dung chi tiết *'}
                </label>
                <textarea
                  data-testid="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder={isEn ? 'Describe your system requirements, timeline, or questions...' : 'Mô tả sơ lược về ý tưởng, tính năng cần có hoặc thời gian bạn dự định triển khai...'}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    border: '1px solid',
                    borderColor: focusedField === 'message' ? 'var(--color-ink)' : 'var(--color-hairline)',
                    backgroundColor: 'var(--color-canvas)',
                    color: 'var(--color-ink)',
                    fontSize: '14px',
                    outline: 'none',
                    resize: 'none',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.15s ease',
                    lineHeight: 1.55
                  }}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField('')}
                />
              </div>

              <Button
                data-testid="contact-submit"
                type="submit"
                disabled={isSubmitting}
                variant="primary"
                size="lg"
                className="w-full"
                style={{
                  padding: '13px 24px',
                  borderRadius: '10px',
                  fontSize: '14.5px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                {isSubmitting ? (
                  <>
                    <div style={{ width: '15px', height: '15px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#ffffff', borderRadius: '9999px', animation: 'spin 0.8s linear infinite' }} />
                    <span>{isEn ? 'Forwarding to Inbox...' : 'Đang gửi thẳng vào hòm thư...'}</span>
                  </>
                ) : (
                  <>
                    <FaPaperPlane size={13} />
                    <span>{isEn ? 'Send message directly' : 'Gửi tin nhắn trực tiếp'}</span>
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </motion.div>

      {/* ── 4. SOCIAL & PROFESSIONAL NETWORKS ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '20px 24px',
          borderRadius: '16px',
          backgroundColor: 'var(--color-surface)',
          border: '1px solid var(--color-hairline)',
          gap: '16px'
        }}
      >
        <div>
          <h4 style={{ fontSize: '15px', fontWeight: 600, margin: '0 0 2px', color: 'var(--color-ink)' }}>
            {isEn ? 'Professional Portfolios & Social Channels' : 'Hồ Sơ Chuyên Môn & Mạng Xã Hội'}
          </h4>
          <p style={{ fontSize: '12.5px', color: 'var(--color-ink-soft)', margin: 0 }}>
            {isEn ? 'Explore GitHub repositories, LinkedIn profile, and active social media.' : 'Xem thêm mã nguồn công khai trên GitHub, hồ sơ LinkedIn và các kênh kết nối.'}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {[
            { icon: FaGithub, label: 'GitHub', href: personalInfo.contact?.github || 'https://github.com/trung2605', color: '#181717' },
            { icon: FaLinkedin, label: 'LinkedIn', href: personalInfo.contact?.linkedin || 'https://www.linkedin.com/in/trungle2605/', color: '#0A66C2' },
            { icon: FaFacebook, label: 'Facebook', href: personalInfo.contact?.facebook || 'https://www.facebook.com/trung.le.2605', color: '#1877F2' },
            { icon: FaInstagram, label: 'Instagram', href: personalInfo.contact?.instagram || 'https://www.instagram.com/trung.le.2605/?hl=en', color: '#E4405F' },
          ].map((soc, i) => {
            const SocIcon = soc.icon;
            return (
              <motion.a
                key={i}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 14px',
                  borderRadius: '9999px',
                  backgroundColor: 'var(--color-surface-soft)',
                  border: '1px solid var(--color-hairline)',
                  color: 'var(--color-ink)',
                  fontSize: '12.5px',
                  fontWeight: 500,
                  textDecoration: 'none',
                  transition: 'border-color 0.15s ease'
                }}
              >
                <SocIcon size={14} />
                <span>{soc.label}</span>
              </motion.a>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;
