import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "フシギバナV" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 220,
	types: ["Grass"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "かふんばくだん" },
			damage: 80,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくとねむりにする。" },
		},
		{
			name: { ja: "ソーラータイフーン" },
			damage: 220,
			cost: ["Grass", "Grass", "Grass", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「ソーラータイフーン」が使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481699,
				tcgplayer: 594908,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [3],
}

export default card
