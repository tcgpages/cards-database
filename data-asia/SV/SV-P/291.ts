import { Card } from "../../../interfaces"
import Set from "../SV-P"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "DOM",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "げきとうスパーク" },
			damage: "30+",
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 680962,
				cardmarket: 855025,
			},
		},
	],
	regulationMark: "I",
	rarity: "Promo",
	dexId: [25],
}

export default card
