import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ポッポ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "森や 林に 多く 分布。 地上でも 激しく はばたいて 砂を かけたりする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つつきおとす" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "ダメージを与える前に、相手のバトルポケモンについている「ポケモンのどうぐ」をトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564364,
				tcgplayer: 603384,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564364,
				tcgplayer: 603384,
			},
		},
	],
	rarity: "Common",
	dexId: [16],
}

export default card
