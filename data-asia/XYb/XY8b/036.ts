import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ガラガラBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],
	stage: "BREAK",
	evolveFrom: { ja: "ガラガラ" },

	attacks: [
		{
			name: { ja: "ボーンリベンジ" },
			damage: "20+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手がすでにとったサイドの枚数×40ダメージを追加。" },
		},
	],

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563419 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563419 },
		},
	],
	rarity: "Double rare",
	dexId: [105],
}

export default card
