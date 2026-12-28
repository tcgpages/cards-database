import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ジグザグマ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "好奇心 旺盛な ポケモン。  なににでも 興味を 持つので  いつも ジグザグに 歩いている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とびだしヘッド" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ツメできりさく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801341,
				tcgplayer: 630252,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [263],
}

export default card
