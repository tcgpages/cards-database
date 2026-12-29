import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ガラル ニャイキング" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: { ja: "頭の 体毛が 硬質化して 鉄の ヘルメットのように なった。 とても 好戦的な 性質。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガラル ニャース" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "はがねのせいしん" },
			effect: { ja: "このポケモンがいるかぎり、自分の鋼ポケモンが使うワザの、相手のバトルポケモンへのダメージは「＋20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "メタルクロー" },
			damage: 70,
			cost: ["Metal", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568554 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [863],
}

export default card
