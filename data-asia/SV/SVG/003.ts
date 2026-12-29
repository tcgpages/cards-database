import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "フシギバナex" },
	illustrator: "Saki Hayashiro",
	category: "Pokemon",
	hp: 340,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "フシギソウ" },
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "やすらぎのはな" },
			effect: { ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。自分のポケモン1匹のHPを「60」回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "もうどくウィップ" },
			damage: 150,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくとこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744966,
				tcgplayer: 589065,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [3],
}

export default card
