import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ガーディ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "利口で 忠実。 ただし 見知らぬ者や 縄張りを 侵す 者には 吠えたてて いかく するぞ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とっしん" },
			damage: 60,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564892,
				tcgplayer: 599229,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [58],
}

export default card
