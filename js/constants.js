const oldSettingsKey = "sllgms-v3";

const imageKey = 'sllgms-v3-background';

const profilesKey = 'sllgms-v3-profiles';

const selectedProfileKey = 'sllgms-v3-selected-profile';

const appStateKey = 'sllgms-v3-app-state';



let appState = {

    "score": 0,

    "questions": [],

    "backgroundImage": null,

    "gameAreaColor": "#293247CC",

    "gameAreaLightColor": "#EFEFEF",

    "isExperimentalOpen": false,

    "isLegacyOpen": false,

    "sfx": "none",

    "fastUi": true,

    "hideFeedback": false,

    "manualSettings": false,

    "staticButtons": true,

    "darkMode": true,

    "flatSettings": false,

    "swapButtons": false,

    "dynamicSwapButtons": false,

    "cyanPreset": false,

    "navBar": false,

    "sideTabStyle": "classic",

    "timerAnimation": "stepEaseOut",

    "fontSize": 1,

    "uiFont": "inter",

    "uiFontCustom": "",

    "uiFontFileData": "",

    "uiFontFileName": "",

    "uiDensity": 1,

    "multipleConclusionsMode": false,

    "numConclusions": 3,

    "timeBonusPerConclusionEnabled": false,

    "timeBonusPerConclusion": 3,

    "bracketColor": "#3377ff",

    "colorWords": false,

    "colorTimer": false,

    "timerHeight": 20,

    "borderRadius": "rounded",

    "premiseStyle": "minimal",

    "conclusionStyle": "minimal",

    "conclusionColor": "#ffffff",

    "buttonStyle": "contrast",

    "premiseFont": "default",

    "premiseFontCustom": "",

    "premiseFontFileData": "",

    "premiseFontFileName": "",

    "scoreMode": "correct",

    "hideSideButtons": false,

    "stimulusSize": 1.125,

};



let savedata = {

    "version": 3,

    "premises": 2,

    "timer": 30,

    "enableDistinction": true,

    "enableLinear": true,

    "linearWording": 'topunder,comparison,contains',

    "enableSyllogism": false,

    "enableAnalogy": false,

    "invertAnalogyConclusion": false,

    "invertAnalogyConclusionFreq": 50,

    "enableDirection": true,

    "enableDirection3D": false,

    "enableDirection4D": false,

    "enableMultiDim5D": false,

    "enableMultiDim6D": false,

    "enableAnchorSpace": false,

    "enableBinary": false,

    "enableBinaryAnalogy": false,

    "useMeaningfulWords": false,

    "enableCarouselMode": false,

    "carouselPremisesPerPage": 1,

    "carouselDisableBack": false,

    "carouselAutoAdvanceSeconds": 0,

    "enableNegation": false,

    "negationFrequency": 50,

    "enableConclusionNegation": false,

    "conclusionNegationFrequency": 50,

    "vanishingPremises": false,

    "enableMeta": false,

    "onlyAnalogy": false,

    "onlyBinary": false,

    "maxNestedBinaryDepth": 1,

    "nonsenseWordLength": 3,

    "useNonsenseWords": true,

    "garbageWordLength": 3,

    "useGarbageWords": true,

    "useEmoji": true,

    "meaningfulWordNouns": true,

    "meaningfulWordAdjectives": false,

    "overrideDistinctionPremises": null,

    "overrideLinearPremises": null,

    "overrideSyllogismPremises": null,

    "offsetAnalogyPremises": null,

    "overrideBinaryPremises": null,

    "overrideDirectionPremises": null,

    "overrideDirection3DPremises": null,

    "overrideDirection4DPremises": null,

    "overrideAnchorSpacePremises": null,

    "overrideMultiDim5DPremises": null,

    "overrideMultiDim6DPremises": null,

    "overrideDistinctionTime": null,

    "overrideLinearTime": null,

    "overrideSyllogismTime": null,

    "offsetAnalogyTime": null,

    "overrideBinaryTime": null,

    "overrideDirectionTime": null,

    "overrideDirection3DTime": null,

    "overrideDirection4DTime": null,

    "overrideAnchorSpaceTime": null,

    "overrideMultiDim5DTime": null,

    "overrideMultiDim6DTime": null,

    "overrideDistinctionWeight": 150,

    "overrideLeftRightWeight": 100,

    "overrideTopUnderWeight": 100,

    "overrideComparisonWeight": 100,

    "overrideTemporalWeight": 100,

    "overrideContainsWeight": 100,

    "overrideSyllogismWeight": 100,

    "overrideDirectionWeight": 100,

    "overrideDirection3DWeight": 100,

    "overrideDirection4DWeight": 100,

    "overrideMultiDim5DWeight": 100,

    "overrideMultiDim6DWeight": 100,

    "overrideAnchorSpaceWeight": 100,

    "overrideAnchorSpaceV2Premises": null,

    "overrideAnchorSpaceV2Time": null,

    "overrideAnchorSpaceV2Weight": 100,

    "overrideSpace5DScramble": null,

    "overrideSpace6DScramble": null,

    "useJunkEmoji": true,

    "useVisualNoise": false,

    "useTopo": false,

    "visualNoiseSplits": 5,

    "space2DHardModeLevel": 0,

    "space3DHardModeLevel": 0,

    "space4DHardModeLevel": 0,

    "space5DHardModeLevel": 0,

    "space6DHardModeLevel": 0,

    "binaryHardModeLevel": 0,

    "anchorSpaceHardModeLevel": 0,

    "space3DInterference": 0,

    "space4DInterference": 0,

    "space5DInterference": 0,

    "space6DInterference": 0,

    "enableAnchorSpaceV2": false,

    "anchorSpaceV2ShapeCount": 4,

    "anchorSpaceV2HardModeLevel": 0,

    "anchorSpaceV2PauseTimer": true,

    "scrambleFactor": 80,

    "enableConnectionBranching": true,

    "enableTransformSet": true,

    "enableTransformMirror": true,

    "enableTransformScale": true,

    "enableTransformRotate": false,

    "enableTransformInterleave": false,

    "enableTransformContinuous": false,

    "autoProgression": true,

    "autoProgressionGoal": 10,

    "autoProgressionTrailing": 30,

    "autoProgressionPercentSuccess": 90,

    "autoProgressionPercentFail": 65,

    "autoProgressionGrouping": 'all-separate',

    "spoilerConclusion": false,

    "enableBacktrackingLinear": false,

    "minimalMode": false,

    "halfMinimalMode": false,

    "invertedMinimalMode": false,

    "dailyProgressGoal": null,

    "weeklyProgressGoal": null,

    "widePremises": false,

    "enableColorless": false,

    "enableMixedModes": false,

    "onlyMixedModes": false,

    "enableHarderConclusions": false,

    "autoProgressionChange": 'custom',

    "autoProgressionTimeDrop": 5,

    "autoProgressionTimeBump": 5,

    "anchorSpaceFixedPositions": false,

    "enableStimulusSets": false,

    "stimulusSetSize": 2,

    "enableDoubleDistance": false,

    "doubleDistanceFrequency": 100,

    "enableDoubleDistanceConclusions": false,

};



const defaultSavedata = structuredClone(savedata);



const compressedSettings = {

    "enableDistinction": "dist",

    "enableComparison": "comp",

    "enableSyllogism": "syll",

    "enableAnalogy": "ana",

    "enableDirection": "dir2D",

    "enableDirection3D": "dir3D",

    "enableDirection4D": "dir4D",

    "enableMultiDim5D": "md5D",

    "enableMultiDim6D": "md6D",

    "enableAnchorSpace": "anc",

    "enableBinary": "bin",

    "enableBinaryAnalogy": "binanl",

    "useMeaningfulWords": "words",

    "enableCarouselMode": "carousel",

    "carouselPremisesPerPage": "carouselPPP",

    "carouselDisableBack": "carouselNoBack",

    "carouselAutoAdvanceSeconds": "carouselAuto",

    "enableTemporal": "temp",

    "enableNegation": "neg",

    "negationFrequency": "negFreq",

    "enableConclusionNegation": "concNeg",

    "conclusionNegationFrequency": "concNegFreq",

    "vanishingPremises": "vanishPrem",

    "enableMeta": "meta",

    "onlyAnalogy": "onlyAna",

    "onlyBinary": "onlyBin",

    "maxNestedBinaryDepth": "binDepth",

    "nonsenseWordLength": "nonsenseLen",

    "useNonsenseWords": "nonsense",

    "garbageWordLength": "garbageLen",

    "useGarbageWords": "garbage",

    "useEmoji": "emoji",

    "meaningfulWordNouns": "nouns",

    "meaningfulWordAdjectives": "adjectives",

    "overrideDistinctionPremises": "distP",

    "overrideComparisonPremises": "compP",

    "overrideTemporalPremises": "tempP",

    "overrideSyllogismPremises": "syllP",

    "offsetAnalogyPremises": "anaP",

    "overrideBinaryPremises": "binP",

    "overrideDirectionPremises": "dir2DP",

    "overrideDirection3DPremises": "dir3DP",

    "overrideDirection4DPremises": "dir4DP",

    "overrideMultiDim5DPremises": "md5DP",

    "overrideMultiDim6DPremises": "md6DP",

    "overrideAnchorSpacePremises": "ancP",

    "overrideDistinctionTime": "distT",

    "overrideComparisonTime": "compT",

    "overrideTemporalTime": "tempT",

    "overrideSyllogismTime": "syllT",

    "offsetAnalogyTime": "anaT",

    "overrideBinaryTime": "binT",

    "overrideDirectionTime": "dir2DT",

    "overrideDirection3DTime": "dir3DT",

    "overrideDirection4DTime": "dir4DT",

    "overrideMultiDim5DTime": "md5DT",

    "overrideMultiDim6DTime": "md6DT",

    "overrideAnchorSpaceTime": "ancT",

    "overrideDistinctionWeight": "distW",

    "overrideLeftRightWeight": "lrW",

    "overrideTopUnderWeight": "tuW",

    "overrideComparisonWeight": "compW",

    "overrideTemporalWeight": "tempW",

    "overrideContainsWeight": "contW",

    "overrideSyllogismWeight": "syllW",

    "overrideDirectionWeight": "dir2DW",

    "overrideDirection3DWeight": "dir3DW",

    "overrideDirection4DWeight": "dir4DW",

    "overrideMultiDim5DWeight": "md5dW",

    "overrideMultiDim6DWeight": "md6dW",

    "overrideAnchorSpaceWeight": "ancW",

    "overrideDistinctionScramble": "distScr",

    "overrideLinearScramble": "linScr",

    "overrideSpace2DScramble": "dir2DScr",

    "overrideSpace3DScramble": "dir3DScr",

    "overrideSpace4DScramble": "dir4DScr",

    "overrideSpace5DScramble": "md5DScr",

    "overrideSpace6DScramble": "md6DScr",

    "overrideSyllogismScramble": "syllScr",

    "overrideAnalogyScramble": "anaScr",

    "overrideAnchorSpaceScramble": "ancScr",

    "overrideAnchorSpaceV2Scramble": "ancV2Scr",

    "overrideBinaryScramble": "binScr",

    "useJunkEmoji": "junk",

    "useVisualNoise": "vnoise",

    "useTopo": "topo",

    "visualNoiseSplits": "vsplits",

    "space2DHardModeLevel": "transform2D",

    "space3DHardModeLevel": "transform3D",

    "space4DHardModeLevel": "transform4D",

    "space5DHardModeLevel": "transform5D",

    "space6DHardModeLevel": "transform6D",

    "binaryHardModeLevel": "transformBinary",

    "anchorSpaceHardModeLevel": "ancTfm",

    "space3DInterference": "i3D",

    "space4DInterference": "i4D",

    "space5DInterference": "i5D",

    "space6DInterference": "i6D",

    "enableAnchorSpaceV2": "ancV2",

    "anchorSpaceV2ShapeCount": "ancV2C",

    "anchorSpaceV2HardModeLevel": "ancV2T",

    "anchorSpaceV2PauseTimer": "ancV2P",

    "scrambleFactor": "scrambleF",

    "enableConnectionBranching": "branch",

    "enableTransformSet": "tset",

    "enableTransformMirror": "tMirror",

    "enableTransformScale": "tScale",

    "enableTransformRotate": "tRotate",

    "enableTransformInterleave": "tInterleave",

    "enableTransformContinuous": "tContinuous",

    "autoProgression": "auto",

    "autoProgressionGoal": "goal",

    "autoProgressionTrailing": "autoT",

    "autoProgressionPercentSuccess": "autoS",

    "autoProgressionPercentFail": "autoF",

    "autoProgressionGrouping": 'autoG',

    "autoProgressionChange": 'autoC',

    "autoProgressionTimeDrop": 'autoTD',

    "autoProgressionTimeBump": 'autoTB',

    "spoilerConclusion": "spoiler",

    "enableBacktrackingComparison": "backC",

    "enableBacktrackingTemporal": "backT",

    "enableLinear": "lin",

    "linearWording": 'linW',

    "overrideLinearPremises": "linP",

    "overrideLinearTime": "linT",

    "enableBacktrackingLinear": "backL",

    "minimalMode": "min",

    "halfMinimalMode": "halfMin",

    "invertedMinimalMode": "invMin",

    "multipleConclusionsMode": "multiConc",

    "numConclusions": "numConc",

    "timeBonusPerConclusionEnabled": "timeBonusEnabled",

    "timeBonusPerConclusion": "timeBonus",

    "dailyProgressGoal": "dGoal",

    "weeklyProgressGoal": "wGoal",

    "widePremises": "wide",

    "enableColorless": "colorless",

    "enableMixedModes": "mixed",

    "onlyMixedModes": "onlyMixed",

    "enableHarderConclusions": "hardConc",

    "enableStimulusSets": "stimSets",

    "stimulusSetSize": "stimSetSize",

};



