import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "レックウザEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "てんのさけび" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を上から3枚トラッシュし、その中のエネルギーをすべて、このポケモンにつける。" },
		},
		{
			name: { ja: "ドラゴンバースト" },
			damage: "60×",
			cost: ["Fire", "Lightning"],
			effect: { ja: "このポケモンについている炎または雷の基本エネルギーをすべてトラッシュし、トラッシュしたエネルギーの枚数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604816,
				cardmarket: 568221,
			},
		},
	],
	rarity: "None",
	dexId: [384],
}

export default card
