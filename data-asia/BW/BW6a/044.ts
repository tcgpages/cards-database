import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "フライゴン" },
	illustrator: "BERUBURI",
	category: "Pokemon",
	hp: 140,
	types: ["Dragon"],

	description: { ja: "砂漠の精霊 と 呼ばれる。 はばたくことで 巻き起こした 砂あらしの 中に 隠れている。" },
	stage: "Stage2",
	evolveFrom: { ja: "ビブラーバ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "すなのかんごく" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、ポケモンチェックのたび、相手のポケモン全員に、ダメカンをそれぞれ1個ずつのせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "フライングビート" },
			damage: 80,
			cost: ["Grass", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについている草エネルギーと闘エネルギーを、それぞれ1個ずつ選び、トラッシュしてよい。その場合、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568707,
				tcgplayer: 601578,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 568707,
				tcgplayer: 601578,
			},
		},
	],
	rarity: "Rare",
	dexId: [330],
}

export default card
