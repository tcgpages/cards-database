import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "ダンバル" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "メタルチャージ" },
			damage: 30,
			cost: ["Metal", "Colorless"],
			effect: { ja: "自分にダメージカウンターを1個のせる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784083,
				tcgplayer: 612553,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784083 },
		},
	],
	rarity: "Uncommon",
	dexId: [374],
}

export default card
