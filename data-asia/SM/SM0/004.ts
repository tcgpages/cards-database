import { Card } from "../../../interfaces"
import Set from "../SM0"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "たくさんの ピカチュウを 集め 発電所を 造る 計画が 最近 発表 された。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんじは" },
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "エレキボール" },
			damage: 50,
			cost: ["Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576609 },
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [25],
}

export default card
