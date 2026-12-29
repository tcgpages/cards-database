import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "コロトック" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "からだの なかに ある くうどうで おとを はんきょう することで きれいな なきごえに なるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "コロボーシ" },

	attacks: [
		{
			name: { ja: "トランスメロディ" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "れんぞくぎり" },
			damage: "20+",
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "コインを3回投げる。オモテが1回なら、20ダメージを追加。オモテが2回なら、40ダメージを追加。すべてオモテなら、100ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 668793 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668793 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668793 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668793 },
		},
	],
	rarity: "Rare",
	dexId: [402],
}

export default card