const keySettingMap = {
    "p-1": "enableDistinction",
    "p-1-premises": "overrideDistinctionPremises",
    "p-1-time": "overrideDistinctionTime",
    "p-1-scramble": "overrideDistinctionScramble",
    "p-2": "enableLinear",
    "p-2-premises": "overrideLinearPremises",
    "p-2-time": "overrideLinearTime",
    "p-2-scramble": "overrideLinearScramble",
    "p-3": "enableSyllogism",
    "p-3-premises": "overrideSyllogismPremises",
    "p-3-time": "overrideSyllogismTime",
    "p-3-scramble": "overrideSyllogismScramble",
    "p-4": "enableAnalogy",
    "p-4-premises": "offsetAnalogyPremises",
    "p-4-time": "offsetAnalogyTime",
    "p-4-scramble": "overrideAnalogyScramble",
    "p-4-invert": "invertAnalogyConclusion",
    "p-4-invert-freq": "invertAnalogyConclusionFreq",
    "p-5": "premises",
    "p-6": "enableDirection",
    "p-6-premises": "overrideDirectionPremises",
    "p-6-time": "overrideDirectionTime",
    "p-6-scramble": "overrideSpace2DScramble",
    "p-7": "enableBinary",

    "p-7a": "enableBinaryAnalogy",
    "p-7-premises": "overrideBinaryPremises",
    "p-7-time": "overrideBinaryTime",
    "p-7-scramble": "overrideBinaryScramble",
    "p-8": "useMeaningfulWords",
    "p-9": "enableCarouselMode",
    "p-9-premises": "carouselPremisesPerPage",
    "p-9-noback": "carouselDisableBack",
    "p-9-auto": "carouselAutoAdvanceSeconds",
    "p-11": "enableNegation",
    "p-11-freq": "negationFrequency",
    "p-11-conc": "enableConclusionNegation",
    "p-11-conc-freq": "conclusionNegationFrequency",
    "p-11-vanish": "vanishingPremises",
    "p-12": "enableDirection3D",
    "p-12-premises": "overrideDirection3DPremises",
    "p-12-time": "overrideDirection3DTime",
    "p-12-scramble": "overrideSpace3DScramble",
    "p-13": "enableDirection4D",
    "p-13-premises": "overrideDirection4DPremises",
    "p-13-time": "overrideDirection4DTime",
    "p-13-scramble": "overrideSpace4DScramble",
    "p-13-5d": "enableMultiDim5D",
    "p-13-5d-premises": "overrideMultiDim5DPremises",
    "p-md5d-weight": "overrideMultiDim5DWeight",
    "p-13-5d-time": "overrideMultiDim5DTime",
    "p-13-5d-scramble": "overrideSpace5DScramble",
    "p-13-6d": "enableMultiDim6D",
    "p-13-6d-premises": "overrideMultiDim6DPremises",
    "p-md6d-weight": "overrideMultiDim6DWeight",
    "p-13-6d-time": "overrideMultiDim6DTime",
    "p-13-6d-scramble": "overrideSpace6DScramble",
    "p-14": "onlyAnalogy",
    "p-15": "onlyBinary",
    "p-16": "enableMeta",
    "p-17": "maxNestedBinaryDepth",
    "p-19": "nonsenseWordLength",
    "p-20": "useNonsenseWords",
    "p-21": "useEmoji",
    "p-22": "meaningfulWordNouns",
    "p-23": "meaningfulWordAdjectives",
    "p-26": "garbageWordLength",
    "p-27": "useGarbageWords",
    "p-28": "useJunkEmoji",
    "p-29": "space2DHardModeLevel",
    "p-30": "space3DHardModeLevel",
    "p-30-int": "space3DInterference",
    "p-31": "scrambleFactor",
    "p-32": "enableConnectionBranching",
    "p-33": "space4DHardModeLevel",
    "p-33-int": "space4DInterference",
    "p-33-5d": "space5DHardModeLevel",
    "p-33-5d-int": "space5DInterference",
    "p-33-6d": "space6DHardModeLevel",
    "p-33-6d-int": "space6DInterference",
    "p-33-anc": "anchorSpaceHardModeLevel",
    "p-34": "enableTransformSet",
    "p-35": "enableTransformMirror",
    "p-36": "enableTransformScale",
    "p-37": "enableTransformRotate",
    "p-38": "useVisualNoise",
    "p-39": "visualNoiseSplits",
    "p-70": "useTopo",
    "p-71": "stimulusSize",
    "p-40": "enableTransformInterleave",

    "p-40c": "enableTransformContinuous",
    "p-41": "autoProgression",
    "p-42": "autoProgressionGoal",
    "p-43": "enableAnchorSpace",
    "p-44-premises": "overrideAnchorSpacePremises",
    "p-45-time": "overrideAnchorSpaceTime",
    "p-43-scramble": "overrideAnchorSpaceScramble",
    "p-anc-v2": "enableAnchorSpaceV2",
    "p-anc-v2-count": "anchorSpaceV2ShapeCount",
    "p-anc-v2-hard": "anchorSpaceV2HardModeLevel",
    "p-anc-v2-pause": "anchorSpaceV2PauseTimer",
    "p-anc-v2-premises": "overrideAnchorSpaceV2Premises",
    "p-anc-v2-time": "overrideAnchorSpaceV2Time",
    "p-anc-v2-weight": "overrideAnchorSpaceV2Weight",
    "p-anc-v2-scramble": "overrideAnchorSpaceV2Scramble",
    "p-anc-v2-fixed": "anchorSpaceFixedPositions",
    "p-46": "spoilerConclusion",
    "p-47": "enableBacktrackingLinear",
    "p-48": "minimalMode",
    "p-48-half": "halfMinimalMode",
    "p-48-inverted": "invertedMinimalMode",
    "p-multi-conc": "multipleConclusionsMode",
    "p-num-conc": "numConclusions",
    "p-time-bonus-enabled": "timeBonusPerConclusionEnabled",
    "p-time-bonus-amount": "timeBonusPerConclusion",
    "p-49": "autoProgressionTrailing",
    "p-50": "autoProgressionPercentSuccess",
    "p-51": "autoProgressionPercentFail",
    "p-52": "autoProgressionGrouping",
    "p-53": "overrideDistinctionWeight",
    "p-54": "overrideLeftRightWeight",
    "p-55": "overrideTopUnderWeight",
    "p-56": "overrideComparisonWeight",
    "p-57": "overrideTemporalWeight",
    "p-58": "overrideSyllogismWeight",
    "p-59": "overrideDirectionWeight",
    "p-60": "overrideDirection3DWeight",
    "p-61": "overrideDirection4DWeight",
    "p-62": "overrideAnchorSpaceWeight",
    "p-63-optional": "dailyProgressGoal",
    "p-64-optional": "weeklyProgressGoal",
    "p-65": "overrideContainsWeight",
    "p-66": "widePremises",
    "p-colorless": "enableColorless",
    "p-mixed": "enableMixedModes",
    "p-mixed-only": "onlyMixedModes",
    "p-hard-conc": "enableHarderConclusions",
    "p-67": "autoProgressionChange",
    "p-68": "autoProgressionTimeDrop",
    "p-69": "autoProgressionTimeBump",
    "p-stim-sets": "enableStimulusSets",
    "p-stim-set-size": "stimulusSetSize",
    "p-double-distance": "enableDoubleDistance",
    "p-double-distance-freq": "doubleDistanceFrequency",
    "p-double-distance-conclusions": "enableDoubleDistanceConclusions",
    "p-binary-transform": "binaryHardModeLevel",
};



const legacySettings = [

    "enableDirection4D",

    "enableAnchorSpace",

    "enableAnchorSpaceV2",

    "enableBinary",

    "enableBinaryAnalogy",

    "enableCarouselMode",

    "enableNegation",

    "enableMeta",

    "onlyAnalogy",

    "onlyBinary",

    "maxNestedBinaryDepth",

    "offsetAnalogyPremises",

    "overrideBinaryPremises",

    "overrideDirection4DPremises",

    "overrideAnchorSpacePremises",

    "overrideAnchorSpaceV2Premises",

    "offsetAnalogyTime",

    "overrideBinaryTime",

    "overrideDirection4DTime",

    "overrideAnchorSpaceTime",

    "overrideAnchorSpaceV2Time",

    "overrideDirection4DWeight",

    "overrideAnchorSpaceV2Weight",

    "overrideAnchorSpaceWeight",

    "space2DHardModeLevel",

    "space3DHardModeLevel",

    "space4DHardModeLevel",

    "anchorSpaceHardModeLevel",

    "anchorSpaceV2HardModeLevel",

    "anchorSpaceV2ShapeCount",

    "enableTransformSet",

    "enableTransformMirror",

    "enableTransformScale",

    "enableTransformRotate",

    "enableTransformInterleave",

    "enableTransformContinuous",

    "enableStimulusSets",

    "stimulusSetSize",

];



