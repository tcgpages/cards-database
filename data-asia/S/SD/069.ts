import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "メルメタル" },
	illustrator: "NC Empire",
	category: "Pokemon",
	hp: 150,
	types: ["Metal"],

	description: { ja: "寿命が 尽きると 体が 錆びて 崩れる。 やがて 小さな 破片が メルタンに 復活する。" },
	stage: "Stage1",
	evolveFrom: { ja: "メルタン" },

	attacks: [
		{
			name: { ja: "エナジーコネクター" },
			damage: 30,
			cost: ["Metal"],
			effect: { ja: "自分のトラッシュからエネルギーを1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "ヘビーインパクト" },
			damage: 130,
			cost: ["Metal", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482039,
				tcgplayer: 594976,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [809],
}

export default card
