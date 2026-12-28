import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ベロベルトC" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],
	stage: "Basic",
	level: 57,

	attacks: [
		{
			name: { ja: "ベロベロヒール" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札の基本エネルギーを1枚、自分のポケモンにつける。その後、エネルギーをつけたポケモンのダメージカウンターを2個とる。" },
		},
		{
			name: { ja: "おんがえし" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の手札が6枚になるように、自分の山札からカードを引く。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677637,
				tcgplayer: 607379,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677637,
				tcgplayer: 607379,
			},
		},
	],
	rarity: "Common",
	dexId: [463],
	suffix: "SP",
}

export default card
