import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ギルガルド" },
	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 140,
	types: ["Metal"],

	description: { ja: "鋼の 体と 霊力の バリアで あらゆる 攻撃を 弱める 防御の 体勢。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニダンギル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ビッグシールド" },
			effect: {
				ja: "このポケモンがいるかぎり、自分のポケモン全員が、相手のポケモンから受けるワザのダメージは「-30」される。この効果は、この特性を持つポケモンが何匹いても、重ならない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "パワーエッジ" },
			damage: 130,
			cost: ["Metal", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570240 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [681],
}

export default card
