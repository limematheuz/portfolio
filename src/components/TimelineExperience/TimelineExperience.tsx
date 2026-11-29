import "./TimelineExperience.css";

("use client");

import { Timeline } from "flowbite-react";

export default function TimelineExperience() {
  return (
    <section id="timeLine-container" className="timeline-experience-container">
      <h2>Experience</h2>
      <Timeline className="timeline-experience-content">
        <Timeline.Item className="timeline-info">
          <div className="timeline-point" />
          <Timeline.Content className="timeline-content">
            <Timeline.Time className="timeline-date">
              <p>Feb 2026 - Apr 2026</p>
            </Timeline.Time>
            <Timeline.Title className="timeline-title">
              Network Documentation Technician (Freelance) · Innovatic
            </Timeline.Title>
            <Timeline.Body className="timeline-body-info">
              <p>
                - Documented Baricentro's network inventory using{" "}
                <strong>NetBox</strong>.
              </p>
              <p>
                - Automated extraction of device and connection data and
                structured the technical documentation.
              </p>
            </Timeline.Body>
          </Timeline.Content>
        </Timeline.Item>
        <Timeline.Item className="timeline-info">
          <div className="timeline-point" />
          <Timeline.Content className="timeline-content">
            <Timeline.Time className="timeline-date">
              <p>Aug 2025 - Feb 2026</p>
            </Timeline.Time>
            <Timeline.Title className="timeline-title">
              Web Developer · Elha Laser Center
            </Timeline.Title>
            <Timeline.Body className="timeline-body-info">
              <p>
                - Full-time role after internship, leading maintenance and
                optimization of international WordPress sites (ES, FR, IT).
              </p>
              <p>
                - Built custom <strong>PHP</strong> &{" "}
                <strong>JavaScript</strong> features, managed{" "}
                <strong>SQL</strong> data, and automated workflows with{" "}
                <strong>Make</strong>.
              </p>
            </Timeline.Body>
          </Timeline.Content>
        </Timeline.Item>
        <Timeline.Item className="timeline-info">
          <div className="timeline-point" />
          <Timeline.Content className="timeline-content">
            <Timeline.Time className="timeline-date">
              <p>Feb 2025 - Jul 2025</p>
            </Timeline.Time>
            <Timeline.Title className="timeline-title">
              Web Developer (Internship) · Elha Laser Center
            </Timeline.Title>
            <Timeline.Body className="timeline-body-info">
              6-month internship maintaining and styling{" "}
              <strong>WordPress</strong> websites, implementing technical{" "}
              <strong>SEO</strong> best practices, and supporting digital
              campaigns.
            </Timeline.Body>
          </Timeline.Content>
        </Timeline.Item>
        <Timeline.Item className="timeline-info">
          <div className="timeline-point" />
          <Timeline.Content className="timeline-content">
            <Timeline.Time className="timeline-date">
              <p>Jan 2024 - Apr 2024</p>
            </Timeline.Time>
            <Timeline.Title className="timeline-title">
              Full Stack Developer (Freelance)
            </Timeline.Title>
            <Timeline.Body className="timeline-body-info">
              Designed and built corporate websites using <strong>React</strong>
              , <strong>JavaScript</strong>, <strong>Firebase</strong>, and{" "}
              <strong>Figma</strong> with accessible lead-capture forms.
            </Timeline.Body>
          </Timeline.Content>
        </Timeline.Item>
        <Timeline.Item className="timeline-info">
          <div className="timeline-point" />
          <Timeline.Content className="timeline-content">
            <Timeline.Time className="timeline-date">
              <p>Jul 2019 - Feb 2024</p>
            </Timeline.Time>
            <Timeline.Title className="timeline-title">
              Assistant Manager · Valvi
            </Timeline.Title>
            <Timeline.Body className="timeline-body-info">
              Daily team management and coordination to{" "}
              <strong>achieve the company's goals</strong>.
            </Timeline.Body>
          </Timeline.Content>
        </Timeline.Item>
      </Timeline>
    </section>
  );
}
