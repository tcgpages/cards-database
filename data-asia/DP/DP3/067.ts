import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンS" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの 7ふしぎの ひとつ。" },
	stage: "Basic",
	level: 18,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "SET[セット]" },
			effect: {
				ja: "自分のベンチに、このポケモンとアンノーン「E」「T」がいるなら、自分の番に1回使える。コインを1回投げオモテなら、自分のトラッシュのエネルギーを1枚、相手プレイヤーに見せてから、自分の山札の上にもどす。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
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
				cardmarket: 698837,
				tcgplayer: 605989,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698837,
				tcgplayer: 605989,
			},
		},
	],
	rarity: "Rare",
	dexId: [201],
}

export default card
