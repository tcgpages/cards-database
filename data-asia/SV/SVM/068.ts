import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "グレッグル" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "毒袋を ふくらませて 鳴らし あたりに 不気味な 音を 響かせ 相手が ひるむと どくづきをする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どくばり" },
			damage: 10,
			cost: ["Fighting"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801311,
				tcgplayer: 630222,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [453],
}

export default card
