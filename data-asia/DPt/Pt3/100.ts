import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "サンダー" },
	illustrator: "Toshinao Aoki",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "そらが くらくなり、 いなずまが れんぞくして おちていく はてに、 でんせつの ポケモンが あらわれる。" },
	stage: "Basic",
	level: 30,

	attacks: [
		{
			name: { ja: "ライトニングバーン" },
			damage: 30,
			cost: ["Lightning", "Lightning", "Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモン1匹にも、30ダメージ。ウラなら、自分にも30ダメージ。" },
		},
	],

	weaknesses: [],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677651,
				tcgplayer: 607441,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677651 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [145],
}

export default card
