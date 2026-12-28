import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "チルタリス" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "チルット" },
	level: 48,

	attacks: [
		{
			name: { ja: "くろいひとみ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "ほろびのうた" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手がねむりで、前の自分の番に、「くろいひとみ」を受けていたなら、相手をきぜつさせる。" },
		},
		{
			name: { ja: "いやしのうたごえ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のポケモン全員から、ダメージカウンターをそれぞれ1個ずつとる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678679,
				tcgplayer: 607062,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678679,
				tcgplayer: 607062,
			},
		},
	],
	rarity: "Rare",
	dexId: [334],
}

export default card
