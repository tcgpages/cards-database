import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ホウオウ" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "なないろの みごとな つばさで せかいの そらを とびつづけると しんわに つたえられる ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かえん" },
			damage: 50,
			cost: ["Fire", "Colorless", "Colorless"],
		},
		{
			name: { ja: "しゃくねつのつばさ" },
			damage: 100,
			cost: ["Fire", "Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンについている炎エネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608604,
				cardmarket: 566205,
			},
		},
	],
	rarity: "Promo",
	dexId: [250],
}

export default card
