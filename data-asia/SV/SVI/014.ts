import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "マリルリ" },
	illustrator: "Jerky",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "長い 耳は 優れた センサー。  川底で 動く 生き物の 音を  聞き分ける ことが できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "マリル" },

	attacks: [
		{
			name: { ja: "バブルこうせん" },
			damage: 60,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761034 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [184],
}

export default card
