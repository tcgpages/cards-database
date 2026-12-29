import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ガブリアス" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Dragon"],

	description: { ja: "高速で 駆け抜けると 翼は 空気の 刃を 生み出し まわりの木は 切断 されている。" },
	stage: "Stage2",
	evolveFrom: { ja: "ガバイト" },

	attacks: [
		{
			name: { ja: "おんそくぎり" },
			damage: 60,
			cost: ["Fighting"],
			effect: { ja: "相手のバトルポケモンについている特殊エネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "リューノブレード" },
			damage: 100,
			cost: ["Water", "Fighting"],
			effect: { ja: "自分の山札を上から2枚トラッシュする。" },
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
				cardmarket: 569114,
				tcgplayer: 601517,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 569114 },
		},
	],
	rarity: "Rare",
	dexId: [445],
}

export default card
