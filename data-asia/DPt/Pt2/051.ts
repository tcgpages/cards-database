import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ラムパルドGL" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],
	stage: "Basic",
	level: 63,

	attacks: [
		{
			name: { ja: "なぎたおす" },
			cost: ["Fighting", "Colorless"],
			effect: { ja: "おたがいのベンチポケモン全員に対して、それぞれ1回ずつコインを投げ、オモテが出たポケモン全員に、それぞれ30ダメージ。" },
		},
		{
			name: { ja: "つのでえぐる" },
			damage: "40+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手にダメージカウンターがのっているなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678131,
				tcgplayer: 607176,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678131,
				tcgplayer: 607176,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [409],
	suffix: "SP",
}

export default card
