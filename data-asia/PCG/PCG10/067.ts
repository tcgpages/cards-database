import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "メタング" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "ダンバル" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "クリアボディー" },
			effect: { ja: "このポケモンは特殊状態にならず、このポケモンが受けている特殊状態は、すべて消える。" },
		},
	],

	attacks: [
		{
			name: { ja: "コメットパンチ" },
			damage: "30+",
			cost: ["Metal", "Colorless"],
			effect: { ja: "次の自分の番、自分が使う「コメットパンチ」のダメージは、「+30」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765742 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765742 },
		},
	],
	rarity: "Uncommon",
	dexId: [375],
}

export default card
