import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "フラージェス" },
	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 120,
	types: ["Fairy"],

	description: { ja: "昔の 城の 主たちは 庭を 飾るため フラージェスを 招き入れ 花園を 作らせた。" },
	stage: "Stage2",
	evolveFrom: { ja: "フラエッテ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ワンダーギフト" },
			effect: { ja: "自分の番に1回使える。コインを1回投げオモテなら、自分のトラッシュにあるグッズを1枚、相手に見せてから、山札の上にもどす。" },
		},
	],

	attacks: [
		{
			name: { ja: "ミストガード" },
			damage: 70,
			cost: ["Fairy", "Fairy", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンは竜ポケモンからワザのダメージを受けない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564968,
				tcgplayer: 599306,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [671],
}

export default card
