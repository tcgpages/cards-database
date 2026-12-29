import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ケッキング" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 150,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "ヤルキモノ" },
	level: 62,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "なまけばら" },
			effect: { ja: "前の自分の番に、このポケモンがワザを使っていたなら、このポケモンはワザを使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ぜんりょくダッシュ" },
			damage: 150,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージは、「+50」される。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678674,
				tcgplayer: 607060,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678674,
				tcgplayer: 607060,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [289],
}

export default card
