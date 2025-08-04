import { createSignal } from "solid-js";
import QuizSection from "../features/QuizSection";
import SectionHeader from "../ui/SectionHeader";
import { getPhysicalQuizQuestions } from "../../data/physicalQuestions";
import { TEXT_STYLES, LAYOUT_STYLES } from "../../utils/constants";
import { getCurrentTheme } from '../../context/Themes';

import { SchieldSVG, BrainSVG } from "../ui/SVGs";
import { useI18n } from '../../context/I18nProvider';


const SECTION_ID = 1;

export default function PhysicalSecuritySection() {
  const [open, setOpen] = createSignal(null);
  const [answers, setAnswers] = createSignal({});
  const [submitted, setSubmitted] = createSignal(false);
  const [score, setScore] = createSignal(0);
  const { t } = useI18n();

  const isOpen = () => open() === SECTION_ID;
  const quizQuestions = getPhysicalQuizQuestions(t);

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
            title= {t("physical.title")}
            iconSrc="/assets/wireIcon.png"
            iconAlt="Physical Security icon"
          />

          {isOpen() && (
            <div class={LAYOUT_STYLES.contentArea}>
              <p style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.quote}>{t("physical.quote")} </p>
              <img
                class={LAYOUT_STYLES.responsiveImage}
                src="/assets/physical.png"
                alt="Physical Security"
              />

              <p style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}> {t("physical.description")}</p>

              <p style={{color: getCurrentTheme().link}} class={TEXT_STYLES.subheading}><BrainSVG /> {t("physical.realWorldThreats")}</p>
              <ul class={LAYOUT_STYLES.bulletList}>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>
                  {t("physical.realWorldThreatsExample1")} <br />
                  <a style={{color: getCurrentTheme().link}} class="text-blue-400 underline" href="https://hak5.org/products/o-mg-cable" target="_blank">
                    {t("physical.realWorldThreatsExample1Link")}
                  </a>
                  <br />

                  <a
                  style={{color: getCurrentTheme().link}}
                  class="text-blue-400 underline"
                  href="https://www.ifixit.com/Guide/How+to+spot+the+difference+between+the+O.MG+Cable+and+a+standard+USB-A+Cable/155496"
                  target="_blank"
                >
                    {t("physical.realWorldThreatsExample1Link2")}
                </a>
                </li>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>
                  {t("physical.realWorldThreatsExample2")} <br />
                  <a class="text-blue-400 underline" href="https://shop.hak5.org/products/usb-rubber-ducky" target="_blank">
                    {t("physical.realWorldThreatsExample2Link")}
                  </a>
                </li>
              </ul>


              <p style={{color: getCurrentTheme().link}} class={TEXT_STYLES.subheading}><SchieldSVG /> {t("physical.saftyTips")}</p>
              <ul class={LAYOUT_STYLES.bulletList}>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("physical.saftyTip1")}</li>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("physical.saftyTip2")}</li>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("physical.saftyTip3")}</li>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("physical.saftyTip4")}</li>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("physical.saftyTip5")}</li>
              </ul>

              {/* Quiz Section */}
              <QuizSection
                questionSectionTitle= {t("physical.quizTitle")}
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
