import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "マンムーGL" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "Basic",
	level: 61,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ひょうけつのオーラ" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、ポケモンチェックのたび、おたがいの水ポケモン以外のバトルポケモン全員に、ダメージカウンターを、それぞれ1個ずつのせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ゆきなだれ" },
			damage: 60,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678105,
				tcgplayer: 607192,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678105,
				tcgplayer: 607192,
			},
		},
	],
	rarity: "Rare",
	dexId: [473],
	suffix: "SP",
}

export default card
