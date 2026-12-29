import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ミミロップ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ミミロル" },
	level: 37,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "いやしのしっぽ" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、ポケモンチェックのたび、自分のベンチポケモン全員から、ダメージカウンターをそれぞれ1個ずつとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: [],
			effect: { ja: "自分の山札からカードを3枚引く。" },
		},
		{
			name: { ja: "ふりおろす" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手が進化しているなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698417,
				tcgplayer: 606979,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698417,
				tcgplayer: 606979,
			},
		},
	],
	rarity: "Rare",
	dexId: [428],
}

export default card
