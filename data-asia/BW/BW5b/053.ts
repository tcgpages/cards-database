import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "レックウザEX" },
	illustrator: "5ban Graphics",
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
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569127,
				tcgplayer: 601526,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 569127 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [384],
}

export default card
