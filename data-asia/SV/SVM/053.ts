import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "オドリドリ" },
	illustrator: "aspara",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "むらさきのミツを 吸った 姿。 幻想的な ステップで 死者の 魂を 呼び出す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンを2枚まで選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "ホロウショット" },
			damage: 20,
			cost: ["Psychic"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801296,
				tcgplayer: 630207,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [741],
}

export default card
