import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "トロピウス" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "首の 房は １年に ２回 実を つける。 甘くて おいしい。 南国の 子供の おやつだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふみつけ" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
		{
			name: { ja: "ソーラービーム" },
			damage: 80,
			cost: ["Grass", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563621,
				tcgplayer: 603882,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563621,
				tcgplayer: 603882,
			},
		},
	],
	rarity: "Common",
	dexId: [357],
}

export default card
