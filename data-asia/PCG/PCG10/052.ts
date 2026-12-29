import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "アーマルド" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "アノプス" },

	attacks: [
		{
			name: { ja: "ロックブラスト" },
			cost: ["Fighting"],
			effect: {
				ja: "自分の闘エネルギーを5枚までトラッシュし、トラッシュした枚数ぶん、相手の場のポケモンを選ぶ（同じポケモンを2回以上選んでもよい）。その後、選んだポケモン全員に、それが選ばれた回数×20ダメージを、弱点・抵抗力に関係なく与える。",
			},
		},
		{
			name: { ja: "マッハクロー" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このワザは、相手の抵抗力に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765727 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765727 },
		},
	],
	rarity: "Rare",
	dexId: [348],
}

export default card
