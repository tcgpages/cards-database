import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "チョロネコ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],

	description: { ja: "かわいらしい 仕草で 油断させ 大事な ものを 盗むのは 人の 困った 様子を みたいから。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ゆうわく" },
			cost: ["Darkness"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },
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
				cardmarket: 568694,
				tcgplayer: 601566,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 568694 },
		},
	],
	rarity: "Common",
	dexId: [509],
}

export default card
