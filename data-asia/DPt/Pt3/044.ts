import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ルナトーン" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Basic",
	level: 38,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ふしぎなひとみ" },
			effect: { ja: "自分の場に「ソルロック」がいるなら、自分の場の「ルナトーン」「ソルロック」全員は、相手の「ポケモンLV.X」のワザによるダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "じゅうりょくは" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のベンチの、にげるエネルギーのないポケモン全員にも、それぞれ30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677593,
				tcgplayer: 607453,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677593,
				tcgplayer: 607453,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [337],
}

export default card
