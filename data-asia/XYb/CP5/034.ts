import { Card } from "../../../interfaces"
import Set from "../CP5"

const card: Card = {
	set: Set,
	name: { ja: "レックウザEX" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 180,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ドラゴンクロー" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ドラゴンストライク" },
			damage: 130,
			cost: ["Fire", "Fire", "Lightning", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、次の自分の番、このポケモンは「ドラゴンストライク」が使えない。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 560410,
				tcgplayer: 606046,
			},
		},
	],
	rarity: "None",
	dexId: [384],
}

export default card
