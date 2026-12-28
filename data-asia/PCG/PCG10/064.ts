import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "コドラ" },
	illustrator: "Sachiko Adachi",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "ココドラ" },

	attacks: [
		{
			name: { ja: "いしあたま" },
			damage: 20,
			cost: ["Metal", "Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザによるダメージは、「-10」される。" },
		},
		{
			name: { ja: "ふみつけ" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765739 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765739 },
		},
	],
	rarity: "Uncommon",
	dexId: [305],
}

export default card
