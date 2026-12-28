import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "エテボース" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "２本の 尻尾で 木の実の 殻を 器用に むいて 食べる。 本物の 腕は ほとんど 使わなくなった。" },
	stage: "Stage1",
	evolveFrom: { ja: "エイパム" },

	attacks: [
		{
			name: { ja: "モンキーチャンス" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "相手の山札を上から1枚トラッシュし、そのカードがエネルギーなら、60ダメージを追加。" },
		},
		{
			name: { ja: "ダブルアタック" },
			damage: "50×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562663,
				tcgplayer: 603206,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562663,
				tcgplayer: 603206,
			},
		},
	],
	rarity: "Common",
	dexId: [424],
}

export default card
