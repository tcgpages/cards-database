import { Card } from "../../../interfaces"
import Set from "../S8a-G"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウV" },
	illustrator: "Ryota Murayama",
	category: "Pokemon",
	hp: 190,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ピカボール" },
			damage: 30,
			cost: ["Lightning"],
		},
		{
			name: { ja: "エレキサークル" },
			damage: "30×",
			cost: ["Lightning", "Lightning"],
			effect: { ja: "自分のベンチポケモンの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594173 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [25],
}

export default card
