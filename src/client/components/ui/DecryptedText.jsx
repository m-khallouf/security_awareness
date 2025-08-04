import { createSignal, createEffect, onCleanup, onMount } from 'solid-js';
import { createIntersectionObserver } from '@solid-primitives/intersection-observer';

const styles = {
  wrapper: {
    display: 'inline-block',
    'white-space': 'pre-wrap',
  },
  srOnly: {
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: 0,
    margin: '-1px',
    overflow: 'hidden',
    clip: 'rect(0,0,0,0)',
    border: 0,
  },
};

export default function DecryptedText(props) {
  const {
    text,
    speed = 50,
    maxIterations = 10,
    sequential = false,
    revealDirection = 'start',
    useOriginalCharsOnly = false,
    characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+',
    className = '',
    parentClassName = '',
    encryptedClassName = '',
    animateOn = 'hover',
    ...rest
  } = props;

  const [displayText, setDisplayText] = createSignal(text);
  const [isHovering, setIsHovering] = createSignal(false);
  const [isScrambling, setIsScrambling] = createSignal(false);
  const [revealedIndices, setRevealedIndices] = createSignal(new Set());
  const [hasAnimated, setHasAnimated] = createSignal(false);

  let containerRef;

  const getNextIndex = (revealedSet) => {
    const textLength = text.length;
    switch (revealDirection) {
      case 'start':
        return revealedSet.size;
      case 'end':
        return textLength - 1 - revealedSet.size;
      case 'center': {
        const middle = Math.floor(textLength / 2);
        const offset = Math.floor(revealedSet.size / 2);
        const nextIndex =
          revealedSet.size % 2 === 0
            ? middle + offset
            : middle - offset - 1;

        if (nextIndex >= 0 && nextIndex < textLength && !revealedSet.has(nextIndex)) {
          return nextIndex;
        }

        for (let i = 0; i < textLength; i++) {
          if (!revealedSet.has(i)) return i;
        }
        return 0;
      }
      default:
        return revealedSet.size;
    }
  };

  const shuffleText = (originalText, currentRevealed) => {
    if (useOriginalCharsOnly) {
      const positions = originalText.split('').map((char, i) => ({
        char,
        isSpace: char === ' ',
        index: i,
        isRevealed: currentRevealed.has(i),
      }));

      const nonSpaceChars = positions
        .filter((p) => !p.isSpace && !p.isRevealed)
        .map((p) => p.char);

      for (let i = nonSpaceChars.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [nonSpaceChars[i], nonSpaceChars[j]] = [nonSpaceChars[j], nonSpaceChars[i]];
      }

      let charIndex = 0;
      return positions
        .map((p) => {
          if (p.isSpace) return ' ';
          if (p.isRevealed) return originalText[p.index];
          return nonSpaceChars[charIndex++];
        })
        .join('');
    } else {
      const availableChars = characters.split('');
      return originalText
        .split('')
        .map((char, i) => {
          if (char === ' ') return ' ';
          if (currentRevealed.has(i)) return originalText[i];
          return availableChars[Math.floor(Math.random() * availableChars.length)];
        })
        .join('');
    }
  };

  createEffect(() => {
    let interval;
    let currentIteration = 0;

    if (isHovering()) {
      setIsScrambling(true);
      interval = setInterval(() => {
        setRevealedIndices((prev) => {
          const newSet = new Set(prev);
          if (sequential) {
            if (newSet.size < text.length) {
              const nextIndex = getNextIndex(newSet);
              newSet.add(nextIndex);
              setDisplayText(shuffleText(text, newSet));
              return newSet;
            } else {
              clearInterval(interval);
              setIsScrambling(false);
              return newSet;
            }
          } else {
            setDisplayText(shuffleText(text, newSet));
            currentIteration++;
            if (currentIteration >= maxIterations) {
              clearInterval(interval);
              setIsScrambling(false);
              setDisplayText(text);
            }
            return newSet;
          }
        });
      }, speed);
    } else {
      setDisplayText(text);
      setRevealedIndices(new Set());
      setIsScrambling(false);
    }

    onCleanup(() => {
      if (interval) clearInterval(interval);
    });
  });

  onMount(() => {
    if ((animateOn === 'view' || animateOn === 'both') && containerRef) {
      const [add] = createIntersectionObserver(
        [containerRef],
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !hasAnimated()) {
              setIsHovering(true);
              setHasAnimated(true);
            }
          });
        },
        { threshold: 0.1 }
      );
      add(containerRef);
    }
  });

  const hoverHandlers =
    animateOn === 'hover' || animateOn === 'both'
      ? {
          onMouseEnter: () => setIsHovering(true),
          onMouseLeave: () => setIsHovering(false),
        }
      : {};

  return (
    <span
      ref={(el) => (containerRef = el)}
      class={parentClassName}
      style={styles.wrapper}
      {...hoverHandlers}
      {...rest}
    >
      <span style={styles.srOnly}>{displayText()}</span>
      <span aria-hidden="true">
        {displayText().split('').map((char, index) => {
          const isRevealedOrDone =
            revealedIndices().has(index) || !isScrambling() || !isHovering();

          return (
            <span key={index} class={isRevealedOrDone ? className : encryptedClassName}>
              {char}
            </span>
          );
        })}
      </span>
    </span>
  );
}