const meaningfulWords = {

    nouns: [
"de lo que",
"uno de los","a través de","en el que","una de las","por lo que","a pesar de","todo lo que","en la que","a partir de","que no se",
"lo que se","antes de que","y de la","de la vida","se trata de","la mayoría de","es lo que","el caso de","cuenta de que","a lo largo",
"en el caso","de que el","de que la","a la que","todo el mundo","un par de","parte de la","de la ciudad","al mismo tiempo","la que se",
"y a la","el que se","en lo que","el hecho de","la idea de","a los que","la posibilidad de","a la vez","a punto de","en los que",
"y en el","por qué no","lo largo de","por lo tanto","de que se","de acuerdo con","en ese momento","y en la","de la misma","cada uno de",
"de la casa","de todos los","de que no","una serie de","cada vez más","hecho de que","a lo que","en el mundo","con la cabeza","de modo que",
"en cuanto a","en que se","través de la","la necesidad de","de los que","en lugar de","que se le","que en el","los que se","lo que le",
"el resto de","lo único que","que se había","después de la","el punto de","más allá de","una especie de","por parte de","a través del","la hora de",
"punto de vista","en las que","lo que no","en el suelo","en este caso","a su vez","en medio de","por primera vez","en la vida","un poco de",
"el número de","lo que es","al igual que","el fin de","a su lado","en el momento","mayoría de los","y de los","por encima de","el nombre de",
"de la historia","a todos los","la historia de","este tipo de","el proceso de","la puerta de","lo que había","lo que me","la presencia de","de la que",
"con lo que","a la hora","de la sociedad","de la mano","por otra parte","que ver con","la vida de","la casa de","que se ha","de las personas",
"dentro de la","que en la","que no es","en caso de","la existencia de","en relación con","el desarrollo de","de su vida","de todas las","más o menos",
"por medio de","la muerte de","poco a poco","pesar de que","de la Ley","cada vez que","por lo menos","y de las","cada una de","en el mismo",
"el momento de","de la noche","la mayor parte","de la familia","el uso de","un poco más","de la población","en vez de","parte de los","de que los",
"para que se","a medida que","de la empresa","uno de ellos","en todos los","a la puerta","que no me","los ojos de","en la cama","con la que",
"la falta de","se dio cuenta","a los ojos","de la muerte","en torno a","una vez más","y a los","a fin de","por el contrario","la capacidad de",
// "una vez que","un grupo de","momento en que","en el centro","es que no","de los dos","en este sentido","en el ámbito","en primer lugar","que le había",
// "en forma de","la cabeza y","frente a la","por otro lado","se trataba de","por su parte","junto a la","la ciudad de","la forma de","de la tierra",
// "de los años","las que se","la sensación de","para que no","en la mano","con el fin","que iba a","como si fuera","uno de sus","al día siguiente",
// "con los ojos","en la casa","lado de la","de los hombres","en la parte","y lo que","de manera que","de su padre","que no le","los Estados Unidos",
// "con el que","las personas que","en el fondo","de la guerra","que no lo","la Universidad de","de la Universidad","que no había","en la misma","de la puerta",
// "los ojos y","de la mañana","la primera vez","en busca de","es posible que","antes de la","en la ciudad","dio cuenta de","y que no","la voz de",
// "a las que","con una sonrisa","a su alrededor","no se puede","después de que","que lo que","el centro de","que ya no","el momento en","en el campo",
// "el tipo de","en el siglo","de diciembre de","una y otra","en los últimos","de los derechos","mayor parte de","de las mujeres","al lado de","tener en cuenta",
// "y que se","al otro lado","en función de","a los demás","por la que","al cabo de","a la luz","se refiere a","de este modo","por el que",
// "al tiempo que","no creo que","a sí mismo","en el interior","en la actualidad","medio de la","el de la","la base de","historia de la","tal y como",
// "y otra vez","de las que","que no era","la creación de","a que se","se acercó a","en el artículo","en el año","con respecto a","no es un",
// "en la calle","de vez en","algunos de los","la mano de","seguro de que","a un lado","que es el","de todo el","y no se","la década de",
// "vez en cuando","de la Iglesia","de enero de","de los demás","la luz de","de la mujer","a la gente","lo mismo que","todos los días","que es la",
// "en que la","el sentido de","de la República","en materia de","para que el","en cuenta que","de esta manera","a partir del","se convirtió en","de su madre",
// "de la naturaleza","para que la","que se refiere","de un modo","en todo caso","de una manera","partir de la","de las cosas","me dijo que","en que el",
// "de la cama","la cantidad de","idea de que","desde el punto","por un lado","de mayo de","mayoría de las","de julio de","en uno de","lo que el",
// "de junio de","en todas las","de la información","caso de que","en la cabeza","en el sentido","llevar a cabo","la mitad de","lo que la","el concepto de",
// "en la puerta","teniendo en cuenta","con la mano","en el proceso","no iba a","la puerta del","de la calle","de los casos","lo que te","al final de",
// "a mí me","la verdad es","la mano y","a las personas","por la mañana","de la habitación","con las manos","de marzo de","de octubre de","y con la",
// "como en el","eso es lo","se encuentra en","de la mesa","en la medida","que había sido","en todo el","la puerta y","por la noche","la importancia de",
// "en el tiempo","a la casa","en su vida","la oportunidad de","final de la","verdad es que","en el aire","qué es lo","y de su","que se han",
// "de los Estados","primera vez que","el valor de","de la realidad","no es una","lo largo del","de la tarde","respecto a la","de noviembre de","más de lo",
// "de abril de","la construcción de","las cosas que","en aquel momento","y a su","no lo sé","por lo general","de que su","miembros de la","con la mirada",
// "parte de su","en una de","el sistema de","a causa de","trata de un","debido a la","a lo mejor","que no te","el día de","a su madre",
// "la obra de","segura de que","el riesgo de","de la obra","de que las","no sé si","a su padre","una de sus","con los que","y en los",
// "más que un","de la ley","la impresión de","una forma de","una de ellas","de la cabeza","que es un","los hijos de","los medios de","que no podía",
// "el principio de","de la persona","que todos los","de toda la","de febrero de","sobre la mesa","se convierte en","no puede ser","trata de una","llegar a la",
// "encima de la","en cualquier caso","en su interior","lo que nos","de septiembre de","los miembros de","de la época","a diferencia de","través de los","lo que estaba",
// "en la primera","que tenía que","en contra de","en los años","acerca de la","y con el","el estado de","que hay que","el interior de","en el mercado",
// "a la de","así como la","era lo que","en la zona","con el tiempo","la formación de","de mi vida","más de una","la aplicación de","un hombre que",
// "de los niños","de la gente","lo que ha","sobre todo en","en un momento","parte de las","si no se","lo que yo","desarrollo de la","como si no",
// "de todo lo","a la vida","es uno de","de la primera","en la historia","la realización de","ninguno de los","de la Unión","en el primer","el resultado de",
// "de un hombre","en el capítulo","de los cuales","de uno de","a su casa","algunas de las","no te preocupes","la esperanza de","en su casa","el nivel de",
// "por un momento","pero no se","la imagen de","no es el","cierto es que","después de todo","la sala de","de la actividad","se va a","de la cultura",
// "después de haber","la producción de","y por qué","un sistema de","de la política","cerca de la","es cierto que","en voz baja","hasta que se","un montón de",
// "en su caso","de la comunidad","más de un","y en las","todo el tiempo","que la gente","a los niños","de Estados Unidos","de todos modos","la forma en",
// "hoy en día","en el marco","la Ley de","que no hay","la persona que","fuera de la","el objetivo de","debido a que","a la vista","a su hijo",
// "se encogió de","la calidad de","en la tierra","de la situación","a un hombre","y a las","todos los que","puerta de la","de las dos","la cabeza de",
// "otro lado de","encogió de hombros","el tiempo que","no voy a","en la sala","para que los","la pérdida de","las palabras de","de una vez","relación con el",
// "el poder de","no se había","el control de","la vida y","a favor de","no sé qué","más que una","en la habitación","no se ha","resto de la",
// "a los hombres","que es una","de la zona","la relación entre","de agosto de","que era un","en este momento","de su cuerpo","por parte del","la de la",
// "en la boca","a modo de","en Estados Unidos","un conjunto de","del siglo XX","es que la","del mismo modo","el estudio de","debajo de la","el ejercicio de",
// "a todo el","largo de la","a uno de","medios de comunicación","el campo de","a los dos","y por eso","los que no","no se le","en la práctica",
// "en la mesa","una parte de","abrió la puerta","el ámbito de","lo que más","en el cual","general de la","a menos que","en el camino","estaba a punto",
// "la libertad de","es que el","de la iglesia","sensación de que","el resto del","lo cierto es","en el lugar","en voz alta","la vez que","a todas las",
// "o de la","como si se","que va a","con la misma","de la cocina","a la cama","en el futuro","los derechos de","la fuerza de","derecho a la",
// "el cuerpo de","la aparición de","me di cuenta","través de las","de la organización","no hay nada","a la mujer","en contacto con","posibilidad de que","de que lo",
// "lo que está","de cada uno","de esta forma","de una forma","al ver que","era un hombre","que en los","relación con la","dentro de los","en el trabajo",
// "por debajo de","de que en","y al cabo","centro de la","no es la","es una de","le había dicho","la ausencia de","en términos de","por encima del",
// "me parece que","los procesos de","de los trabajadores","la intención de","todo el día","forma en que","un punto de","cuanto a la","del siglo XIX","en la mayoría",
// "algo que no","un hombre de","el mundo de","en la cara","el conjunto de","el trabajo de","el derecho de","el tiempo de","de los más","que no tenía",
// "el camino de","a la mesa","no se trata","a las mujeres","no se lo","en la cocina","el derecho a","a largo plazo","de la Administración","el rostro de",
// "que se puede","y en su","que se trata","dentro de un","a la calle","a ver a","de las manos","que en su","los últimos años","de la Constitución",
// "de la educación","a la ciudad","en el pasado","todo tipo de","de las relaciones","gracias a la","de un lado","lo que en","los seres humanos","todas las cosas",
// "cerró los ojos","de los países","de los recursos","el papel de","como en la","la expresión de","de los mismos","pero no lo","de la economía","y que la",
// "de este tipo","la madre de","a la altura","la situación de","los efectos de","es capaz de","la llegada de","la mirada de","en los ojos","el deseo de",
// "vez que se","que el hombre","la de los","pesar de la","los resultados de","se puso en","a sí misma","que acababa de","el marco de","de alguna manera",
// "en casa de","en la oscuridad","el grado de","como consecuencia de","que se les","y se lo","presidente de la","en el país","tiene que ver","lo primero que",
// "desde el principio","interior de la","lo que él","la teoría de","se volvió hacia","detrás de la","las condiciones de","la medida en","con las que","y sobre todo",
// "y por la","que a la","de la región","de sí mismo","de la sala","de este libro","la búsqueda de","en el contexto","gran parte de","medida en que",
// "de la acción","el hombre que","el tema de","se dirigió a","caso de la","muchos de los","y empezó a","nada que ver","un proceso de","y después de",
// "después de un","es el que","impresión de que","que se habían","día en que","la luz del","fin de semana","la última vez","de la libertad","al fin y",
// "por supuesto que","que se me","en su lugar","toda la vida","otra cosa que","así como el","le dio un","va a ser","de su casa","iba a ser",
// "se puso a","consciente de que","a la derecha","de la enfermedad","que se encuentra","es la que","dos o tres","de la existencia","de la escuela","como si estuviera",
// "en mi vida","que era una","de la ciencia","a mi lado","que yo no","que ha sido","y que el","no es que","el análisis de","estaba en el",
// "como el de","en los casos","la gente que","fin y al","la toma de","en manos de","que se lo","la zona de","la noche anterior","de mi padre",
// "y no me","se sentó en","la cama y","de que me","en el pecho","la parte de","de su propia","razón por la","en cuanto al","uno de esos",
// "de los elementos","es el caso","por la puerta","de la salud","en un lugar","la cual se","de una persona","darse cuenta de","de los servicios","la Unión Europea",
// "en la sociedad","en tanto que","el corazón de","si es que","al que se","lo que hace","por todo el","de más de","en el desarrollo","es más que",
// "y si no","que me había","de forma que","es algo que","se basa en","a una mujer","por todas partes","en algunos casos","de la verdad","las manos en",
// "mientras que el","y la de","lo que era","en el cielo","a sus hijos","de la palabra","y es que","primera vez en","ir a la","de la producción",
// "de la clase","la manera de","de la cual","estaba en la","a la izquierda","a la cabeza","no es posible","y el de","está en el","en que los",
// "aumento de la","de volver a","sin dejar de","lo que a","y de sus","las manos y","dio la vuelta","no va a","luz de la","de los medios",
// "a la persona","que había en","a la mañana","el caso del","la que el","cuál es el","uso de la","momento de la","lo dispuesto en","de la relación",
// "a cambio de","y por lo","el problema de","de la humanidad","le dijo que","la altura de","por ciento de","se le había","que era el","la ayuda de",
// "al final del","de una de","a finales de","de los otros","de la lengua","frunció el ceño","de los pacientes","que estaba en","de los datos","así que no",
// "negó con la","de la década","en virtud de","la cara de","de las empresas","es el de","el padre de","pero lo que","como la de","el lugar de",
// "de una mujer","que está en","más allá del","allá de la","la vida en","en el sistema","de los primeros","de su hijo","la atención de","en segundo lugar",
// "en sus ojos","la voluntad de","de nuevo en","y volvió a","la misma manera","el día en","hacer lo que","en la cual","si no lo","el cual se",
// "pero no es","resto de los","la decisión de","y por el","de ser un","y comenzó a","a mi madre","que no puede","la que no","mitad de la",
// "le dijo a","no era un","por la ventana","la naturaleza de","di cuenta de","que a su","hombres y mujeres","las necesidades de","ya que la","de la luz",
// "convencido de que","en el último","en el corazón","estoy seguro de","en el agua","ya que el","quiere decir que","no quiero que","en algún momento","o en el",
// "de la investigación","en otras palabras","de la forma","la historia del","sobre lo que","no ha sido","los niveles de","la mano en","el que la","en el bolsillo",
// "en la Universidad","en el espacio","a su hija","que no tiene","a la muerte","la mesa de","que ni siquiera","la mujer que","teoría de la","con los brazos",
// "la entrada de","se encuentran en","para el desarrollo","hacia la puerta","un tipo de","través de un","en la forma","causa de la","por la tarde","años de edad",
// "alrededor de la","para llegar a","el tratamiento de","los de la","de las cuales","a que el","una de esas","que había hecho","y le dijo","de la experiencia",
// "en la segunda","de los hechos","que todo el","en medio del","que la mayoría","claro que no","en la región","el propósito de","la dirección de","el libro de",
// "que la vida","a mi padre","al servicio de","mientras que la","el contenido de","caso de los","el fondo de","los pacientes con","se echó a","cuál es la",
// "sino que se","es probable que","lo que los","por todos los","la utilización de","a la misma","sacudió la cabeza","la vista de","era capaz de","de que había",
// "no hay que","de sus padres","a que la","la causa de","no me lo","en toda la","los hombres de","frente a los","de los hijos","el final de",
// "el día que","y se la","la obligación de","al llegar a","pero no me","no es así","yo creo que","la función de","en el sofá","que no son",
// "otro lado del","en la época","los sistemas de","ya no se","la ley de","del proceso de","algo más que","acuerdo con la","está en la","se supone que",
// "un gesto de","la gestión de","hasta que el","millones de dólares","a pesar del","de nuevo a","en la escuela","en la pared","no es lo","la tasa de",
// "a su hermano","el ser humano","en cualquier momento","de los pueblos","la lista de","y sin embargo","de las partes","por el camino","toda la noche","en dirección a",
// "no es más","la acción de","se había convertido","control de la","de la propia","de los grandes","el cumplimiento de","no era el","la línea de","ha dicho que",
// "y con un","que a veces","de ahí que","se puso de","de mi madre","y se puso","algún tipo de","entre los dos","en las manos","los servicios de",
// "para ir a","hasta el punto","de los bienes","que había estado","se dio la","no quería que","de la Comisión","el gobierno de","de tal manera","las manos de",
// "pero eso no","la mesa y","los derechos humanos","salir de la","la mañana siguiente","de acuerdo a","le dije que","de la Tierra","acceso a la","a la cocina",
// "y de que","que se encuentran","de los tres","esta es la","ya que no","última vez que","de esa manera","el grupo de","la información que","ciudad de México",
// "es la de","ha de ser","el que no","que en las","mismo tiempo que","lo que sea","través de una","o en la","este es el","que se encontraba",
// "eso no es","que las personas","gran cantidad de","la protección de","duda de que","de las mismas","que lo había","con el mismo","todos los demás","de otro modo",
// "miró a su","de ese modo","de las actividades","que las cosas","la fecha de","el acceso a","la diferencia entre","de la literatura","nombre de la","lugar en el",
// "de la música","o al menos","el amor de","que en realidad","había convertido en","después de una","por mucho que","que tal vez","el origen de","ninguna de las",
// "sentido de la","los días de","la familia de","no era una","salió de la","que hay en","la experiencia de","y a mí","lo había hecho","de que era",
// "con los demás","de llegar a","en la figura","de la nueva","el que el","de todas formas","día de la","en el segundo","los casos de","lo que les",
// "a la familia","que no sea","de los padres","en el seno","hasta el momento","que se trataba","en el cuerpo","se encontraba en","en sí mismo","a casa de",
// "que no estaba","parte de un","así como de","en el otro","que su padre","nada más que","el de los","de lo contrario","dado cuenta de","se levantó y",
// "lo que quería","la relación de","la participación de","hasta llegar a","es como si","de Buenos Aires","en el libro","momento en el","el sonido de","que todas las",
// "a los otros","hora de la","hay que tener","en la década","se debe a","a una persona","poco más de","que el de","y todos los","una mujer que",
// "a ver si","es mucho más","con un gesto","la que había","de la justicia","el peso de","la condición de","en los primeros","función de la","el paso de",
// "había llegado a","de los miembros","es lo mismo","de lo más","ese tipo de","acuerdo con el","por el momento","se limitó a","se dice que","le había dado",
// "por lo demás","y con una","en ese caso","me voy a","la manera en","y se le","los miembros del","o a la","era como si","de que él",
// "un estado de","que me ha","que él no","hasta que la","lo mucho que","a los de","y se dirigió","y a sus","lo que hay","ámbito de la",
// "alguno de los","la administración de","de que le","de los ojos","que es lo","de algún modo","el objeto de","de la parte","con todos los","del sistema de",
// "que la de","estoy segura de","torno a la","modo en que","como si la","que era la","de la piel","de la madre","toma de decisiones","ver con la",
// "no había sido","de un año","por una parte","y por tanto","casi todos los","y luego se","las características de","de la línea","de sus hijos","de la ventana",
// "me temo que","la evolución de","pesar de su","la gente de","de los procesos","de sus ojos","en el salón","la posición de","en los términos","dentro de las",
// "partir de los","por qué me","borde de la","a lo lejos","en los labios","había sido un","no era la","sabía que no","para que lo","es evidente que",
// "dentro de una","con la ayuda","al margen de","para todos los","de la fuerza","y a veces","no podía ser","que voy a","lo más importante","que los hombres",
// "lo que ella","en el presente","más de la","de la isla","el nombre del","los problemas de","las formas de","por qué se","en torno al","de un sistema",
// "entre los que","en sus manos","el modelo de","que no la","para evitar que","y con los","mano en el","la casa y","con que se","de su hermano",
// "así como los","en el estudio","de la pared","para que me","su relación con","las puertas de","de Nueva York","y yo no","entró en la","más que el",
// "la punta de","a la realidad","delante de la","más que la","he dicho que","la parte superior","había dicho que","son los que","en el apartado","es necesario que",
// "el cambio de","manera en que","que tiene que","no me gusta","después de su","con base en","de su familia","las obras de","de otra manera","que había visto",
// "llegó a la","entrar en la","en relación a","en realidad no","la práctica de","base de datos","de conformidad con","que puede ser","de la cara","estudio de la",
// "la habitación de","pese a que","la estructura de","a no ser","durante todo el","de la violencia","a cada uno","en el plano","tiene que ser","toda su vida",
// "en comparación con","que los demás","en cierto modo","la época de","entrar en el","en cuenta la","miembro de la","abrió los ojos","a cargo de","de que estaba",
// "como se ha","y se quedó","la figura de","de los problemas","las relaciones entre","una persona que","por más que","los nombres de","mientras que en","se había quedado",
// "que a los","la guerra de","cuenta de lo","no es de","largo de los","buena parte de","y no es","es que se","pesar de todo","es la única",
// "la provincia de","esperanza de que","en el hombro","no sé cómo","de las palabras","la cabeza en","en gran medida","resultado de la","punto de partida","de los productos",
// "de pensar en","de vista de","fin de que","ha sido un","y que en","de que ella","en el hospital","de la fe","de ella y","de la memoria",
// "por las que","de esta obra","a base de","los que la","de Dios y","en estos casos","el modo de","años más tarde","de las más","de personas que",
// "a la cara","los hombres que","con el objetivo","de la imagen","por el hecho","en condiciones de","además de la","los datos de","los habitantes de","que no nos",
// "esto es lo","respecto a los","de los ciudadanos","no le había","en el rostro","es el único","de la función","de la otra","que tenía en","el interior del",
// "a tener que","de los sistemas","esto no es","se ha convertido","que todo lo","todos los derechos","la seguridad de","las personas con","de la segunda","de la semana",
// "de los grupos","el curso de","a principios de","la noción de","al menos en","de la teoría","que se hace","refiere a la","pero en el","que en un",
// "de él y","era la primera","el único que","la conclusión de","de la compañía","la elaboración de","la ciudad y","en el sector","la perspectiva de","no sabía qué",
// "y le dio","la clase de","como si el","en muchos casos","década de los","no hace falta","valor de la","no es necesario","llegar a ser","tal vez no",
// "sobre la base","en los países","estaba seguro de","de la mente","de las acciones","estaba segura de","para llevar a","y se sentó","consecuencia de la","por la calle",
// "con la esperanza","hizo un gesto","que el mundo","en este punto","un lado a","de trabajo y","pero no podía","en todo momento","el título de","el conocimiento de",
// "en un mundo","de un grupo","de ir a","los cuales se","el aumento de","la influencia de","se iba a","a la entrada","las actividades de","de la razón",
// "en el pueblo","ha convertido en","será mejor que","la cuestión de","sin necesidad de","mucho más que","y no lo","para que le","la distribución de","mientras que los",
// "que ya se","asegurarse de que","por toda la","de la comunicación","con el nombre","que ella no","había vuelto a","de los árboles","no es tan","que las mujeres",
// "echó a reír","que le habían","en que no","que no ha","sé lo que","en el asiento","como parte de","sin perjuicio de","a alguien que","del Consejo de",
// "cabo de un","nada de lo","en la espalda","puso en pie","de la entrada","lo que he","finales del siglo","de una nueva","el tiempo y","en el coche",
// "como si hubiera","de la administración","en la noche","la que la","no dejaba de","la política de","que había pasado","al pie de","el lugar donde","si fuera un",
// "el contexto de","la ejecución de","la vuelta y","de la policía","el efecto de","muchas de las","a la ventana","por un instante","tal manera que","a la escuela",
// "de su propio","día a día","lo mejor que","como si fueran","creo que no","que en este","que la había","de la nación","tema de la","a la otra",
// "a la conclusión","de un nuevo","casa de la","las Naciones Unidas","a la sociedad","ya se ha","a pensar que","el centro del","todo lo demás","en nombre de",
// "siempre y cuando","es muy importante","del ser humano","de las instituciones","relación con los","así como en","y los que","de la siguiente","un momento en","las posibilidades de",
// "lo que pasa","más y más","que uno de","estuvo a punto","otro tipo de","de la Comunidad","con la intención","todos los hombres","a la policía","el consumo de",
// "de la crisis","a los pies","de ser una","de la boca","relacionados con la","el jefe de","frente a las","ya no es","el suelo y","para lo que",
// "igual que el","es que los","a una de","lado a otro","cerró la puerta","un momento de","es la primera","efectos de la","de la Revolución","se ha de",
// "de la provincia","de la estructura","de las obras","de su hija","se lo había","se caracteriza por","a él y","la suma de","ni idea de","trataba de un",
// "entre otras cosas","a ser un","a su hermana","a toda la","de las condiciones","en una situación","así como las","si no es","sus ojos se","la elección de",
// "de la filosofía","de los resultados","los ojos en","de las grandes","de la democracia","el precio de","de la conciencia","la boca y","con respecto al","que su madre",
// "no había nada","un ejemplo de","un buen rato","no dijo nada","en el ejercicio","por los que","no pudo evitar","con los dedos","no sabía que","hasta el final",
// "creo que es","de los principales","la gente se","que ha de","a toda prisa","todas las personas","los intereses de","es verdad que","que aún no","la mujer de",
// "y se había","que ella se","la cuenta de","de la industria","los padres de","análisis de la","o lo que","es un hombre","tanto en el","lo que significa",
// "era más que","de las fuerzas","no tiene nada","lo que tenía","te voy a","en la silla","medio de un","de las normas","de la luna","su padre y",
// "más remedio que","convertido en un","la definición de","que se pueden","que a mí","a las dos","no deja de","no se me","en Nueva York","había ido a",
// "en el mar","y todo lo","el seno de","ver con el","un trozo de","se fue a","de la calidad","de los últimos","en la cárcel","y creo que",
// "el mundo se","se refiere el","forma parte de","a la primera","el desarrollo del","junto a su","y que los","y el otro","de que un","dentro de su",
// "la vida del","favor de la","el inicio de","su madre y","la razón de","vale la pena","de la sangre","en América Latina","en el estómago","los límites de",
// "durante mucho tiempo","a más de","una mezcla de","de los días","toda clase de","parte de una","medio de una","a su marido","miró a los","sé que no",
// "del resto de","como por ejemplo","mundo de la","en un principio","las relaciones de","el significado de","para ver si","que ir a","por las calles","de la señora",
// "se trate de","ya que se","que cada uno","la vida es","a veces se","le había hecho","decir que no","mano de obra","en la guerra","que si no",
// "en esta ocasión","el modo en","las consecuencias de","a su familia","conclusión de que","que un día","en función del","la mano a","de la gran","era uno de",
// "calidad de vida","en la garganta","la actividad de","lo que respecta","sobre el tema","me ha dicho","la puerta se","de la base","lo que puede","debido a su",
// "que los niños","de la mayoría","la vida que","de su marido","en esos momentos","junto con el","de la creación","a su mujer","en la base","una manera de",
// "que había tenido","el otro lado","o tal vez","y el resto","hasta qué punto","de vuelta a","el hijo de","de las ideas","el recuerdo de","por lo cual",
// "entró en el","de las Naciones","cuenta de la","caso de las","del tipo de","de la manera","a pensar en","en sus brazos","del estado de","los libros de",
// "me alegro de","los principios de","en este capítulo","el paso del","de que yo","el primero en","con toda la","de la voluntad","la edad de","para que las",
// "sé por qué","con la boca","a continuación se","los tipos de","sabía lo que","base de la","y ya no","al resto de","dijo que no","en la obra",
// "de la red","gracias a Dios","y en un","para volver a","mitad del siglo","qué tipo de","gran número de","problema de la","en ese sentido","la tierra de",
// "en lo más","con el paso","el movimiento de","de que es","alguna de las","que él se","de la novela","lo que ocurre","la finalidad de","el establecimiento de",
// "al lado del","con el resto","por qué lo","la cara y","a la habitación","tiempo que se","contra la pared","de los dedos","ya se había","la defensa de",
// "lo que quiero","que no quería","de que te","en su mente","asintió con la","sino que también","del Estado de","una sensación de","que han sido","de cada una",
// "desde el primer","por el otro","la cabeza para","la responsabilidad de","una vez en","de no ser","las palabras que","para ayudar a","en la frente","pero creo que",
// "era evidente que","tú y yo","me refiero a","y de un","tan pronto como","a mí no","los niños y","la cabeza hacia","que se está","en el área",
// "de la Junta","el arte de","las mujeres que","inicio de la","el plan de","con una mano","pero que no","de los valores","Estados Unidos y","por la cual",
// "que no tienen","la tierra y","se ha hecho","mayor parte del","en la mejilla","de la tienda","por sí mismo","era una mujer","la razón por","de la silla",
// "estado de ánimo","su forma de","de su muerte","cuarto de baño","en el piso","a su esposa","no sé por","de la capacidad","el mes de","no tenía nada",
// "la que le","idea de la","la Seguridad Social","pesar de las","en favor de","el Consejo de","del Ministerio de","dio un paso","hizo una pausa","en su rostro",
// "a sus padres","en este libro","no lo es","por lo visto","más de dos","formar parte de","puso de pie","desde la perspectiva","a cabo en","el hombre de",
// "importancia de la","la totalidad de","lugar de la","de la revolución","junto a él","como resultado de","los pies de","en el extranjero","el Ministerio de","en que las",
// "trataba de una","en la empresa","por el cual","como en los","todo lo contrario","pero yo no","las que no","pero no era","en los Estados","la realidad de",
// "y yo nos","el tono de","y de una","uno de estos","en el curso","con todas las","el primero de","se refiere al","para los que","a un grupo",
// "vista de la","los grupos de","campo de la","de que todo","igual que en","de las leyes","el proyecto de","había sido una","aplicación de la","de vida de",
// "en este mundo","en la Ley","ni siquiera se","la cabeza con","vez que la","y yo me","de las primeras","que van a","su capacidad de","la tarea de",
// "en el cuarto","en el espejo","el reconocimiento de","a corto plazo","en una ocasión","de la propiedad","en el punto","se apresuró a","se levantó de","principio de la",
// "y se fue","de los libros","paso del tiempo","los brazos y","de los siglos","es que me","el apoyo de","que se llama","la superficie de","los programas de",
// "ejercicio de la","junto con la","que no está","en lo alto","que estaba a","estilo de vida","en la mente","no es nada","los valores de","en la última",
// "que después de","de los tiempos","la orden de","la mano para","de una hora","el día anterior","lleva a cabo","no tenía ni","no significa que","la sombra de",
// "la hija de","con el corazón","de las tres","también en el","que tener en","llegado el momento","que se haya","en la iglesia","con todo el","en la dirección",
// "que el que","con el mundo","el primer día","volver a la","como para que","dispuesto en el","de un proceso","se ha ido","fue lo que","y eso es",
// "a la perfección","a la señora","el hombre se","esa es la","que se va","vida de los","un programa de","a su amigo","en el exterior","de la de",
// "si no me","un lado y","jefe de la","el espíritu de","en un tono","que se trate","es un buen","la mitad del","acercó a la","que una vez",
// "de haber sido","en la otra","la isla de","de los estudiantes","con todas sus","igual que la","los que el","en cuenta el","a la espera","de una gran",
// "de la plaza","la medida de","del siglo XVIII","y me dijo","aceite de oliva","con un hombre","una mujer de","si no hubiera","las leyes de","la noche en",
// "que vamos a","en el de","a él le","la Ciudad de","de tal modo","camino de la","a toda velocidad","lo alto de","de tu vida","en el patio",
// "con lo cual","que es más","en todas partes","como el que","y al mismo","de la Federación","el reino de","el que los","se había ido","que en ese",
// "se había puesto","con la de","no le gustaba","a ella y","se preguntó si","al borde de","en sí misma","entre sus brazos","y cada uno","que no puedo",
// "en la cuenta","marco de la","de las ciudades","había empezado a","que se nos","la visión de","con un poco","no es cierto","era la única","de la costa",
// "desarrollo de las","los hombres y","que los dos","que un hombre","en un estado","puntos de vista","los estudios de","en el jardín","muerte de su","de una serie",
// "la muerte del","el Espíritu Santo","el que había","sabes lo que","la que los","través de su","en el cuello","en toda su","suficiente como para","de la religión",
// "la prueba de","en la universidad","todo el cuerpo","el borde de","las redes sociales","de los alumnos","como si le","una lista de","el dolor de","los dedos de",
// "respecto a las","que se debe","en la plaza","a ser el","su vida y","a la población","la unidad de","la mente de","una botella de","no pasa nada",
// "lo que ya","en su conjunto","palabra de Dios","en el texto","qué clase de","por la cabeza","de los pies","y tal vez","la que me","pero no le",
// "las cosas de","había dejado de","saber lo que","que con el","se da cuenta","estaba dispuesto a","a que los","por esta razón","en estos momentos","el plazo de",
// "cualquier tipo de","de la unidad","más que a","lo último que","la propuesta de","pero no había","un día de","a la iglesia","la de un","a la sala",
// "es mejor que","de las políticas","hasta ese momento","no lo había","a hablar con","mismo modo que","la población de","y ella se","ningún tipo de","eso es todo",
// "si no te","la determinación de","en mi casa","a las necesidades","de su corazón","el siglo XIX","al principio de","por eso no","que la persona","por delante de",
// "lo que sucede","que no fuera","de su hermana","no me importa","de las formas","cosas que no","las calles de","en ese instante","más importante de","defensa de la",
// "y la otra","a decir que","referencia a la","de la materia","de una sociedad","la Edad Media","y antes de","son capaces de","en todo lo","a la tierra",
// "la noche y","el ruido de","el equipo de","en las relaciones","el uso del","a ir a","y se acercó","está claro que","se le ocurrió","el caso es",
// "de todo tipo","se encontró con","fondo de la","a la parte","y no le","el tamaño de","de nuevo la","de un salto","todo lo posible","fin de la",
// "no vas a","la vida cotidiana","con la idea","no sabía si","se dirigió hacia","cuando se trata","que se produce","de los animales","hasta que no","la mano derecha",
// "cualquier cosa que","caso es que","de la competencia","ya en el","la velocidad de","un total de","había dado cuenta","existencia de un","los restos de","de la Nación",
// "la respuesta de","a la niña","no ser que","con él y","a finales del","a la idea","la organización de","o de los","una suerte de","en pacientes con",
// "que el niño","ya que en","sobre el que","que no sabía","se inclinó hacia","desde el momento","de que sus","de la necesidad","por falta de","los ojos del",
// "esta es una","desde un punto","y que le","eso lo que","la boca de","que se estaba","lo cual se","a mediados de","en su propia","de la capital",
// "un vaso de","ya no era","el mundo y","que él había","de los objetivos","una mano en","respecto de la","los países de","un acto de","muchos de ellos",
// "y miró a","de no haber","la misma forma","eso era lo","el pueblo de","que los que","el área de","en cada uno","tenía que hacer","la sangre de",
// "en presencia de","con el propósito","en las últimas","en el medio","y en ese","lo que sí","otro de los","la cocina y","a qué se","de entrar en",
// "de las autoridades","de la universidad","me doy cuenta","la segunda mitad","puede llegar a","de arriba abajo","por el pasillo","de las características","en compañía de","el cuarto de",
// "hace mucho tiempo","de vida y","junto a los","un modelo de","y no hay","de sí misma","a la boca","sin que se","en su mayoría","no se podía",
// "lo que tú","de la presencia","que iban a","en su momento","la Facultad de","en más de","de las células","de la mitad","que la mujer","de la seguridad",
// "en la playa","nada de eso","de la superficie","se convierten en","que había que","la piel de","te he dicho","tenía que ser","ha sido una","a los pocos",
// "tres o cuatro","en el estado","por medio del","de la construcción","conocimiento de la","algunos de ellos","y no en","de los individuos","la evaluación de","lo que realmente",
// "con el dedo","de los estudios","en el grupo","en la construcción","atención a la","un vistazo a","de ser el","que el tiempo","que me lo","de la responsabilidad",
// "las acciones de","lo que dice","amor de Dios","más que en","con cara de","convertido en una","como los de","que ya había","le dio la","a ella le",
// "acerca de los","que están en","por el mismo","a la semana","la salud de","tono de voz","durante toda la","de acuerdo en","la Secretaría de","que él mismo",
// "que se la","de los seres","también en la","todo aquello que","de su mano","si no fuera","la Constitución de","que el resto","las medidas de","como es el",
// "haga clic en","algo así como","de que una","en ningún caso","en la oficina","y con las","había visto en","la salida de","y cuando se","de su boca",
// "imagen de la","un cambio de","similar a la","que pueden ser","en la tabla","es hora de","a mi casa","ser capaz de","la iglesia de","se volvió a",
// "uno al otro","de miles de","la Segunda Guerra","algunos de sus","de la evolución","la Junta de","la fuente de","de un solo","el rey de","la caída de",
// "de la Historia","disminución de la","como uno de","que no haya","de los mejores","un aumento de","cualquiera de los","un puñado de","casa de los","la declaración de",
// "depende de la","medida que se","un período de","dos tipos de","mayoría de la","en la línea","los campos de","de que a","sino más bien","y el que",
// "las cuales se","la palma de","la lectura de","parte de sus","y a pesar","Segunda Guerra Mundial","de la carretera","en el acto","la calle de","el diseño de",
// "con la otra","es que en","la opinión pública","que mi padre","de la personalidad","el pago de","las normas de","poco después de","desde que se","la probabilidad de",
// "los objetivos de","junto a ella","esperar a que","de los intereses","de la deuda","lo que hacía","a hablar de","la memoria de","da cuenta de","con el de",
// "yo no soy","de parte de","pero es que","partir de las","de la Guerra","se había dado","por qué te","te vas a","en su libro","los brazos de",
// "en muchas ocasiones","la casa del","que hace que","en los pacientes","los ojos cerrados","en la isla","no era más","y él se","para que te","en el borde",
// "de los dioses","la espalda y","al ver a","hacer frente a","lo miró con","vida de la","la venta de","de las funciones","que tiene el","durante un tiempo",
// "que tengo que","un beso en","antes de su","de que pudiera","las Comunidades Autónomas","mundo de los","claro que sí","en cuenta las","con más fuerza","y una vez",
// "que tiene la","lo mejor de","qué iba a","de la autoridad","de un momento","de nuevo el","lo cual no","pie de la","por el suelo","además de los",
// "de agua y","que yo me","de las veces","vez en la","en el siguiente","en los procesos","un millón de","y no de","frente a él","una situación de",
// "mí no me","la mano por","así que se","de los límites","la Casa de","en su sitio","hay algo que","y todas las","tanto en la","en su cabeza",
// "a los hijos","del otro lado","los años de","de la Casa","tarde o temprano","a entrar en","en el art","relacionadas con la","de de de","la estación de",
// "que nunca se","contacto con el","de salir de","así como a","uno de mis","el carácter de","pesar de los","de su rostro","de los partidos","desde una perspectiva",
// "la miró con","que no pueden","de la identidad","y los demás","las mujeres de","en el bosque","de la figura","de los de","qué te parece","la fase de",
// "de una empresa","un plan de","días de la","en menos de","por culpa de","después de las","llevado a cabo","puede ser un","en las calles","en la de",
// "se habla de","la espera de","de la tradición","y no te","en el cuadro","se le ha","a ser una","Dirección General de","de los jóvenes","exactamente lo que",
// "con una mujer","al aire libre","a la historia","cuanto a los","en una especie","de la oficina","pero antes de","que son los","y se ha","a la cual",
// "en la memoria","si fuera una","de la energía","ya que los","de la madrugada","de la izquierda","ha sido el","a la acción","y mucho menos","o de un",
// "la vista y","de la aplicación","relacionados con el","sobre la cama","como de la","forman parte de","que también se","los labios y","en su totalidad","de la demanda",
// "el de las","la obtención de","se van a","a juzgar por","la Cámara de","del mundo y","de las sociedades","voy a hacer","conforme a la","la adquisición de",
// "al frente de","la suerte de","de un gran","de su trabajo","de las principales","de los factores","lo que quiere","partir de ese","tratamiento de la","mayor o menor",
// "de tal forma","de la paz","lo que quieres","de la formación","no es fácil","lo más probable","la Comisión de","la cabeza del","la plaza de","para el caso",
// "la reducción de","por debajo del","a buscar a","en cuanto se","lo que hizo","lo que tiene","de América Latina","así que me","de los principios","y por ello",
// "como ya se","hasta el día","y de lo","a la guerra","de un rato","la opinión de","lo de la","lo que pasó","de ninguna manera","de un niño",
// "el programa de","en la superficie","de la joven","la presencia del","de las ciencias","se suponía que","la presentación de","no estaba en","la resolución de","que había llegado",
// "ver lo que","y que por","por la ley","uso de los","por qué la","a la salida","a todo lo","de pie y","se puede decir","del número de",
// "la información y","sabe lo que","se atrevió a","fue uno de","así es como","una relación de","del que se","la interpretación de","que habían sido","es el momento",
// "dicho que no","se ha visto","la actitud de","pero en la","había sido el","entre las manos","durante los últimos","a este respecto","en la relación","a propósito de",
// "sobre la que","la certeza de","este es un","a raíz de","en la siguiente","lo que su","todos los casos","trata de la","de este mundo","de la revista",
// "el comportamiento de","uno de nosotros","poco antes de","debe de ser","sí mismo y","la base del","que al final","en la entrada","y uno de","de nuevo y",
// "calidad de la","la generación de","en la piel","y no sólo","era una de","a las autoridades","y los ojos","social de la","pero sobre todo","a ambos lados",
// "su condición de","de su amigo","de la Seguridad","y la vida","se ha dicho","del Espíritu Santo","en el plazo","a cabo la","vez que lo","a las de",
// "idea de lo","de su tiempo","de la comida","de las nuevas","en el poder","no está en","la entrada del","que respecta a","el suelo de","que es muy",
// "encima de los","sentido de que","si lo que","de su esposa","era el único","la voz del","acuerdo con las","en ningún momento","se había hecho","los primeros años",
// "en un contexto","a la información","en los siguientes","que volver a","no te lo","a entender que","el régimen de","a sus pies","de los diferentes","la mirada y",
// "resto de las","fin de cuentas","en el brazo","lo establecido en","los puntos de","la figura del","en donde se","durante el día"
],

// BONES
adjectives: [
    "cranial bones", "occipital bone", "parietal bones", "frontal bone", "temporal bone", "sphenoid bones", "ethmoid bone",
    // "facial bones", "nasal bones", "maxilla", "lacrimal bones", "zygomatic bones", "palatine bones", "inferior nasal concha bones", "vomer", "mandible"
],


// SPANISH NOUNS BY FREQUENCY
adjectivesx: [
"tiempo",
"hombre","camino","gente","vida","día","trabajo","llamada","noche","hogar","pensamiento",
"dinero","nombre","padre","chico","lugar","sentimiento","chica","casa","izquierda","derecha",
"madre","curso","papá","mundo","hijo","coche","mujer","amigo","mente","cabeza",
"mamá","niño","trabajo","bebé","familia","habitación","hermano","cabeza","idea","esposa",
"inicio","puerta","pedazo","materia","carrera","escuela","juego","problema","fin","teléfono",
"esperanza","excusa","cara","turno","policía","corazón","preocupación","negocio","reloj","año",
"mano","médico","sentada","segundo","niño","pago","agua","muerte","cosas","minuto",
"parte","persona","bebida","cambio","golpe","cheque","música","interior","sueño","mío",
"acuerdo","punto","cuerpo","querido","oportunidad","cierre","fiesta","hija","palabra","diversión",
"número","historia","conjunto","deseo","esposo","fuego","pelea","descanso","momento","semana",
"soporte","juego","corte","hermana","niño","lado","sangre","verdad","dama","disparo",
"guerra","ruptura","paseo","razón","problema","ciudad","pueblo","confianza","pregunta","oficina",
"mitad","bienvenida","pareja","prisa","cariño","poder","cama","frente","respuesta","pistola",
// "línea","equipo","noticias","capitán","odio","perro","comida","luz","orden","país",
// "elección","hecho","negro","jefe","causa","cena","promesa","plan","tipo","libro",
// "hora","tío","caja","disparo","toque","empresa","pasado","perra","sonido","pelo",
// "ser","conducción","suerte","cima","victoria","control","frío","aire","maestro","baile",
// "sexo","otros","hospital","calle","asesinato","mentira","sueño","captura","dulce","sentido",
// "apuesta","voz","señal","silencio","sentimiento","latido","regreso","café","cita","tirón",
// "secreto","culpa","caída","canción","calma","camino","gota","futuro","lanzamiento","paso",
// "pieza","imagen","tierra","maravilla","valor","presidente","ojo","tipo","estado","figura",
// "acto","ley","beso","obras","informe","dolor","pase","despertar","general","barco",
// "elección","clase","oficial","error","jefe","edad","boca","finalización","ropa","paseo",
// "cumpleaños","oscuridad","sistema","película","tribunal","película","mes","uso","tren","hotel",
// "evidencia","seguridad","información","bolsa","ataque","ronda","azul","estación","mesa","mensaje",
// "historia","tonto","amigo","suelo","sol","mango","ejército","matrimonio","carta","atención",
// "paz","situación","medio","roca","prueba","liderazgo","club","miedo","regalo","idiota",
// "caja","pelota","grupo","barco","conteo","bastardo","crimen","llave","fuerza","caballo",
// "almuerzo","americano","papel","cargo","sorpresa","espacio","caída","honor","accidente","pez",
// "bar","suelo","gobierno","banco","cubierta","mayor","escondite","palo","mar","té",
// "área","vestido","servicio","viaje","radio","golpe","estrella","récord","oferta","prisión",
// "alma","lista","oro","tarde","agente","detective","arreglo","respeto","público","novia",
// "borracho","cerebro","célula","desorden","olor","mosca","asesino","escena","tarjeta","inglés",
// "iglesia","hielo","ventana","parte","risa","teniente","llanto","mamá","visita","asiento",
// "profesor/profesora","relación","placer","cámara","colegio","juez","posición","bien","novio","pared",
// "privado","parada","francés","arte","máquina","verde","policía","vino","apartamento","pueblo",
// "felicitaciones","cárcel","broma","mal","abogado/abogada","campo","contacto","tienda","comercio","profesor/profesora",
// "señora","duda","avión","efectivo","isla","gato/gata","decisión","cerveza","diferencia","empujón",
// "sur","regalo","vaso","árbol","oso/osa","norte","autobús","socio/socia","agarre","víctima",
// "computadora","camión","alcance","tablero","grasa","planeta","búsqueda","viento","arresto","salto",
// "apoyo","magia","mierda","cocina","verano","paciente","tía","experiencia","cielo","río",
// "golpe","fuga","dirección","pie","luna","compañero/compañera","partido","final","humo","culpa",
// "prensa","sonrisa","tipo","misión","favor","acción","deber","precio","guardia","riesgo",
// "aviso","enemigo/enemiga","patada","carrera","traje","ajuste","director/directora","lugar","cruz","brazo",
// "arriba","pollo","departamento","héroe","gas","sargento","bajo","pierna","gusto","desperdicio",
// "oeste","grupo","batalla","estudio","mención","campana","escenario","agujero","cerradura","arma",
// "energía","trato","quemadura","forma","cielo","desayuno","banda","pista","espíritu","nariz",
// "favorito/favorita","memoria","risa","rollo","testigo","doble","baño","construcción","bomba","presión",
// "vuelo","interés","garganta","costo","peligro","cabrón/cabrona","cuello","sospechoso/sospechosa","botella","belleza",
// "naturaleza","vídeo","lluvia","campamento","vergüenza","conductor/conductora","pájaro","multitud","nivel","fe",
// "comandante","cliente","motor","pop","animal","diablo","fin","piedra","cariño","piel",
// "cuchillo","droga","ciego/ciega","alemán/alemana","playa","sombrero","local","código","sala","oportunidad",
// "tonterías","esquina","taza","justicia","fondo","fantasma","restaurante","lenguaje","este","compañero",
// "nota","líder","salud","ángel","regla","primo/prima","consejo","perdón","leche","velocidad",
// "archivo","cinta","práctica","emergencia","puente","entrenador/entrenadora","inspector/inspectora","ministro/ministra","aplauso","conversación",
// "cuenta","aliento","tripulación","carne","pastel","fuerza","carrera","vista","voto","copia",
// "tontería","estudiante","juicio","libertad","mercado","gerente","tamaño","operación","truco","cielo",
// "paquete","monstruo","centro","viaje","objetivo","ciencia","proyecto","alimentación","crédito","suicidio",
// "investigación","enfermero/enfermera","aceite","criminal","soldado","camisa","ejemplo","huelga","silla","universo",
// "comando","condición","desafío","boleto","vista","programa","marrón","lavado","sociedad","liberación",
// "nacimiento","investigación","invitado/invitada","ascensor","opinión","carácter","montaña","calor","corbata","sheriff",
// "color","espada","laboratorio","bala","prueba","base","crema","ruido","total","pandilla",
// "felicidad","alegría","hembra","sorteo","macho","mordisco","ducha","audiencia","propósito","destino",
// "tornillo","caballero","medicina","responsabilidad","charla","división","peso","unidad","cerdo","escritorio",
// "dedo","piscina","enfoque","jardín","propiedad","alcalde/alcalde","asunto","amigo","entrevista","aficionado/aficionada",
// "señal","silencio","cirugía","daño","personal","chef","clima","distancia","proceso","estación",
// "acceso","modelo","camino","ruso","miembro","estilo","alarma","japonés/japonesa","azúcar","techo",
// "funeral","daño","estómago","pan","nieve","castillo","discurso","bloque","temblor","excavación",
// "poste","realidad","fútbol","extensión","abrigo","pecho","éxito","madame","seguridad","permiso",
// "capricho","teoría","puerta","viaje","pintura","amante","humor","tormenta","página","queso",
// "sacerdote","arrepentimiento","contrato","ladrón","divorcio","lección","comunidad","tema","alquiler","venganza",
// "comercio","bosque","prisa","dueño/dueña","cantidad","artista","bolsillo","cáncer","par","ruina",
// "abuelo","bicicleta","pérdida","mentiroso/mentirosa","invierno","asistente","asesino/asesina","granja","lengua","baño",
// "genio","plaza","secretario/secretaria","conexión","planta","habitación","profesional","gira","jugador/jugadora","plata",
// "lástima","reloj","océano","ADN","choque","baño","fortuna","siglo","seguro","aeropuerto",
// "templo","conocimiento","mapa","competencia","defensa","bondad","evento","período","forma","infierno",
// "teléfono","solicitud","subvención","asunto","tumba","gigante","planta","sitio","declaración","ascenso",
// "chaqueta","misericordia","prostituta","interruptor","comida","dirección","datos","cuerno","abogado","oficial",
// "rata","pizza","choque","sopa","valor","amarillo","ubicación","idiota","chocolate","imagen",
// "regular","taxi","orín","herida","plato","televisión","bicho","tráfico","amanecer","veneno",
// "misterio","indio/india","estruendo","enfermedad","italiano/italiana","papel","trasero","victoria","trampa","nación",
// "deseo","medianoche","jurado","cita","natación","correo","vacaciones","fuente","fábrica","palacio",
// "grieta","talento","vecindario","amenaza","oreja","milagro","abuela","empresa","ganador/ganadora","licencia",
// "ventaja","mono","espejo","madera","sindicato","cristiano/cristiana","violencia","protección","gancho","hijo",
// "preocupación","efecto","estudio","carga","tesoro","hechizo","hierro","rescate","tratamiento","desierto",
// "resultado","piano","amistad","caramelo","novia","flor","hueso","valor","junior","restos",
// "metal","propina","vacaciones","tasa","rendimiento","gobernador","vehículo","brindis","orgullo","champán",
// "extraño/extraña","uniforme","lágrima","taxi","presencia","grito","polvo","borde","bruja","medios",
// "reclamación","arroz","huevo","puñetazo","reparto","inteligencia","vaca","superficie","cigarrillo","destino",
// "puntuación","tecnología","dragón","piloto","pecado","emperador","meta","juventud","olla","lobo",
// "estruendo","fila","sección","vertedero","texto","prisionero","cero","rueda","intercambio","costa",
// "nota","turno","cura","sacrificio","bestia","pastel","material","criatura","rastro","botón",
// "oscuridad","ambulancia","internet","rango","experto/a","congelación","venta","jugo","solución","torre",
// "masa","extraterrestre","horario","escaleras","fruta","espía","anciano/a","garaje","ira","pista",
// "revista","zona","hombro","progreso","serpiente","esfuerzo","ascensor","sentencia","equipo","actitud",
// "periódico","orden","perdedor","serie","visión","actor","maldición","sombra","pasión","ruta",
// "reportero/a","explosión","escuadrón","reino","pantalla","moda","ola","escalada","pluma","incidente",
// "toro","cadena","dispositivo","deuda","campaña","abrazo","alcohol","conferencia","educación","política",
// "violación","momia","frontera","cable","premio","círculo","objeto","robo","trueno","cuerda",
// "sal","carne","escritor/a","basura","recompensa","gloria","autoridad","propiedad","patio","tanque",
// "confianza","falta","manzana","acercamiento","pollito","muñeca","pato","acciones","biblioteca","fracaso",
// "movimiento","arco","cola","senador","pesadilla","teatro","arena","reputación","resbalón","rosa",
// "doncella,","agencia","infancia","opuesto","política","pánico","diseño","charla","tarea","cháchara",
// "cinturón","garantía","corriente","basura","custodia","demonio","coincidencia","intento","revolución","acuerdo",
// "imperio","desastre","avance","guitarra","detalle","comportamiento","entrega","habilidad","distrito","zapato",
// "esclavo/a","cobarde","cazador","cultura","explicación","comité","antecedente","identidad","canal","límite",
// "especie","lucha","máscara","fiebre","préstamo","silbato","castigo","producción","capital","potencial",
// "cuarto","tazón","museo","porra","plato","disparo","armario","suciedad","corona","grito",
// "tipo","sofá","demanda","transferencia","junta","episodio","sótano","romano","artículo","guía",
// "sándwich","destello","cartera","calidad","concierto","cantante","carril","béisbol","título","comisionado/a",
// "pis","caridad","drama","ceremonia","paquete","brillo","camarada","gato/a","suministro","tono",
// "cliente","sudor","posibilidad","bandera","plástico","equipo","rendición","impresión","yo","busto",
// "sirviente","gimnasio","asalto","sendero","crisis","colección","diamante","adulto/a","biblia","liga",
// "naranja","imaginación","vecino/a","explosión","equilibrio","golf","derrota","tema","comodidad","reacción",
// "leyenda","césped","impresión","virus","lanzamiento","sirena","entrada","religión","mantequilla","tarea",
// "estrés","gorra","murciélago","mezcla","tortura","cubierta","conejo","opción","acento","impuesto",
// "desgarro","brote","terapia","vida,","aplastamiento","campeón/a","cráneo","versión","amante","combustible",
// "término","bono,","llanura","experimento","monje","león","muchacho","ejercicio","monedero","cueva",
// "estándar","túnel","acero","división","oveja","clásico","sobrino","salsa","influencia","red",
// "concurso","cabaña","jungla","vampiro","salida","escupitajo","generación","cristal","estatus","grado",
// "dólar","marca","juguete","rasguño","tribu","guion","nervio","sello","bicho/insecto","respuesta",
// "vigilancia","ganancia","desencadenante/gatillo","clínica","paciencia","traidor","jolgorio/escándalo","granizo","puerto","carne",
// "rutina","atuendo","confesión","facilidad","subalterno","director/principal","participación/apuesta","enlace","industria","disfraz",
// "argumento","movimiento","construcción","objetivo","patrón","clavo","electricidad","guerrero","hada","aniversario",
// "temperatura","caseta","mascota","deporte","fianza","interrupción","melodía","oración","conciencia","cuartel",
// "gallo","chip","culpa","escalofrío","ratón","distribuidor","respaldo","paraíso","obispo","baúl",
// "tradición","ensalada","complejo","promedio","acantilado","griego","representación","punk","tira","tubería",
// "muestra","lavandería","medio","jaula","robot","hábito","envoltura","vientre","beneficio","lavabo",
// "pitido","motivo","circo","territorio","fosa","disculpa","examen","festival","actriz","sala",
// "actividad","trabajador","policía","refugio","existencia","atmósfera","producto","entretanto","límite","elección",
// "ropa","pulso","despedida","bofetada","grito","timbre","aventura","pasaporte","martillo","capucha",
// "juicio","homicidio","patrulla","flujo","valla/cerca","mediodía","ocasión","personalidad","fantasía","producto",
// "probabilidades","firma","individuo","encanto","presidente","marco","alivio","nube","cadáver","organización",
// "anfitrión","transporte","oxígeno","ciudadano","impacto","ofensa","productor","kit","anuncio","escolta",
// "invitación","terrorista","arcilla","tragedia","matemática","cobertizo","procedimiento","monitor","giro","payaso",
// "collar","barro","perfil","ángulo","muebles","compromiso","idiota","tiburón","humanidad","corte",
// "chasquido","ventas","establo","abuela","poste","bailarín/bailarina","metraje","aumento","estiramiento","romance",
// "helicóptero","lanzamiento","instancia","limón","dolor","basura","sesión","alfiler","cámara","comercial",
// "hígado","pene","ingeniero","cena","licor","taladro","callejón","salto","destrucción","chatarra",
// "cohete","anciano","ópera","autopista","luchador","concha/cáscara","alfa","libertad","cirujano","vago",
// "viuda","reverendo","insulto","comentario","jabón","pinchazo","balanza","pena","rodilla","zorra",
// "álbum","acusado","diosa","curva","maquillaje","lealtad","polvo","gen","dieta","padre/madre",
// "mermelada","salario","latín","población","embajador","taquilla","alabanza","trauma","orilla","riqueza",
// "luna","hoja/lámina","whisky","núcleo","ayuda","tienda","rubia","intención","abuso","poesía",
// "jet","resistencia","barba","estrategia","cabra","premio","maíz","profesional","red","tatuaje",
// "golpe","novela","caos","colega","científico","cuento","almacén","elefante","rehén","rama",
// "objeción","regazo","posesión","grifo","superior","barbilla","refresco","comisión","cine","músculo",
// "poema","apelación","bistec","supervivencia","beneficio","símbolo","locura","desarrollo","vela","diente",
// "reseña","baloncesto","gerencia","tubo","rifle","tronco","abeja","apretón","manera","entrada",
// "cable","sartén","nativo","camarero","ladrillo","cerdo","pila","expresión","clan","instalación",
// "recepción","estatua","satélite","pulimento","libra","comunicación","nevera","fundación","apariencia","propuesta",
// "combate","tobogán","retraso","trabajo","carga","pago","centro","papeleo","cordero","artículo",
// "testimonio","cadera","baile","parche","tarea","motel","fraude","postre","lesión","combate",
// "saco","suelo","placa","motor","descripción","batería","queja","vaquero","privacidad","sabiduría",
// "contrario","grúa","fuga","pastilla","maleta","vodka","químico","católico","fútbol","cepillo",
// "enfermedad","voltereta","giro","capítulo","medida","radar","editor","estructura","mariscal","oferta",
// "palma","pub","análisis","trono","granero","ira","flota","presupuesto","humor","empleado",
// "medicación","alcohol","hermana","tortuga","nuez","moneda","base","discusión","temperamento","trama",
// "casino","póker","granjero","mostrador","cabrón","reparación","galleta","panadero","masaje","entretenimiento",
// "cubo","látigo","perdón","araña","fase","diario","manta","comedia","altura","buceo",
// "tenis","sol","droga","permiso","jazz","golondrina","toalla","función","conejo","sobrina",
// "fiscal","fondo","bomba","región","debilidad","descubrimiento","aguja","ejecutivo","parada","nido",
// "gravedad","vagón","estafa","explosión","hierba","concepto","buque","zoológico","hedor","cuero",
// "mexicano","hoja","bota","reverso","nieto","escudo","conducta","equipaje","promoción","menú",
// "tocino","método","desfile","patata","etiqueta","radiación","técnica","joyería","niñera","carrito",
// "tejido","tirador","llegada","raíz","galaxia","chisme","habilidad","conspiración","novio","cereza",
// "hambre","ideal","masa","terror","jamón","prioridad","humanidad","clic","europeo","almohada",
// "escáner","ensayo","poeta","celebración","ganado","cajón","encendedor","registro","cómic","lámpara",
// "puñalada","dignidad","naufragio","pariente","coma","cabo","cesta","horror","juramento","vapor",
// "solo","cementerio","golpe","personal","escoria","multitud","combinación","viga","alianza","consejero",
// "siesta","conflicto","asistencia","retiro","candidato","goma","bingo","autopsia","alfombra","cachorro",
// "intestino","ataúd","instante","ceniza","escándalo","aliado","flecha","miseria","algodón","suite",
// "conferencia","economía","mirada","guardián","actuación","inversión","heroína","depósito","medalla","chicle",
// "hinchazón","compromiso","cabaña","parte","fotógrafo","emoción","rancho","tarifa","herramienta","profesión",
// "documento","periodista","cebo","pecho","pena","compañero","consejo","cañón","penalización","anuncio",
// "cocaína","abrazo","púa","seda","robo","visitante","ácido","alboroto","ganga","festín",
// "collar","envidia","llama","fama","perfume","protesta","psicópata","emoción","exhibición","contenido",
// "pimienta","falda","crucero","embajada","cicatriz","ritmo","mito","empujón","certificado","tambor",
// "infección","whisky","rana","ajedrez","creencia","gabinete","rumor","pulmón","rap","error",
// "debate","suma","barrido","era","bóveda","líquido","avión","disparos","chaval","fritura",
// "carga","puño","chupón","horno","odio","banco","sobre","amabilidad","casco","gemelo/a",
// "marinero","escalera","barril","gente","banana","alternativa","diseñador/a","dial","tensión","redada",
// "explorador","ciervo/a","agarre","lata","guardián/a","cita","metro","almacenamiento","remolque","operador/a",
// "empresa","ciclo","importancia","ganso/o","bajo","voluntario/a","residencia","labio","galería","motocicleta",
// "culto","graduado/a","congreso","ejecución","ritual","ballena","solicitud","bañera","pistola","democracia",
// "campus","conclusión","granuja","vela","principio","carnicero","suéter","rango","picnic","recuperación",
// "reptar/crawling","villa","brandy","apetito","lesbiana","pastor","perspectiva","hockey","reptar/creeping","disciplina",
// "lamida","carbón","tumba","silencio","muñeco","sugerencia","adición","terapeuta","libertad","café",
// "mago","conciencia","sector","puesta","creación","pasaje","cumplido","transmisión","presa","rompecabezas",
// "arreglo","invasión","eternidad","plaga","filosofía","prostituta","instinto","afecto","nazi","ministerio",
// "lujo","brisa","salchicha","física","pirata","rebanada","caña","riñón","inspiración","jengibre",
// "destino","concreto","arroyo","dentista","desagüe","aerosol","órgano","pulgar","burro","fórmula",
// "prostituta","sostén","soltero","avión","ausencia","luz","muñeca","dependiente","escritura","ritmo",
// "enchufe","privilegio","bono","honestidad","bodega","carruaje","vestíbulo","olor","hamburguesa","protocolo",
// "autor/a","topo","desgracia","ilusión","veredicto","ingreso","civilización","bravucón/a","elemento","pasajero/a",
// "globo","dedo","mortal","lotería","mansión","cortina","mejilla","puerto","inundación","cóctel",
// "respuesta","zombi","asociado/a","burbuja","semilla","celebridad","misil","pudrición","láser","rencor",
// "molino","camarera","jubilación","consenso","psiquiatra","cobre","subasta","confusión","columna","simpatía",
// "altavoz","latón","constable","mocoso/a","esquema","heredero/a","zanja","sospecha","marea","torneo",
// "arcoíris","órbita","cuerpo","plataforma","tela","escopeta","pelaje","ginebra"
]

}



