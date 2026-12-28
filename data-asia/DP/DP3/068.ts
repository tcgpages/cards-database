import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンX" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 11,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "X-RAY[エックスレイ]" },
			effect: { ja: "このポケモンがベンチにいるなら、自分の番に1回使える。相手の山札の一番上のカードを見て、山札の上にもどす。" },
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698839,
				tcgplayer: 605990,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698839,
				tcgplayer: 605990,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
