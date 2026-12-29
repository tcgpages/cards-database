import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "アーマルド" },
	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],

	description: { ja: "甲羅に 覆われた 体は とても 頑丈。 鋭い ツメで 獲物を くしざしにして 食べる。" },
	stage: "Stage1",
	evolveFrom: { ja: "アノプス" },

	attacks: [
		{
			name: { ja: "らんすいりゅう" },
			damage: 40,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを1個選び、ベンチポケモンにつけ替える（つけかえる）。" },
		},
		{
			name: { ja: "ガードクロー" },
			damage: 100,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-30」される。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562586,
				tcgplayer: 603266,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562586 },
		},
	],
	rarity: "Uncommon",
	dexId: [348],
}

export default card
