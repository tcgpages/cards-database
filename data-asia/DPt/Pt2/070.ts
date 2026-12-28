import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "カビゴン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],
	stage: "Basic",
	level: 40,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "めいわくねぞう" },
			effect: { ja: "このポケモンがねむりなら、相手のバトルポケモンは、にげるができない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ねがえり" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このワザは、自分がねむりでも使える。自分がねむりなら、30ダメージを追加。" },
		},
		{
			name: { ja: "ヘビープレス" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加。ウラなら、自分をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678150,
				tcgplayer: 607162,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678150 },
		},
	],
	rarity: "Common",
	dexId: [143],
}

export default card
