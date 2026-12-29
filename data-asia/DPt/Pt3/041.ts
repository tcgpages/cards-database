import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "バリヤード" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Basic",
	level: 40,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "きあいのかべ" },
			effect: { ja: "このポケモンが受けるワザのダメージが「70」以上で、そのダメージでこのポケモンの残りHPがなくなった場合、このポケモンはきぜつせず、残りHPが「10」になる。" },
		},
	],

	attacks: [
		{
			name: { ja: "やけくそビンタ" },
			damage: "20+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分にダメージカウンターが5個以上のっているなら、40ダメージを追加。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677588,
				tcgplayer: 607424,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677588 },
		},
	],
	rarity: "Rare",
	dexId: [122],
}

export default card
