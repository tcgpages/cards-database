import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ニャース" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "元々 アローラには いなかったが 人の 手で 増えたのち 野生化。 ズル賢くて プライドが 高い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "わるだくみ" },
			cost: [],
			effect: { ja: "コインを1回投げオモテなら、自分の山札にある好きなカードを1枚、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Darkness"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598109,
				cardmarket: 468529,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [52],
}

export default card
