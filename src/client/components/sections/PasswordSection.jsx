import { createSignal } from "solid-js";
import QuizSection from "../features/QuizSection";
import { getPasswordQuestions } from "../../data/passwordQuestions";
import SectionHeader from "../ui/SectionHeader";
import { TEXT_STYLES, LAYOUT_STYLES } from "../../utils/constants";

import { getCurrentTheme } from '../../context/Themes';
import { WarningSVG, ChecksSVG, BrainSVG } from "../ui/SVGs";
import { useI18n } from '../../context/I18nProvider';

const SECTION_ID = 1;

export default function PasswordSection() {
  const [open, setOpen] = createSignal(null);
  const [answers, setAnswers] = createSignal({});
  const [submitted, setSubmitted] = createSignal(false);
  const [score, setScore] = createSignal(0);

  const isOpen = () => open() === SECTION_ID;
  
  const { t } = useI18n();
  const quizQuestions = getPasswordQuestions(t);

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
            title={t("password.title")}
            iconSrc="/assets/passwordIcon.png"
            iconAlt="Password icon"
          />

          {isOpen() && (
            <div class={LAYOUT_STYLES.contentArea}>
              <p style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.quote}>{t("password.quote")}</p>

              <img
                class={LAYOUT_STYLES.responsiveImage}
                src="/assets/password.png"
                alt="Password Security"
              />

              <p style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("password.description")}</p>

              <p style={{color: getCurrentTheme().link}} class={TEXT_STYLES.subheading}> <WarningSVG /> {t("password.credentialStuffing")}</p>
              <p style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("password.credentialStuffingExplanation")}</p>

              <p class={TEXT_STYLES.subsubheading}><BrainSVG /> {t("password.famousFails")}</p>
              
              <ul class={LAYOUT_STYLES.bulletList}>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("password.fail1")}
                  (<a style={{color: getCurrentTheme().link}} class="underline text-blue-400" href="https://www.reuters.com/article/us-global-cyber-solarwinds-idUSKBN2AO2JN" target="_blank">source</a>)
                </li>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("password.fail2")}
                  (<a style={{color: getCurrentTheme().link}} class="underline text-blue-400" href="https://www.bleepingcomputer.com/news/security/hackers-selling-zoom-accounts-on-the-dark-web/" target="_blank">source</a>)
                </li>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("password.fail3")}
                  (<a style={{color: getCurrentTheme().link}} class="underline text-blue-400" href="https://www.snopes.com/fact-check/nuclear-launch-code-00000000/" target="_blank">source</a>)
                </li>
              </ul>

              <p style={{color: getCurrentTheme().link}} class={TEXT_STYLES.subsubheading}>{t("password.bruteForce")}</p>
              <p style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("password.bruteForceExplanation")}</p>
              <p style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}></p>
              <ul class={LAYOUT_STYLES.bulletList}>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("password.bruteForceLengths1")}</li>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("password.bruteForceLengths2")}</li>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("password.bruteForceLengths3")}</li>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("password.bruteForceLengths4")}</li>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("password.bruteForceLengths5")}</li>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("password.bruteForceLengths6")}</li>
              </ul>

              <p class={TEXT_STYLES.subsubheading}><ChecksSVG /> {t("password.tips")}</p>
              <ul class={LAYOUT_STYLES.bulletList}>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("password.tip1")}</li>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("password.tip2")}</li>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("password.tip3")}</li>
                <li style={{color: getCurrentTheme().textPrimary}} class={TEXT_STYLES.paragraphWithPadding}>{t("password.tip4")}</li>
              </ul>

              {/* Quiz Section */}
              <QuizSection
                questionSectionTitle= {t("password.quizTitle")}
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
