import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ラグラージEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Water"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "どろでのみこむ" },
			damage: "40+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "自分の山札を上から4枚オモテにして、その中の水エネルギーの数×40ダメージを追加。その後、オモテにしたカードをすべて山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "ハイドロタックル" },
			damage: 120,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602042,
				cardmarket: 553404,
			},
		},
	],
	rarity: "Promo",
	dexId: [260],
}

export default card
