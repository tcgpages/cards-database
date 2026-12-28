import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "キマワリ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "ひざしを エネルギーに かえる。 たいようが しずみ くらくなると はなびらを とじて たたずんでいる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒマナッツ" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "たいようのめぐみ" },
			effect: { ja: "自分の番に1回使える。自分の山札の草ポケモンを1枚、相手に見せてから、手札に加える。そして山札を切る。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "スライスブレード" },
			damage: 40,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669924 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669924 },
		},
	],
	rarity: "Rare",
	dexId: [192],
}

export default card