const emoji = [

    "🃏",

    "🅰️",

    "🅱️",

    "🅾️",

    "🅿️",

    "🆎",

    "🆑",

    "🆒",

    "🆓",

    "🆔",

    "🆕",

    "🆖",

    "🆗",

    "🆘",

    "🆙",

    "🆚",

    "🈁",

    "🈂️",

    "🈲",

    "🈳",

    "🈴",

    "🈵",

    "🈶",

    "🈷️",

    "🈸",

    "🈹",

    "🈺",

    "🉐",

    "🉑",

    "🌀",

    "🌁",

    "🌂",

    "🌃",

    "🌄",

    "🌅",

    "🌆",

    "🌇",

    "🌈",

    "🌉",

    "🌊",

    "🌋",

    "🌌",

    "🌍",

    "🌎",

    "🌏",

    "🌐",

    "🌑",

    "🌒",

    "🌓",

    "🌔",

    "🌕",

    "🌖",

    "🌗",

    "🌘",

    "🌙",

    "🌚",

    "🌛",

    "🌜",

    "🌝",

    "🌞",

    "🌟",

    "🌠",

    "🌡️",

    "🌤️",

    "🌥️",

    "🌦️",

    "🌧️",

    "🌨️",

    "🌩️",

    "🌪️",

    "🌫️",

    "🌬️",

    "🌭",

    "🌮",

    "🌯",

    "🌰",

    "🌱",

    "🌲",

    "🌳",

    "🌴",

    "🌵",

    "🌶️",

    "🌷",

    "🌸",

    "🌹",

    "🌺",

    "🌻",

    "🌼",

    "🌽",

    "🌾",

    "🌿",

    "🍀",

    "🍁",

    "🍂",

    "🍃",

    "🍄",

    "🍅",

    "🍆",

    "🍇",

    "🍈",

    "🍉",

    "🍊",

    "🍋",

    "🍌",

    "🍍",

    "🍎",

    "🍏",

    "🍐",

    "🍑",

    "🍒",

    "🍓",

    "🍔",

    "🍕",

    "🍖",

    "🍗",

    "🍘",

    "🍙",

    "🍚",

    "🍛",

    "🍜",

    "🍝",

    "🍞",

    "🍟",

    "🍠",

    "🍡",

    "🍢",

    "🍣",

    "🍤",

    "🍥",

    "🍦",

    "🍧",

    "🍨",

    "🍩",

    "🍪",

    "🍫",

    "🍬",

    "🍭",

    "🍮",

    "🍯",

    "🍰",

    "🍱",

    "🍲",

    "🍳",

    "🍴",

    "🍵",

    "🍶",

    "🍷",

    "🍸",

    "🍹",

    "🍺",

    "🍻",

    "🍼",

    "🍽️",

    "🍾",

    "🍿",

    "🎀",

    "🎁",

    "🎂",

    "🎃",

    "🎄",

    "🎅",

    "🎆",

    "🎇",

    "🎈",

    "🎉",

    "🎊",

    "🎋",

    "🎌",

    "🎍",

    "🎎",

    "🎏",

    "🎐",

    "🎑",

    "🎒",

    "🎓",

    "🎖️",

    "🎗️",

    "🎙️",

    "🎚️",

    "🎛️",

    "🎞️",

    "🎟️",

    "🎠",

    "🎡",

    "🎢",

    "🎣",

    "🎤",

    "🎥",

    "🎦",

    "🎧",

    "🎨",

    "🎩",

    "🎪",

    "🎫",

    "🎬",

    "🎭",

    "🎮",

    "🎯",

    "🎰",

    "🎱",

    "🎲",

    "🎳",

    "🎴",

    "🎵",

    "🎶",

    "🎷",

    "🎸",

    "🎹",

    "🎺",

    "🎻",

    "🎼",

    "🎽",

    "🎾",

    "🎿",

    "🏀",

    "🏁",

    "🏂",

    "🏃",

    "🏅",

    "🏆",

    "🏇",

    "🏈",

    "🏉",

    "🏊",

    "🏌️",

    "🏍️",

    "🏎️",

    "🏏",

    "🏐",

    "🏑",

    "🏒",

    "🏓",

    "🏔️",

    "🏕️",

    "🏖️",

    "🏗️",

    "🏘️",

    "🏙️",

    "🏚️",

    "🏛️",

    "🏜️",

    "🏝️",

    "🏞️",

    "🏟️",

    "🏠",

    "🏡",

    "🏢",

    "🏤",

    "🏥",

    "🏦",

    "🏧",

    "🏨",

    "🏪",

    "🏫",

    "🏬",

    "🏭",

    "🏮",

    "🏯",

    "🏰",

    "🏳️",

    "🏴",

    "🏵️",

    "🏷️",

    "🏸",

    "🏹",

    "🏺",

    "🐀",

    "🐁",

    "🐂",

    "🐃",

    "🐄",

    "🐅",

    "🐆",

    "🐇",

    "🐈",

    "🐉",

    "🐊",

    "🐋",

    "🐌",

    "🐍",

    "🐎",

    "🐏",

    "🐐",

    "🐑",

    "🐒",

    "🐓",

    "🐔",

    "🐕",

    "🐖",

    "🐗",

    "🐘",

    "🐙",

    "🐚",

    "🐛",

    "🐜",

    "🐝",

    "🐞",

    "🐟",

    "🐠",

    "🐡",

    "🐢",

    "🐣",

    "🐤",

    "🐥",

    "🐦",

    "🐧",

    "🐨",

    "🐩",

    "🐪",

    "🐫",

    "🐬",

    "🐭",

    "🐮",

    "🐯",

    "🐰",

    "🐱",

    "🐲",

    "🐳",

    "🐴",

    "🐵",

    "🐶",

    "🐷",

    "🐸",

    "🐹",

    "🐺",

    "🐻",

    "🐼",

    "🐽",

    "🐾",

    "🐿️",

    "👀",

    "👁️",

    "👂",

    "👃",

    "👄",

    "👅",

    "👆",

    "👇",

    "👈",

    "👉",

    "👊",

    "👋",

    "👌",

    "👍",

    "👎",

    "👏",

    "👐",

    "👑",

    "👒",

    "👓",

    "👔",

    "👕",

    "👖",

    "👗",

    "👘",

    "👙",

    "👚",

    "👛",

    "👜",

    "👝",

    "👞",

    "👟",

    "👠",

    "👡",

    "👢",

    "👣",

    "👤",

    "👥",

    "👦",

    "👧",

    "👨",

    "👩",

    "👪",

    "👫",

    "👬",

    "👭",

    "👮",

    "👯",

    "👰",

    "👱",

    "👲",

    "👳",

    "👴",

    "👵",

    "👶",

    "👷",

    "👸",

    "👹",

    "👺",

    "👻",

    "👼",

    "👽",

    "👾",

    "👿",

    "💀",

    "💁",

    "💂",

    "💃",

    "💄",

    "💅",

    "💆",

    "💇",

    "💈",

    "💉",

    "💊",

    "💋",

    "💌",

    "💍",

    "💎",

    "💏",

    "💐",

    "💑",

    "💒",

    "💓",

    "💔",

    "💕",

    "💖",

    "💗",

    "💘",

    "💙",

    "💚",

    "💛",

    "💜",

    "💝",

    "💞",

    "💟",

    "💠",

    "💡",

    "💢",

    "💣",

    "💤",

    "💥",

    "💦",

    "💧",

    "💨",

    "💩",

    "💪",

    "💫",

    "💬",

    "💮",

    "💯",

    "💰",

    "💱",

    "💲",

    "💳",

    "💴",

    "💵",

    "💶",

    "💷",

    "💸",

    "💹",

    "💺",

    "💻",

    "💼",

    "💽",

    "💾",

    "💿",

    "📀",

    "📁",

    "📃",

    "📅",

    "📇",

    "📈",

    "📉",

    "📊",

    "📋",

    "📌",

    "📍",

    "📎",

    "📏",

    "📐",

    "📑",

    "📒",

    "📓",

    "📔",

    "📕",

    "📖",

    "📗",

    "📘",

    "📙",

    "📚",

    "📛",

    "📜",

    "📝",

    "📞",

    "📟",

    "📠",

    "📡",

    "📢",

    "📣",

    "📤",

    "📦",

    "📧",

    "📨",

    "📩",

    "📪",

    "📬",

    "📭",

    "📮",

    "📯",

    "📰",

    "📱",

    "📳",

    "📵",

    "📶",

    "📷",

    "📹",

    "📺",

    "📻",

    "📼",

    "📽️",

    "📿",

    "🔀",

    "🔁",

    "🔃",

    "🔄",

    "🔅",

    "🔆",

    "🔇",

    "🔊",

    "🔋",

    "🔌",

    "🔎",

    "🔏",

    "🔑",

    "🔓",

    "🔔",

    "🔕",

    "🔖",

    "🔗",

    "🔘",

    "🔛",

    "🔝",

    "🔞",

    "🔟",

    "🔠",

    "🔢",

    "🔣",

    "🔤",

    "🔥",

    "🔦",

    "🔧",

    "🔨",

    "🔩",

    "🔪",

    "🔫",

    "🔬",

    "🔭",

    "🔮",

    "🔯",

    "🔰",

    "🔱",

    "🔲",

    "🔳",

    "🔴",

    "🔵",

    "🔶",

    "🔷",

    "🔸",

    "🔹",

    "🔺",

    "🔻",

    "🔼",

    "🕉️",

    "🕊️",

    "🕋",

    "🕌",

    "🕍",

    "🕎",

    "🕐",

    "🖤",

    "🖥️",

    "🖨️",

    "🖱️",

    "🖲️",

    "🖼️",

    "🗂️",

    "🗃️",

    "🗄️",

    "🗑️",

    "🗒️",

    "🗓️",

    "🗜️",

    "🗝️",

    "🗞️",

    "🗡️",

    "🗣️",

    "🗨️",

    "🗯️",

    "🗳️",

    "🗺️",

    "🗻",

    "🗼",

    "🗽",

    "🗾",

    "🗿",

    "😀",

    "😁",

    "😂",

    "😆",

    "😇",

    "😈",

    "😉",

    "😋",

    "😌",

    "😍",

    "😎",

    "😏",

    "😐",

    "😑",

    "😒",

    "😓",

    "😖",

    "😘",

    "😚",

    "😛",

    "😠",

    "😡",

    "😢",

    "😣",

    "😤",

    "😥",

    "😨",

    "😪",

    "😬",

    "😭",

    "😮",

    "😰",

    "😱",

    "😳",

    "😴",

    "😵",

    "😶",

    "😷",

    "😸",

    "😹",

    "😻",

    "😼",

    "😽",

    "😾",

    "😿",

    "🙀",

    "🙂",

    "🙃",

    "🙄",

    "🙅",

    "🙆",

    "🙇",

    "🙈",

    "🙉",

    "🙋",

    "🙌",

    "🙍",

    "🙎",

    "🙏",

    "🚀",

    "🚁",

    "🚂",

    "🚃",

    "🚄",

    "🚅",

    "🚆",

    "🚇",

    "🚉",

    "🚊",

    "🚋",

    "🚌",

    "🚍",

    "🚎",

    "🚏",

    "🚐",

    "🚑",

    "🚒",

    "🚓",

    "🚔",

    "🚕",

    "🚖",

    "🚗",

    "🚘",

    "🚙",

    "🚚",

    "🚛",

    "🚜",

    "🚝",

    "🚞",

    "🚟",

    "🚠",

    "🚡",

    "🚢",

    "🚣",

    "🚤",

    "🚥",

    "🚦",

    "🚧",

    "🚨",

    "🚩",

    "🚪",

    "🚫",

    "🚬",

    "🚭",

    "🚮",

    "🚯",

    "🚰",

    "🚱",

    "🚲",

    "🚳",

    "🚴",

    "🚵",

    "🚶",

    "🚷",

    "🚸",

    "🚹",

    "🚺",

    "🚻",

    "🚼",

    "🚽",

    "🚾",

    "🚿",

    "🛀",

    "🛁",

    "🛂",

    "🛃",

    "🛄",

    "🛅",

    "🛋️",

    "🛌",

    "🛍️",

    "🛎️",

    "🛏️",

    "🛐",

    "🛑",

    "🛒",

    "🛕",

    "🛠️",

    "🛡️",

    "🛢️",

    "🛣️",

    "🛤️",

    "🛥️",

    "🛩️",

    "🛫",

    "🛬",

    "🛰️",

    "🛳️",

    "🛴",

    "🛵",

    "🛶",

    "🛷",

    "🛸",

    "🛹",

    "🛺",

    "🟠",

    "🟡",

    "🟢",

    "🟣",

    "🟤",

    "🟥",

    "🟦",

    "🟧",

    "🟨",

    "🟩",

    "🟪",

    "🟫",

    "🤍",

    "🤎",

    "🤏",

    "🤐",

    "🤑",

    "🤒",

    "🤓",

    "🤔",

    "🤕",

    "🤖",

    "🤗",

    "🤘",

    "🤙",

    "🤚",

    "🤜",

    "🤝",

    "🤞",

    "🤟",

    "🤠",

    "🤡",

    "🤢",

    "🤣",

    "🤤",

    "🤥",

    "🤦",

    "🤧",

    "🤨",

    "🤩",

    "🤪",

    "🤫",

    "🤬",

    "🤭",

    "🤯",

    "🤰",

    "🤱",

    "🤲",

    "🤳",

    "🤴",

    "🤵",

    "🤶",

    "🤷",

    "🤸",

    "🤹",

    "🤺",

    "🤼",

    "🤽",

    "🤾",

    "🤿",

    "🥀",

    "🥁",

    "🥂",

    "🥃",

    "🥄",

    "🥅",

    "🥇",

    "🥈",

    "🥉",

    "🥊",

    "🥋",

    "🥌",

    "🥍",

    "🥎",

    "🥏",

    "🥐",

    "🥑",

    "🥒",

    "🥓",

    "🥔",

    "🥕",

    "🥖",

    "🥗",

    "🥘",

    "🥙",

    "🥚",

    "🥛",

    "🥜",

    "🥝",

    "🥞",

    "🥟",

    "🥠",

    "🥡",

    "🥢",

    "🥣",

    "🥤",

    "🥥",

    "🥦",

    "🥧",

    "🥨",

    "🥩",

    "🥪",

    "🥫",

    "🥬",

    "🥭",

    "🥮",

    "🥯",

    "🥰",

    "🥱",

    "🥳",

    "🥴",

    "🥵",

    "🥶",

    "🥺",

    "🥻",

    "🥼",

    "🥽",

    "🥾",

    "🥿",

    "🦀",

    "🦁",

    "🦂",

    "🦃",

    "🦄",

    "🦅",

    "🦆",

    "🦇",

    "🦈",

    "🦉",

    "🦊",

    "🦋",

    "🦌",

    "🦍",

    "🦎",

    "🦏",

    "🦐",

    "🦑",

    "🦒",

    "🦓",

    "🦔",

    "🦕",

    "🦖",

    "🦗",

    "🦘",

    "🦙",

    "🦚",

    "🦛",

    "🦜",

    "🦝",

    "🦞",

    "🦟",

    "🦠",

    "🦡",

    "🦢",

    "🦥",

    "🦦",

    "🦧",

    "🦨",

    "🦩",

    "🦪",

    "🦮",

    "🦯",

    "🦴",

    "🦵",

    "🦶",

    "🦷",

    "🦸",

    "🦹",

    "🦺",

    "🦻",

    "🦼",

    "🦽",

    "🦾",

    "🦿",

    "🧀",

    "🧁",

    "🧂",

    "🧃",

    "🧄",

    "🧅",

    "🧆",

    "🧇",

    "🧈",

    "🧉",

    "🧊",

    "🧍",

    "🧎",

    "🧏",

    "🧐",

    "🧖",

    "🧗",

    "🧘",

    "🧙",

    "🧚",

    "🧛",

    "🧜",

    "🧝",

    "🧞",

    "🧟",

    "🧠",

    "🧡",

    "🧢",

    "🧣",

    "🧤",

    "🧥",

    "🧦",

    "🧧",

    "🧨",

    "🧩",

    "🧪",

    "🧫",

    "🧬",

    "🧭",

    "🧮",

    "🧯",

    "🧰",

    "🧱",

    "🧲",

    "🧳",

    "🧴",

    "🧵",

    "🧶",

    "🧷",

    "🧸",

    "🧹",

    "🧺",

    "🧻",

    "🧼",

    "🧽",

    "🧾",

    "🧿",

    "🩰",

    "🩱",

    "🩲",

    "🩳",

    "🩸",

    "🩹",

    "🩺",

    "🪀",

    "🪁",

    "🪂",

    "🪐",

    "🪑",

    "🪒",

    "🪓",

    "🪔",

    "🪕",

    "ℹ️",

    "⌛️",

    "⌨️",

    "⏏️",

    "⏪",

    "⏬",

    "⏰",

    "⏱️",

    "⏲️",

    "☀️",

    "☁️",

    "☂️",

    "☃️",

    "☄️",

    "☎️",

    "☑️",

    "☘️",

    "☝️",

    "☠️",

    "☢️",

    "☣️",

    "☦️",

    "☪️",

    "☮️",

    "☯️",

    "☸️",

    "☹️",

    "☺️",

    "♀️",

    "♂️",

    "♟️",

    "♣️",

    "♥️",

    "♦️",

    "♨️",

    "♻️",

    "⚒️",

    "⚔️",

    "⚕️",

    "⚖️",

    "⚗️",

    "⚙️",

    "⚛️",

    "⚜️",

    "⚠️",

    "⚰️",

    "⚱️",

    "⛈️",

    "⛎",

    "⛏️",

    "⛑️",

    "⛓️",

    "⛩️",

    "⛰️",

    "⛱️",

    "⛴️",

    "⛷️",

    "⛸️",

    "⛹️",

    "✂️",

    "✅",

    "✈️",

    "✉️",

    "✊",

    "✋",

    "✌️",

    "✍️",

    "✏️",

    "✒️",

    "✔️",

    "✖️",

    "✝️",

    "✡️",

    "✨",

    "✳️",

    "✴️",

    "❄️",

    "❇️",

    "❌",

    "❎",

    "❓",

    "❔",

    "❕",

    "❣️",

    "❤️",

    "➕",

    "➖",

    "➗",

]



