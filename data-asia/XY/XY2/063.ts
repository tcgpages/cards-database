import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ピジョット" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "エサを 探すとき 水面 すれすれを 滑るように 飛んで コイキングなどを わしづかみにする。" },
	stage: "Stage2",
	evolveFrom: { ja: "ピジョン" },

	attacks: [
		{
			name: { ja: "わしづかみ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "ストロングブリーズ" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「ストロングブリーズ」のダメージは「+60」される。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564366,
				tcgplayer: 603382,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564366 },
		},
	],
	rarity: "Uncommon",
	dexId: [18],
}

export default card
