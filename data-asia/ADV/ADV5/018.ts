import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "キュウコンex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ロコン" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "あやしいまなざし" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "だいもんじ" },
			damage: 100,
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の炎エネルギーを1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 783926 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 783926,
				tcgplayer: 612533,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [38],
}

export default card
