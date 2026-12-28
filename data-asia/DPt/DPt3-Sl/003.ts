import { Card } from "../../../interfaces"
import Set from "../DPt3-Sl"

const card: Card = {
	set: Set,
	name: { ja: "ウインディG" },
	illustrator: "Yusuke Ishikawa",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],
	stage: "Basic",
	level: 60,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "しんそく" },
			effect: { ja: "このポケモンのにげるエネルギーは、このポケモンについている炎エネルギーの数ぶん、少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "かけぬける" },
			damage: 40,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676455,
				tcgplayer: 608733,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676455,
				tcgplayer: 608733,
			},
		},
	],
	rarity: "None",
	dexId: [59],
	suffix: "SP",
}

export default card
