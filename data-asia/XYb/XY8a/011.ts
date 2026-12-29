import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "バクフーン" },
	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 150,
	types: ["Fire"],

	description: { ja: "燃えさかる 体毛を こすり合わせ 爆風を 起こして 攻撃する。 大技を 隠し持っている。" },
	stage: "Stage2",
	evolveFrom: { ja: "マグマラシ" },

	attacks: [
		{
			name: { ja: "だいふんか" },
			damage: "80×",
			cost: ["Fire"],
			effect: { ja: "自分の山札を上から5枚トラッシュし、その中のエネルギーの枚数×80ダメージ。" },
		},
		{
			name: { ja: "フレアデストロイ" },
			damage: 130,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。その後、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563329 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563329 },
		},
	],
	rarity: "Rare",
	dexId: [157],
}

export default card
