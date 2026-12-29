import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ドータクンBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],
	stage: "BREAK",
	evolveFrom: { ja: "ドータクン" },

	attacks: [
		{
			name: { ja: "ゴールドレイン" },
			cost: ["Metal", "Colorless"],
			effect: {
				ja: "このポケモンについている鋼エネルギーを好きなだけトラッシュし、トラッシュした数ぶん、相手のポケモンを選ぶ（同じポケモンを2回以上選んでもよい）。その後、選んだポケモン全員に、弱点・抵抗力の計算をせず、選んだ回数×30ダメージ。",
			},
		},
	],

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 562991 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562991 },
		},
	],
	rarity: "Double rare",
	dexId: [437],
}

export default card
