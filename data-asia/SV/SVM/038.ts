import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウex" },
	illustrator: "N-DESIGN Inc.",
	category: "Pokemon",
	hp: 190,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "しっぽではたく" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "かみなり" },
			damage: 220,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 801265,
				tcgplayer: 630192,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [25],
}

export default card
