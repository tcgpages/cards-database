import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ユキメノコ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ユキワラシ" },
	level: 45,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ゆきのてみやげ" },
			effect: { ja: "自分の番に、このカードを手札から出してポケモンを進化させたとき、1回使える。自分の山札の好きなカードを1枚、手札に加える。その後、山札を切る。" },
		},
	],

	attacks: [
		{
			name: { ja: "しもばしら" },
			damage: 50,
			cost: ["Water", "Colorless"],
			effect: { ja: "場に「スタジアム」があるなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676161,
				tcgplayer: 607675,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676161 },
		},
	],
	rarity: "Holo Rare",
	dexId: [478],
}

export default card
