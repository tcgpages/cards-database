import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "ジャノビー" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "体が 汚れると はっぱで 光合成が できなくなるので いつも 清潔に している。" },
	stage: "Stage1",
	evolveFrom: { ja: "ツタージャ" },

	attacks: [
		{
			name: { ja: "リーフブレード" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "つるのムチ" },
			damage: 40,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567600,
				tcgplayer: 602852,
			},
		},
	],
	rarity: "Common",
	dexId: [496],
}

export default card
