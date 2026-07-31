import { Instructor, EvaluationRuleConfig, EvaluationResult, RuleEvaluationDetail } from '../types/instructor';

// Keywords lists
const MULTICULTURAL_KEYWORDS = ['다문화', '이주배경', '한국어', '국제학교', '외국인', '원어민'];
const LOWER_ELEM_KEYWORDS = ['저학년', '1학년', '2학년', '3학년', '1~2', '1·2', '1~3', '놀이', '어린이', '아동'];
const ALL_ELEM_KEYWORDS = ['초등', '방과후', '초등학교', '저학년', '아동', '어린이'];
const COMPUTER_KEYWORDS = ['컴퓨터', '타자', '디지털', '코딩', '블록'];

export function evaluateInstructor(
  instructor: Instructor,
  config: EvaluationRuleConfig
): EvaluationResult {
  const combinedText = `${instructor.intro_text} ${instructor.teaching_history} ${instructor.subject_note}`;
  
  // Checks
  const hasMulticulturalExp = MULTICULTURAL_KEYWORDS.some(kw => combinedText.includes(kw));
  const hasLowerElemExp = LOWER_ELEM_KEYWORDS.some(kw => combinedText.includes(kw));
  const hasElemExp = ALL_ELEM_KEYWORDS.some(kw => combinedText.includes(kw));
  const isComputerSubject = COMPUTER_KEYWORDS.some(kw => instructor.subject_note.includes(kw) || combinedText.includes(kw));

  const failedMandatoryReasons: string[] = [];

  // Mandatory checks
  if (config.requireMulticultural && !hasMulticulturalExp) {
    failedMandatoryReasons.push("다문화/이주배경 지도 경험 미흡");
  }
  if (config.requireElementary && !hasElemExp) {
    failedMandatoryReasons.push("초등/아동 대상 지도 경력 미흡");
  }
  if (config.requireComputerSubject && !isComputerSubject) {
    failedMandatoryReasons.push("컴퓨터/디지털/코딩 관련 과목 불일치");
  }

  // Filter mode checks
  if (config.subjectMatchMode === 'filter' && config.selectedSubject !== '전체') {
    if (instructor.subject_note !== config.selectedSubject) {
      failedMandatoryReasons.push(`과목 불일치 (필수: ${config.selectedSubject})`);
    }
  }

  if (config.regionMatchMode === 'filter' && config.selectedRegion !== '전체') {
    if (instructor.region !== config.selectedRegion) {
      failedMandatoryReasons.push(`지역 불일치 (필수: ${config.selectedRegion})`);
    }
  }

  if (config.availabilityMatchMode === 'filter' && config.selectedAvailability !== '전체') {
    if (instructor.available_note !== config.selectedAvailability) {
      failedMandatoryReasons.push(`가능시간 불일치 (필수: ${config.selectedAvailability})`);
    }
  }

  const passedMandatory = failedMandatoryReasons.length === 0;

  // Score evaluation details
  const details: RuleEvaluationDetail[] = [];
  const matchTags: string[] = [];

  // Rule 1: Multicultural & Language Understanding (Base Weight: config.weightMulticultural)
  const maxMulti = config.weightMulticultural;
  let multiScore = 0;
  let multiReason = "";
  
  if (combinedText.includes("다문화가족지원센터") || combinedText.includes("다문화가정")) {
    multiScore = maxMulti;
    multiReason = "다문화가족지원센터/다문화가정 직접 지도 경력 보유";
    matchTags.push("다문화센터 경력");
  } else if (combinedText.includes("이주배경") || combinedText.includes("한국어")) {
    multiScore = Math.round(maxMulti * 0.85);
    multiReason = "이주배경 학생 및 한국어 맞춤 설명 지도 노하우 보유";
    matchTags.push("이주배경/한국어 지도시험");
  } else if (combinedText.includes("국제학교") || combinedText.includes("외국인") || combinedText.includes("원어민")) {
    multiScore = Math.round(maxMulti * 0.75);
    multiReason = "국제학교 및 외국인/원어민 학생지도 경험";
    matchTags.push("국제학교/글로벌 경험");
  } else {
    multiScore = 0;
    multiReason = "다문화/이주배경 관련 명시적 언급 없음";
  }
  
  // Competency Multiplier
  if (config.focusCompetency === 'multicultural') {
    multiScore = Math.min(maxMulti, Math.round(multiScore * 1.15));
  }
  
  details.push({
    ruleName: "다문화 & 이주배경 지도 적합성",
    scoreGained: multiScore,
    maxScore: maxMulti,
    matchedReason: multiReason,
    isMatched: multiScore > 0
  });

  // Rule 2: Grade & Age Target Fit (Base Weight: config.weightElementary)
  const maxElem = config.weightElementary;
  let elemScore = 0;
  let elemReason = "";

  if (config.targetGrade === 'low_elem') {
    if (hasLowerElemExp) {
      elemScore = maxElem;
      elemReason = "초등 1~3학년 저학년 방과후 지도 경력 직접 보유";
      matchTags.push("초등 저학년 우대");
    } else if (hasElemExp) {
      elemScore = Math.round(maxElem * 0.7);
      elemReason = "초등 일반 방과후 교실 지도 경험 보유";
      matchTags.push("초등 방과후 경험");
    } else {
      elemScore = Math.round(maxElem * 0.3);
      elemReason = "아동/중등 또는 일반 지도 경험 위주";
    }
  } else if (config.targetGrade === 'all_elem') {
    if (hasElemExp) {
      elemScore = maxElem;
      elemReason = "초등 전학년 방과후 지도 경험 완비";
      matchTags.push("초등 전학년 적합");
    } else {
      elemScore = Math.round(maxElem * 0.4);
      elemReason = "초등 대상 경력 미비";
    }
  } else if (config.targetGrade === 'mid_adult') {
    if (combinedText.includes("중학교") || combinedText.includes("성인") || combinedText.includes("자격증")) {
      elemScore = maxElem;
      elemReason = "중등 동아리 또는 성인 자격증 과정 전문성 보유";
      matchTags.push("중등/성인 전문");
    } else {
      elemScore = Math.round(maxElem * 0.5);
      elemReason = "초등 대상 위주 경력";
    }
  } else {
    // any
    elemScore = hasElemExp ? maxElem : Math.round(maxElem * 0.6);
    elemReason = hasElemExp ? "초등 지도 경력 보유" : "일반 대상 지도 경력";
  }

  details.push({
    ruleName: "대상 학년 및 연령대 적합성",
    scoreGained: elemScore,
    maxScore: maxElem,
    matchedReason: elemReason,
    isMatched: elemScore > 0
  });

  // Rule 3: Subject & Technical Skill Match (Base Weight: config.weightSubject)
  const maxSubject = config.weightSubject;
  let subjectScore = 0;
  let subjectReason = "";

  if (config.selectedSubject !== '전체') {
    if (instructor.subject_note === config.selectedSubject) {
      subjectScore = maxSubject;
      subjectReason = `희망 지정 과목(${config.selectedSubject})과 정확히 일치`;
      matchTags.push(`과목 일치: ${config.selectedSubject}`);
    } else if (isComputerSubject && COMPUTER_KEYWORDS.some(kw => config.selectedSubject.includes(kw))) {
      subjectScore = Math.round(maxSubject * 0.8);
      subjectReason = `동일 컴퓨터/디지털 군 과목 (${instructor.subject_note})`;
      matchTags.push("컴퓨터/디지털 계열");
    } else {
      subjectScore = Math.round(maxSubject * 0.3);
      subjectReason = `과목 차이 존재 (${instructor.subject_note})`;
    }
  } else {
    // Default mode: evaluate suitability for computer / digital teaching
    if (instructor.subject_note === "컴퓨터 기초와 타자 연습" || instructor.subject_note === "블록 코딩 입문") {
      subjectScore = maxSubject;
      subjectReason = `초등 기초 컴퓨터/코딩 필수 과목 보유 (${instructor.subject_note})`;
      matchTags.push(`과목: ${instructor.subject_note}`);
    } else if (instructor.subject_note === "디지털 기기 활용") {
      subjectScore = Math.round(maxSubject * 0.85);
      subjectReason = `디지털 기기 활용 과목 보유`;
      matchTags.push("과목: 디지털 기기 활용");
    } else {
      subjectScore = Math.round(maxSubject * 0.5);
      subjectReason = `기타 과목 보유 (${instructor.subject_note})`;
    }
  }

  details.push({
    ruleName: "수업 과목 및 기술 분야 일치도",
    scoreGained: subjectScore,
    maxScore: maxSubject,
    matchedReason: subjectReason,
    isMatched: subjectScore > (maxSubject * 0.5)
  });

  // Rule 4: Region & Availability Conditions Match (Base Weight: config.weightRegionTime)
  const maxRegionTime = config.weightRegionTime;
  let regionTimeScore = 0;
  let regionTimeReasonArr: string[] = [];

  const halfReg = Math.floor(maxRegionTime / 2);
  const halfTime = maxRegionTime - halfReg;

  let rScore = 0;
  if (config.selectedRegion === '전체' || instructor.region === config.selectedRegion) {
    rScore = halfReg;
    if (config.selectedRegion !== '전체') {
      regionTimeReasonArr.push(`희망 지역(${instructor.region}) 일치`);
      matchTags.push(`지역: ${instructor.region}`);
    } else {
      regionTimeReasonArr.push(`지역: ${instructor.region}`);
    }
  } else {
    rScore = Math.floor(halfReg * 0.3);
    regionTimeReasonArr.push(`지역 상이(${instructor.region})`);
  }

  let tScore = 0;
  if (config.selectedAvailability === '전체' || instructor.available_note === config.selectedAvailability) {
    tScore = halfTime;
    if (config.selectedAvailability !== '전체') {
      regionTimeReasonArr.push(`가능시간(${instructor.available_note}) 일치`);
      matchTags.push(`시간: ${instructor.available_note}`);
    } else {
      regionTimeReasonArr.push(`가능시간: ${instructor.available_note}`);
    }
  } else if (instructor.available_note === '협의 필요' || instructor.available_note === '주 2회 가능') {
    tScore = Math.floor(halfTime * 0.7);
    regionTimeReasonArr.push(`시간 유연(${instructor.available_note})`);
  } else {
    tScore = Math.floor(halfTime * 0.3);
    regionTimeReasonArr.push(`시간 불일치(${instructor.available_note})`);
  }

  regionTimeScore = rScore + tScore;

  details.push({
    ruleName: "근무 지역 및 가능 시간 조건",
    scoreGained: regionTimeScore,
    maxScore: maxRegionTime,
    matchedReason: regionTimeReasonArr.join(", "),
    isMatched: regionTimeScore >= Math.floor(maxRegionTime * 0.6)
  });

  // Rule 5: Custom Keyword Bonus (0~10 pts)
  if (config.searchKeyword.trim().length > 0) {
    const kw = config.searchKeyword.trim().toLowerCase();
    const matchesKw = combinedText.toLowerCase().includes(kw) || instructor.instructor_name.toLowerCase().includes(kw) || instructor.id.toLowerCase().includes(kw);
    
    if (matchesKw) {
      matchTags.push(`키워드: '${config.searchKeyword}'`);
      details.push({
        ruleName: `검색 키워드 매칭 ('${config.searchKeyword}')`,
        scoreGained: 10,
        maxScore: 10,
        matchedReason: "지원서 내 키워드 일치 항목 발견 (+10점)",
        isMatched: true
      });
    } else {
      details.push({
        ruleName: `검색 키워드 매칭 ('${config.searchKeyword}')`,
        scoreGained: 0,
        maxScore: 10,
        matchedReason: "키워드 불일치 (0점)",
        isMatched: false
      });
    }
  }

  // Calculate Raw Total
  let rawTotal = details.reduce((sum, d) => sum + d.scoreGained, 0);
  let totalPossible = details.reduce((sum, d) => sum + d.maxScore, 0);

  // Normalize to 100 max scale
  let totalScore = totalPossible > 0 ? Math.min(100, Math.round((rawTotal / totalPossible) * 100)) : 0;

  // Deduct score if mandatory rules failed
  if (!passedMandatory) {
    totalScore = Math.min(39, totalScore);
  }

  // Assign Grade
  let grade: 'S' | 'A' | 'B' | 'C' | 'D' = 'D';
  if (!passedMandatory) {
    grade = 'D';
  } else if (totalScore >= 90) {
    grade = 'S';
  } else if (totalScore >= 80) {
    grade = 'A';
  } else if (totalScore >= 65) {
    grade = 'B';
  } else if (totalScore >= 50) {
    grade = 'C';
  } else {
    grade = 'D';
  }

  return {
    instructor,
    totalScore,
    grade,
    passedMandatory,
    failedMandatoryReasons,
    evaluationDetails: details,
    matchTags: Array.from(new Set(matchTags))
  };
}

export function sortEvaluationResults(
  results: EvaluationResult[],
  sortBy: 'score_desc' | 'score_asc' | 'id_asc' | 'name_asc'
): EvaluationResult[] {
  return [...results].sort((a, b) => {
    if (sortBy === 'score_desc') {
      return b.totalScore - a.totalScore;
    }
    if (sortBy === 'score_asc') {
      return a.totalScore - b.totalScore;
    }
    if (sortBy === 'id_asc') {
      return a.instructor.id.localeCompare(b.instructor.id);
    }
    if (sortBy === 'name_asc') {
      return a.instructor.instructor_name.localeCompare(b.instructor.instructor_name);
    }
    return 0;
  });
}
