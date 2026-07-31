import { EvaluationRuleConfig } from '../types/instructor';

export interface RulePreset {
  id: string;
  title: string;
  description: string;
  iconName: string;
  config: EvaluationRuleConfig;
}

export const RULE_PRESETS: RulePreset[] = [
  {
    id: "current_multicultural_low_elem",
    title: "🌟 [현재 수업] 다문화 초등 저학년 컴퓨터반",
    description: "다문화가정/이주배경 아동 지도의 다정함과 초등 저학년 눈높이 수업 경험을 핵심 가중치로 평가",
    iconName: "Sparkles",
    config: {
      presetName: "다문화 초등 저학년 컴퓨터반",
      targetGrade: "low_elem",
      focusCompetency: "multicultural",
      requireMulticultural: false,
      requireElementary: false,
      requireComputerSubject: false,
      selectedSubject: "전체",
      subjectMatchMode: "score",
      selectedRegion: "전체",
      regionMatchMode: "score",
      selectedAvailability: "전체",
      availabilityMatchMode: "score",
      searchKeyword: "",
      weightMulticultural: 35,
      weightElementary: 35,
      weightSubject: 20,
      weightRegionTime: 10,
      sortBy: "score_desc"
    }
  },
  {
    id: "strict_multicultural_low_elem",
    title: "🔒 [현재 수업-필수검증] 다문화+저학년 경력 필수 조건",
    description: "다문화 지도 경력과 초등 방과후 경력을 필수 조건으로 설정하여 미충족 시 탈락 처리",
    iconName: "ShieldAlert",
    config: {
      presetName: "다문화 저학년 필수 검증반",
      targetGrade: "low_elem",
      focusCompetency: "multicultural",
      requireMulticultural: true,
      requireElementary: true,
      requireComputerSubject: false,
      selectedSubject: "전체",
      subjectMatchMode: "score",
      selectedRegion: "전체",
      regionMatchMode: "score",
      selectedAvailability: "전체",
      availabilityMatchMode: "score",
      searchKeyword: "",
      weightMulticultural: 40,
      weightElementary: 35,
      weightSubject: 15,
      weightRegionTime: 10,
      sortBy: "score_desc"
    }
  },
  {
    id: "future_coding_class",
    title: "💻 [향후 수업] 초등 블록코딩 & 타자 전문반",
    description: "코딩 입문 및 컴퓨터 기초/타자 연습 과목 전문성과 실습 중심 커리큘럼 구성 역량을 우선 평가",
    iconName: "Code",
    config: {
      presetName: "초등 코딩 & 타자 전문반",
      targetGrade: "all_elem",
      focusCompetency: "computer_digital",
      requireMulticultural: false,
      requireElementary: false,
      requireComputerSubject: true,
      selectedSubject: "블록 코딩 입문",
      subjectMatchMode: "score",
      selectedRegion: "전체",
      regionMatchMode: "score",
      selectedAvailability: "전체",
      availabilityMatchMode: "score",
      searchKeyword: "",
      weightMulticultural: 15,
      weightElementary: 30,
      weightSubject: 40,
      weightRegionTime: 15,
      sortBy: "score_desc"
    }
  },
  {
    id: "future_global_english",
    title: "🌐 [향후 수업] 글로벌 회화 및 국제학교 전담반",
    description: "국제학교/원어민 아동 대상 영어 수업 역량과 외국어 전달 능력 위주의 우수 강사 선별",
    iconName: "Globe",
    config: {
      presetName: "글로벌 영어 회화 전담반",
      targetGrade: "any",
      focusCompetency: "multicultural",
      requireMulticultural: false,
      requireElementary: false,
      requireComputerSubject: false,
      selectedSubject: "영어 회화",
      subjectMatchMode: "score",
      selectedRegion: "전체",
      regionMatchMode: "score",
      selectedAvailability: "전체",
      availabilityMatchMode: "score",
      searchKeyword: "",
      weightMulticultural: 45,
      weightElementary: 20,
      weightSubject: 25,
      weightRegionTime: 10,
      sortBy: "score_desc"
    }
  }
];
