import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "フラージェスEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 160,
	types: ["Fairy"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "みちびく" },
			cost: ["Fairy"],
			effect: { ja: "自分の山札からサポートを1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "ブライトガーデン" },
			damage: "20×",
			cost: ["Fairy", "Colorless"],
			effect: { ja: "自分の場にいる草ポケモンと妖ポケモンの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564018,
				tcgplayer: 603566,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564018 },
		},
	],
	rarity: "Double rare",
	dexId: [671],
}

export default card