const validRules = [

    "0001",

    "1011",

    "0221",

    "1231",

    "0021",

    "1031",

    "0112",

    "1012",

    "1232",

    "0332",

    "0132",

    "1032",

    "0223",

    "2023",

    "3033",

    "1233",

    "0023",

    "1033",

    "0114",

    "2024",

    "1234",

    "0134",

    "1034",

    "0024"

];



// This seems such a stupid idea but it opens the possibility of variants

const forms = [

    [

        'All <span class="subject">$</span> is <span class="subject">$</span>',

        'No <span class="subject">$</span> is <span class="subject">$</span>',

        'Some <span class="subject">$</span> is <span class="subject">$</span>',

        'Some <span class="subject">$</span> is not <span class="subject">$</span>'

    ],

    [

        '<span class="is-negated">No</span> <span class="subject">$</span> is <span class="subject">$</span>',

        '<span class="is-negated">All</span> <span class="subject">$</span> is <span class="subject">$</span>',

        'Some <span class="subject">$</span> <span class="is-negated">is not</span> <span class="subject">$</span>',

        'Some <span class="subject">$</span> <span class="is-negated">is</span> <span class="subject">$</span>'

    ],

];

const dirNames = [

    null,

    "está al north de",

    "está al noreste de",

    "está al este de",

    "está al sureste de",

    "está al sur de",

    "está al suroeste de",

    "está al oeste de",

    "está al noroeste de"

];



