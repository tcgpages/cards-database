import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "タマタマ" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "６匹で １匹。 なにかあって １匹 減っても 翌朝に なると 必ず ６匹に 戻っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "タネばくだん" },
			damage: 10,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571933 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [102],
}

export default card
