import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "コラッタ" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 30,
	types: ["Colorless"],

	description: { ja: "１日中 エサを 探している。 キバは 死ぬまで 伸び続けるので 硬いものを かじって 削る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "にらむ" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568725,
				tcgplayer: 601567,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568725,
				tcgplayer: 601567,
			},
		},
	],
	rarity: "Common",
	dexId: [19],
}

export default card
