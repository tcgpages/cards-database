import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "ニャース" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "夜中に 行動する 習性。 キラキラ 光るものを 見つけると 負けないくらい ひとみが 輝く。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねこだまし" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568914 },
		},
	],
	rarity: "None",
	dexId: [52],
}

export default card
