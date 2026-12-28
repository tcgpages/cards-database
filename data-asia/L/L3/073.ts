import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "パルキア&ディアルガLEGEND" },
	illustrator: "Sachiko Eba & Shinji Higuchi",
	category: "Pokemon",
	hp: 160,
	types: ["Water", "Metal"],
	stage: "Basic",
	suffix: "Legend",

	attacks: [
		{
			name: { ja: "サドンデリート" },
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹と、ついているすべてのカードを、相手の手札にもどす。" },
		},
		{
			name: { ja: "ときをあやつる" },
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "このポケモンについている鋼エネルギーをすべてトラッシュし、相手の山札の上からカードを2枚、相手のサイドにおく。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }, { type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668858,
				tcgplayer: 608449,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 668858,
				tcgplayer: 608449,
			},
		},
	],
	rarity: "LEGEND",
	dexId: [484, 483],
}

export default card
