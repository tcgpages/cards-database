import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "レドームシ" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "殻の 中で 成長中。 サイコパワーで 外の 様子を うかがい 進化に 備えている。" },
	stage: "Stage1",
	evolveFrom: { ja: "サッチムシ" },

	attacks: [
		{
			name: { ja: "リフレクター" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-40」される。" },
		},
		{
			name: { ja: "ぶつかる" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568445 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [825],
}

export default card
