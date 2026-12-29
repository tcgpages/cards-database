import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "チョボマキ" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "敵に 襲われると 殻の ふたを 閉じて 防御。 ふたの すきまから ベトベトした 毒液を 飛ばす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "のしかかり" },
			damage: 20,
			cost: ["Grass", "Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569239,
				tcgplayer: 601414,
			},
		},
	],
	rarity: "Common",
	dexId: [616],
}

export default card
