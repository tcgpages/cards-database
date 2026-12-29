import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "フラージェス" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 110,
	types: ["Fairy"],

	description: { ja: "昔の 城の 主たちは 庭を 飾るため フラージェスを 招き入れ 花園を 作らせた。" },
	stage: "Stage2",
	evolveFrom: { ja: "フラエッテ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "やすらぐかおり" },
			effect: { ja: "このポケモンがいるかぎり、自分のポケモンが使うワザに必要なエネルギーは、それぞれ妖エネルギー1個ぶん少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ワンダーシャイン" },
			damage: 70,
			cost: ["Fairy", "Fairy", "Fairy"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563360,
				tcgplayer: 604008,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563360 },
		},
	],
	rarity: "Uncommon",
	dexId: [671],
}

export default card
