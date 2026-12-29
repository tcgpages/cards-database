import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ザングース" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Basic",
	level: 29,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "めんえき" },
			effect: { ja: "このポケモンは特殊状態にならず、このポケモンが受けている特殊状態は、すべて回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "さそっていたぶる" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替える。その後、新しく出てきたポケモンに20ダメージ。" },
		},
		{
			name: { ja: "きりきざむ" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "ダメージカウンターがのっている相手のベンチポケモン全員にも、それぞれ10ダメージ。" },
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
				cardmarket: 678680,
				tcgplayer: 607112,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678680,
				tcgplayer: 607112,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [335],
}

export default card
