import { createSignal } from "solid-js";
import QuizSection from "../features/QuizSection";
import SectionHeader from "../ui/SectionHeader";
import { getPhishingQuizQuestions } from "../../data/phishingQuestions";
import { TEXT_STYLES, LAYOUT_STYLES, COMPONENT_STYLES, SPACING_PATTERNS } from "../../utils/constants";

import { useI18n } from '../../context/I18nProvider';


import { getCurrentTheme } from '../../context/Themes';
import { EyesSVG, ProhibitSVG } from "../ui/SVGs";

const SECTION_ID = 1;


export default function PhishingSection() {
  const [open, setOpen] = createSignal(null);
  const [answers, setAnswers] = createSignal({});
  const [submitted, setSubmitted] = createSignal(false);
  const [score, setScore] = createSignal(0);

  const isOpen = () => open() === SECTION_ID;

  const { t } = useI18n();
  const quizQuestions = getPhishingQuizQuestions(t);

  return (
    <div class={LAYOUT_STYLES.mainContainer}>
          <div style={{background: getCurrentTheme().secondary}} class={LAYOUT_STYLES.contentContainer}>
            <div class={LAYOUT_STYLES.sectionWrapper}> 
    
              <SectionHeader
                setScore={setScore}
                setAnswers={setAnswers}
                setSubmitted={setSubmitted}
                setOpen={setOpen}
                open={open}
                SECTION_ID={SECTION_ID}
                title={t("phishing.title")}
                iconSrc="/assets/phishingIcon.png"
                iconAlt="Phishing icon"
              />

          {isOpen() && (
            <div class={LAYOUT_STYLES.contentArea}>

              <p style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.quote}>{t("phishing.quote")}</p>
              <img
                class={LAYOUT_STYLES.responsiveImage}
                src="/assets/phishing.png"
                alt="Phishing Illustration"
              />

              <p style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>
                {t("phishing.description")}
              </p>

              <p style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>
                {t("phishing.example")}
              </p>

              <div style={{ borderColor: getCurrentTheme().primary, color: getCurrentTheme().textPrimary }} class={COMPONENT_STYLES.emailContainer}>
                <div style={{ color: getCurrentTheme().primary, color: getCurrentTheme().textPrimary }} class={COMPONENT_STYLES.emailHeader}>
                  <div class="break-words"><strong>{t("phishing.emailFrom")}</strong> <span class="text-xs">{t("phishing.emailFromValue")}</span></div>
                  <div class="break-words"><strong>{t("phishing.emailTo")}</strong> <span class="text-xs">{t("phishing.emailToValue")}</span></div>
                  <div class="break-words"><strong>{t("phishing.emailSubject")}</strong>{t("phishing.emailSubjectValue")}</div>
                </div>

                <div style={{ color: getCurrentTheme().textPrimary }} class={COMPONENT_STYLES.emailBody}>
                  {t("phishing.emailGreeting")}
                  <br /> <br />
                  {t("phishing.emailBody")}
                  <br /> <br />
                  <a href="#" style={{ color: getCurrentTheme().link }} class={COMPONENT_STYLES.link}>
                    {t("phishing.emailLink")}
                  </a>
                  <br /> <br />
                  {t("phishing.emailSignature")}
                </div>

                <div style={{ color: getCurrentTheme().primary }} class={COMPONENT_STYLES.emailTimestamp}>{t("phishing.timestamp")}</div>
              </div>

              <p style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>{t("phishing.afterPhishing")}</p>

              <h2 style={{ color: getCurrentTheme().link }} class={TEXT_STYLES.subheading}><ProhibitSVG /> {t("phishing.handlingAttachments")}</h2>

              <p style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>{t("phishing.attachmentWarning")}</p>

              <p style={{ color: getCurrentTheme().link }} class={TEXT_STYLES.subsubheading}>{t("phishing.disableJS")}</p>

              <ul class={LAYOUT_STYLES.bulletList}>
                <li style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>{t("phishing.disableJS1")}</li>
                <li style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>{t("phishing.disableJS2")}</li>
                <li style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>{t("phishing.disableJS3")}</li>
              </ul>

              <p style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.subsubheading}>{t("phishing.browsersNoJS")}</p>

              <p style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraph}>{t("phishing.saferPDF")}</p>

              <ul class={LAYOUT_STYLES.bulletList}>
                <li style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>{t("phishing.browserChrome")}</li>
                <li style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>{t("phishing.Firefox")}</li>
                <li style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>{t("phishing.browserEdge")}</li>
                <li style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>{t("phishing.browserSafari")}</li>
              </ul>

              <p style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraph}>
                {t("phishing.antivirusAdvice")}<br />
              </p>

              <p class={TEXT_STYLES.subsubheading}>{t("phishing.notJustEmails")}</p>

              <p style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraph}>{t("phishing.otherChannels")}</p>

              <ul class={`${LAYOUT_STYLES.bulletList} ${SPACING_PATTERNS.largeListGap}`}>
                <li style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>
                  {t("phishing.smishing")}
                  <div class={COMPONENT_STYLES.messageContainer}>
                    <div class="flex flex-col space-y-2">
                      <div class={COMPONENT_STYLES.messageBubble}>{t("phishing.smishingExample1")}
                        <a href="#" class="underline break-all">{t("phishing.smishingExample1Link")}</a>
                      </div>
                      <div class={COMPONENT_STYLES.messageTimestamp}>{t("phishing.timestamp")}</div>
                    </div>
                  </div>
                  <div class={COMPONENT_STYLES.messageContainer}>
                    <div class="flex flex-col space-y-2">
                      <div class={COMPONENT_STYLES.messageBubble}>{t("phishing.smishingExample2")}
                        <a href="#" class="underline break-all">{t("phishing.smishingExample2Link")}</a>
                      </div>
                      <div class={COMPONENT_STYLES.messageTimestamp}>{t("phishing.timestamp")}</div>
                    </div>
                  </div>
                </li>
                <li style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>
                  {t("phishing.vishing")}
                  <div class={COMPONENT_STYLES.messageContainer}>
                    <div class="flex flex-col space-y-2">
                      <div class="bg-gray-100 rounded-lg p-3 sm:p-4 text-xs sm:text-sm font-mono text-gray-800">
                        {t("phishing.vishingExample")}</div>
                      <div class={COMPONENT_STYLES.messageTimestamp}>{t("phishing.callTimestamp")}</div>
                    </div>
                  </div>
                </li>
                <li style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>
                  <strong>Social Media Phishing:</strong> Scammers may impersonate friends or official pages on platforms like Facebook, Instagram, or LinkedIn, sending fake messages or links to steal credentials.
                  <div class={COMPONENT_STYLES.messageContainer}>
                    <div class="flex flex-col space-y-2">
                      <div class="bg-blue-100 rounded-xl sm:rounded-2xl px-3 sm:px-4 md:px-5 py-2 sm:py-3 text-xs sm:text-sm self-start w-fit">
                        {t("phishing.socialMediaExample")} <br />
                        <a href="#" class="underline text-blue-700 hover:text-blue-900 break-all">{t("phishing.socialMediaExampleLink")}</a>
                      </div>
                      <div class="text-xs text-gray-600 text-left pl-1 sm:pl-2">{t("phishing.timestamp")}</div>
                    </div>
                  </div>
                </li>
                <li style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>
                 {t("phishing.bec")}</li>
              </ul>

              <h2 style={{ color: getCurrentTheme().link }} class={TEXT_STYLES.subheading}><EyesSVG /> {t("phishing.spotSuspiciousURL")}</h2>

              <p style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraph}> {t("phishing.urlAdvice")} </p>

              <ul class={`${LAYOUT_STYLES.bulletList} ${SPACING_PATTERNS.topMargin}`}>
                <li style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>{t("phishing.urlDomain")}</li>
                <li style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>{t("phishing.urlHttps")}</li>
                <li style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>{t("phishing.urlSubdomain")}</li>
                <li style={{ color: getCurrentTheme().textPrimary }} class={TEXT_STYLES.paragraphWithPadding}>{t("phishing.shortend")}</li>
              </ul>

              <QuizSection
                questionSectionTitle= {t("phishing.quizTitle")}
                questions={quizQuestions}
                answers={answers}
                setAnswers={setAnswers}
                submitted={submitted}
                setSubmitted={setSubmitted}
                score={score}
                setScore={setScore}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}