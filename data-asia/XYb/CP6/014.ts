import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ロコン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "子どもだが ６本の 尻尾が 美しい。 成長すると さらに 尻尾が 増える。" },
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "あやしいひかり" },
			damage: 20,
			cost: ["Fire", "Fire"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562470,
				tcgplayer: 606172,
			},
		},
	],
	rarity: "Common",
	dexId: [37],
}

export default card
