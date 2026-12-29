import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ズルズキン" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "縄張りに 入ってきた 相手を 集団で たたきのめす。 口から 酸性の 体液を 飛ばす。" },
	stage: "Stage1",
	evolveFrom: { ja: "ズルッグ" },

	attacks: [
		{
			name: { ja: "さんをとばす" },
			damage: 20,
			cost: ["Darkness"],
			effect: { ja: "相手のバトルポケモンをやけどにする。コインを1回投げオモテなら、さらに相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "とびひざげり" },
			damage: 70,
			cost: ["Darkness", "Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570025,
				tcgplayer: 600829,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570025,
				tcgplayer: 600829,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [560],
}

export default card
