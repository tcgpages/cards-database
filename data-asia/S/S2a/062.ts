import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "アーマーガア" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 160,
	types: ["Colorless"],

	description: { ja: "ガラル地方の 空では 敵なし。 黒光りする 鋼の 姿は 相手を 威圧し 恐れさせる。" },
	stage: "Stage2",
	evolveFrom: { ja: "アオガラス" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "そらとぶタクシー" },
			effect: {
				ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。自分のポケモン（「アーマーガア」をのぞく）を1匹選び、そのポケモンと、ついているすべてのカードを、手札にもどす。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ブラストウインド" },
			damage: 120,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570336 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [823],
}

export default card
