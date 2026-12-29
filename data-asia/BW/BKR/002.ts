import { Card } from "../../../interfaces"
import Set from "../BKR"

const card: Card = {
	set: Set,
	name: { ja: "ウインディ" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "威風堂々とした 姿は 古くから 人々の 心を 虜にしてきた。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガーディ" },

	attacks: [
		{
			name: { ja: "かみくだく" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "ヒートブラスト" },
			damage: 70,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604687,
				cardmarket: 569384,
			},
		},
	],
	rarity: "None",
	dexId: [59],
}

export default card