const nameInverseDir = {

    "North": "Sur",

    "North-East": "South-West",

    "East": "West",

    "South-East": "North-West",

    "South": "Norte",

    "South-West": "North-East",

    "West": "East",

    "North-West": "South-East"

};



const dirCoords = [

    [ 0,  0],

    [ 0,  1],

    [ 1,  1],

    [ 1,  0],

    [ 1, -1],

    [ 0, -1],

    [-1, -1],

    [-1,  0],

    [-1,  1]

];



const repeatDirectionWord = (word, count) => {
    const c = Math.abs(count);
    if (c <= 1) return [word];
    const superscripts = {'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
    const supStr = String(c).split('').map(d => superscripts[d] || d).join('');
    return [word + supStr];
};



const dirString = (x, y, z) => {

    let parts = [];

    if (z) parts.push(...repeatDirectionWord(z > 0 ? 'arriba' : 'bajo', z));

    let xyParts = [];
    const xWord = x > 0 ? 'este' : 'oeste';
    const yWord = y > 0 ? 'norte' : 'sur';
    const diagonalCount = Math.min(Math.abs(x || 0), Math.abs(y || 0));

    if (x == 1 && y == 1) {
        xyParts.push("noreste");
    } else if (x == 1 && y == -1) {
        xyParts.push("sureste");
    } else if (x == -1 && y == 1) {
        xyParts.push("noroeste");
    } else if (x == -1 && y == -1) {
        xyParts.push("suroeste");
    } else {
        if (diagonalCount > 0) {
            xyParts.push(...repeatDirectionWord(`${yWord}-${xWord}`, diagonalCount));
        }

        if (Math.abs(y || 0) > diagonalCount) {
            xyParts.push(...repeatDirectionWord(yWord, Math.abs(y) - diagonalCount));
        }

        if (Math.abs(x || 0) > diagonalCount) {
            xyParts.push(...repeatDirectionWord(xWord, Math.abs(x) - diagonalCount));
        }
    }
    if (parts.length > 0 && xyParts.length > 0) {
        return `${parts.join(' + ')} and ${xyParts.join(' + ')}`;
    }    

    

    return [...parts, ...xyParts].join(' + ');

}



const dirStringFromCoord = (coord) => {

    return dirString.apply(null, coord);

}



function twoDToArrow(coord) {

    const arrowMap = {

        "1,0": `<i class="ci-Arrow_Left_MD"></i>`,

        "1,1": `<i class="ci-Arrow_Down_Left_MD"></i>`,

        "1,-1": `<i class="ci-Arrow_Up_Left_MD"></i>`,

        "0,1": `<i class="ci-Arrow_Down_LG"></i>`,

        "0,-1": `<i class="ci-Arrow_Up_LG"></i>`,

        "-1,0": `<i class="ci-Arrow_Right_LG"></i>`,

        "-1,1": `<i class="ci-Arrow_Down_Right_LG"></i>`,

        "-1,-1": `<i class="ci-Arrow_Up_Right_LG"></i>`,

    };



    const [x, y] = coord.slice(0, 2);
    if (!x && !y) return '<i class="ci-Wifi_None"></i>';
    const xSign = x === 0 ? 0 : x / Math.abs(x);
    const ySign = y === 0 ? 0 : y / Math.abs(y);
    const diagonalCount = Math.min(Math.abs(x || 0), Math.abs(y || 0));
    const pieces = [];

    for (let i = 0; i < diagonalCount; i++) {
        pieces.push(arrowMap[[xSign, ySign].join(",")]);
    }

    for (let i = 0; i < Math.abs(y || 0) - diagonalCount; i++) {
        pieces.push(arrowMap[[0, ySign].join(",")]);
    }

    for (let i = 0; i < Math.abs(x || 0) - diagonalCount; i++) {
        pieces.push(arrowMap[[xSign, 0].join(",")]);
    }

    return pieces.join('') || '<i class="ci-Wifi_None"></i>';

}



function threeDToTriangle(coord) {

    if (coord.length < 3) {

        return '';

    }



    if (coord[2] > 0) {

        return Array(coord[2]).fill('▼').join('');

    } else if (coord[2] < 0) {

        return Array(Math.abs(coord[2])).fill('▲').join('');

    } else {

        return '<i class="ci-Wifi_None"></i>';

    }

}



function fourDToArrow(coord) {

    if (coord.length < 4) {

        return '';

    }



    if (coord[3] === 1) {

        return '◀';

    } else if (coord[3] === -1) {

        return '▶';

    } else {

        return '<i class="ci-Wifi_None"></i>';

    }

}



const dirStringMinimal = (coord) => {

    let str = '';

    str += fourDToArrow(coord);

    str += threeDToTriangle(coord);

    str += twoDToArrow(coord);

    return str;

}



const dirCoords3D = [];

const dirNames3D = [];

const nameInverseDir3D = {};



const xs = Array(3).fill(0).map((_, i) => i-1)

xs.map(x =>

    xs.map(y =>

        xs.map(z => {

            if (x === 0 && y === 0 && z === 0) return;

            dirCoords3D.push([ x, y, z ]);

            dirNames3D.push(dirString(x, y, z));

            nameInverseDir3D[dirString(x, y, z)] = dirString(-x, -y, -z);

        })

    )

);



const dirCoords4D = [];

xs.map(x =>

    xs.map(y =>

        xs.map(z => {

            xs.map(time => {

                if (x === 0 && y === 0 && z === 0 && time === 0) return;

                dirCoords4D.push([ x, y, z, time ]);

            })

        })

    )

);



const timeNames = ['was', 'is', 'will be'];

const timeMapping = {

    [-1]: 'was',

    [0]: 'is',

    [1]: 'will be'

}

const reverseTimeNames = {

    'was': 'will be',

    'is': 'is',

    'will be': 'was'

}



const dimensionNames = {

    [0]: 'X',

    [1]: 'Y',

    [2]: 'Z',

    [3]: 'T',

    [4]: 't',

    [5]: 'Q'

}

