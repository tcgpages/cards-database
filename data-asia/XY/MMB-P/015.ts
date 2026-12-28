import { Card } from "../../../interfaces"
import Set from "../MMB-P"

const card: Card = {
	set: Set,
	name: { ja: "カイリキー" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],

	description: { ja: "発達した ４本の 腕は ２秒間に １０００発の パンチを 繰り出すことができる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴーリキー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "とうこん" },
			effect: { ja: "このポケモンがいるかぎり、自分の闘ポケモンが使うワザの、相手のバトルポケモンへのダメージは、「+20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "カイリキクラッシャー" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Fighting"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンが使うワザのダメージは「-40」される。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792424,
				tcgplayer: 606416,
			},
		},
	],
	rarity: "None",
	dexId: [68],
}

export default card
