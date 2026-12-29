import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "カビゴンex" },
	illustrator: "N-DESIGN Inc.",
	category: "Pokemon",
	hp: 260,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "かいりき" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ねがえりプレス" },
			damage: "120×",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×120ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 801337,
				tcgplayer: 630248,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [143],
}

export default card
